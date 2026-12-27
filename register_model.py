import mlflow
import tensorflow as tf
import json

mlflow.set_tracking_uri("sqlite:///mlflow.db")

with open("mlops_results/run_id.txt") as f:
    run_id = f.read().strip()

model = tf.keras.models.load_model(
    "mlops_models/experimental_classifier.keras"
)

with open("mlops_results/evaluation_metrics.json") as f:
    metrics = json.load(f)

with mlflow.start_run(run_id=run_id):
    result = mlflow.tensorflow.log_model(
        model,
        name="registered_waste_model",
        registered_model_name="Smart_Waste_Classifier"
    )

    print("Model registered successfully!")
    print("Model URI:", result.model_uri)
    print("Test accuracy:", metrics["test_accuracy"])