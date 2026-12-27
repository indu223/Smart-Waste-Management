import json
import numpy as np
import tensorflow as tf
import mlflow
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix
)

with open("mlops_results/dataset_split.json") as f:
    data = json.load(f)

classes = data["classes"]
test = data["test"]

model = tf.keras.models.load_model(
    "mlops_models/experimental_classifier.keras"
)

def load_image(path, label):
    image = tf.io.read_file(path)
    image = tf.io.decode_image(
        image, channels=3, expand_animations=False
    )
    image = tf.image.resize(image, (224, 224))
    return image, label

test_ds = tf.data.Dataset.from_tensor_slices(
    (test["images"], test["labels"])
)

test_ds = test_ds.map(
    load_image,
    num_parallel_calls=tf.data.AUTOTUNE
).batch(32).prefetch(tf.data.AUTOTUNE)

loss, accuracy = model.evaluate(test_ds)

probabilities = model.predict(test_ds)
predictions = np.argmax(probabilities, axis=1)
actual = np.array(test["labels"])

metrics = {
    "test_accuracy": float(accuracy_score(actual, predictions)),
    "test_loss": float(loss),
    "test_precision": float(precision_score(
        actual, predictions, average="weighted",
        zero_division=0
    )),
    "test_recall": float(recall_score(
        actual, predictions, average="weighted",
        zero_division=0
    )),
    "test_f1_score": float(f1_score(
        actual, predictions, average="weighted",
        zero_division=0
    ))
}

report = classification_report(
    actual, predictions,
    labels=list(range(len(classes))),
    target_names=classes,
    zero_division=0
)

matrix = confusion_matrix(
    actual, predictions,
    labels=list(range(len(classes)))
)

with open("mlops_results/evaluation_metrics.json", "w") as f:
    json.dump(metrics, f, indent=2)

with open("mlops_results/classification_report.txt", "w") as f:
    f.write(report)
    f.write("\nConfusion Matrix:\n")
    f.write(str(matrix))

mlflow.set_tracking_uri("sqlite:///mlflow.db")

with open("mlops_results/run_id.txt") as f:
    run_id = f.read().strip()

with mlflow.start_run(run_id=run_id):
    mlflow.log_metrics(metrics)
    mlflow.log_artifact(
        "mlops_results/evaluation_metrics.json"
    )
    mlflow.log_artifact(
        "mlops_results/classification_report.txt"
    )

print("\nMODEL EVALUATION COMPLETED")

for name, value in metrics.items():
    print(f"{name}: {value:.4f}")

print("\nClassification Report:")
print(report)

print("\nConfusion Matrix:")
print(matrix)

print("\nMLflow evaluation metrics logged successfully!")