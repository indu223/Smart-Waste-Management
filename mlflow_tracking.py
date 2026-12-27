import mlflow
import os

mlflow.set_tracking_uri("sqlite:///mlflow.db")

mlflow.set_experiment("Smart_Waste_Management")

model_path = "backend/model/waste_classifier.keras"

with mlflow.start_run(run_name="Existing_MobileNetV2_Model"):

    mlflow.log_param("architecture", "MobileNetV2")
    mlflow.log_param("technique", "Transfer Learning")
    mlflow.log_param("pretrained_weights", "ImageNet")
    mlflow.log_param("image_size", "224x224x3")
    mlflow.log_param("optimizer", "Adam")
    mlflow.log_param("configured_learning_rate", 0.001)
    mlflow.log_param("configured_batch_size", 32)
    mlflow.log_param("configured_epochs", 10)
    mlflow.log_param("configured_validation_split", 0.2)
    mlflow.log_param("dataset_split_seed", 42)

    mlflow.set_tag("training_verified", "false")
    mlflow.set_tag("dataset_status", "Not available locally")

    mlflow.log_metric(
        "model_size_mb",
        os.path.getsize(model_path) / 1000000
    )

    mlflow.log_artifact(model_path, artifact_path="model")

    print("MLflow experiment recorded successfully!")
    print("Model configuration logged successfully!")
    print("Model artifact saved successfully!")