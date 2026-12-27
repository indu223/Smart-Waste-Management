import json
from pathlib import Path
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import mlflow

tf.keras.utils.set_random_seed(42)

with open("mlops_results/dataset_split.json") as f:
    data = json.load(f)

classes = data["classes"]
num_classes = len(classes)

IMAGE_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 10

def load_image(path, label):
    image = tf.io.read_file(path)
    image = tf.io.decode_image(
        image, channels=3, expand_animations=False
    )
    image = tf.image.resize(image, (224, 224))
    return image, label

def make_dataset(split, training=False):
    ds = tf.data.Dataset.from_tensor_slices(
        (split["images"], split["labels"])
    )
    if training:
        ds = ds.shuffle(
            len(split["images"]), seed=42
        )
    ds = ds.map(
        load_image,
        num_parallel_calls=tf.data.AUTOTUNE
    )
    return ds.batch(BATCH_SIZE).prefetch(
        tf.data.AUTOTUNE
    )

train_ds = make_dataset(data["train"], True)
val_ds = make_dataset(data["validation"])

base_model = keras.applications.MobileNetV2(
    input_shape=(224, 224, 3),
    include_top=False,
    weights="imagenet"
)

base_model.trainable = False

inputs = keras.Input(shape=(224, 224, 3))
x = keras.applications.mobilenet_v2.preprocess_input(inputs)
x = base_model(x, training=False)
x = layers.GlobalAveragePooling2D()(x)
x = layers.Dense(128, activation="relu")(x)
x = layers.Dropout(0.3)(x)
outputs = layers.Dense(
    num_classes, activation="softmax"
)(x)

model = keras.Model(inputs, outputs)

model.compile(
    optimizer=keras.optimizers.Adam(0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

mlflow.set_tracking_uri("sqlite:///mlflow.db")
mlflow.set_experiment("Smart_Waste_Management")

Path("mlops_models").mkdir(exist_ok=True)

with mlflow.start_run(
    run_name="MobileNetV2_6_Class_Training"
):
    mlflow.log_params({
        "architecture": "MobileNetV2",
        "classes": num_classes,
        "dataset_images": 2527,
        "image_size": IMAGE_SIZE,
        "batch_size": BATCH_SIZE,
        "epochs": EPOCHS,
        "learning_rate": 0.001,
        "seed": 42,
        "dataset_source": "Kaggle garbage-classification v2"
    })

    history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=EPOCHS
    )

    for metric, values in history.history.items():
        for epoch, value in enumerate(values):
            mlflow.log_metric(
                metric, float(value), step=epoch + 1
            )

    model.save(
        "mlops_models/experimental_classifier.keras"
    )

    mlflow.log_artifact(
        "mlops_models/experimental_classifier.keras",
        artifact_path="model"
    )

    with open("mlops_results/training_history.json", "w") as f:
        json.dump(history.history, f, indent=2)

    with open("mlops_results/run_id.txt", "w") as f:
        f.write(mlflow.active_run().info.run_id)

    mlflow.log_artifact(
        "mlops_results/training_history.json"
    )

    print("Training completed successfully!")
    print("Training accuracy:", history.history["accuracy"][-1])
    print("Validation accuracy:", history.history["val_accuracy"][-1])
    print("Model saved successfully!")