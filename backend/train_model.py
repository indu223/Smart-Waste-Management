
"""
Smart Waste Segregation and Recycling System - AI Model Training Script
Final-Year B.Tech AIML Project

This script builds, trains, and exports the Convolutional Neural Network (CNN)
Transfer Learning Model using MobileNetV2 as the feature extraction backbone.

Target 17 Waste Classes (12 original + 5 glass sub-types added in v2.0):
 1. Plastic bottles
 2. Plastic covers
 3. Paper
 4. Cardboard
 5. Newspapers
 6. Metal cans
 7. Aluminium
 8. Glass bottles
 9. Food waste
10. Vegetable waste
11. Organic waste
12. E-waste
13. Transparent glass bottles  [NEW]
14. Green glass bottles         [NEW]
15. Brown glass bottles         [NEW]
16. Glass jars                  [NEW]
17. Broken glass pieces         [NEW]
"""

import os
import sys
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers, applications

# Ensure model directory exists
MODEL_DIR = os.path.join(os.path.dirname(__file__), "model")
os.makedirs(MODEL_DIR, exist_ok=True)
MODEL_SAVE_PATH = os.path.join(MODEL_DIR, "waste_classifier.keras")

CLASSES = [
    "Plastic bottles",
    "Plastic covers",
    "Paper",
    "Cardboard",
    "Newspapers",
    "Metal cans",
    "Aluminium",
    "Glass bottles",
    "Food waste",
    "Vegetable waste",
    "Organic waste",
    "E-waste",
    # --- Glass sub-types (v2.0 extension) ---
    "Transparent glass bottles",
    "Green glass bottles",
    "Brown glass bottles",
    "Glass jars",
    "Broken glass pieces"
]

def build_transfer_learning_model(num_classes=len(CLASSES), input_shape=(224, 224, 3)):
    """
    Builds a Transfer Learning model using MobileNetV2 backbone
    pre-trained on ImageNet, frozen initially, with custom classification head.
    """
    print(f"[*] Initializing MobileNetV2 backbone (input_shape={input_shape})...")
    base_model = applications.MobileNetV2(
        input_shape=input_shape,
        include_top=False,
        weights="imagenet"
    )
    base_model.trainable = False  # Freeze base feature extractor

    inputs = keras.Input(shape=input_shape, name="waste_image_input")
    x = applications.mobilenet_v2.preprocess_input(inputs)
    x = base_model(x, training=False)
    x = layers.GlobalAveragePooling2D(name="global_avg_pool")(x)
    x = layers.BatchNormalization(name="batch_norm")(x)
    x = layers.Dense(512, activation="relu", name="dense_feature_1")(x)
    x = layers.Dropout(0.35, name="dropout_1")(x)
    x = layers.Dense(256, activation="relu", name="dense_feature_2")(x)
    x = layers.Dropout(0.25, name="dropout_2")(x)
    outputs = layers.Dense(num_classes, activation="softmax", name="waste_class_probabilities")(x)

    model = keras.Model(inputs, outputs, name="SmartWasteClassifier_MobileNetV2")

    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=1e-3),
        loss="categorical_crossentropy",
        metrics=["accuracy", keras.metrics.Precision(name="precision"), keras.metrics.Recall(name="recall")]
    )

    return model

def train_or_export_model():
    print("=" * 60)
    print("SMART WASTE SEGREGATION & RECYCLING SYSTEM - MODEL PIPELINE")
    print("=" * 60)
    print(f"Target Classes ({len(CLASSES)}):")
    for idx, cls in enumerate(CLASSES, 1):
        print(f"  {idx:2d}. {cls}")
    print("-" * 60)

    dataset_path = os.path.join(os.path.dirname(__file__), "dataset")
    model = build_transfer_learning_model()

    if os.path.exists(dataset_path) and len(os.listdir(dataset_path)) > 0:
        print(f"[*] Found dataset at: {dataset_path}")
        print("[*] Loading training and validation generators...")
        train_ds = keras.utils.image_dataset_from_directory(
            dataset_path,
            validation_split=0.2,
            subset="training",
            seed=42,
            image_size=(224, 224),
            batch_size=32,
            label_mode="categorical"
        )
        val_ds = keras.utils.image_dataset_from_directory(
            dataset_path,
            validation_split=0.2,
            subset="validation",
            seed=42,
            image_size=(224, 224),
            batch_size=32,
            label_mode="categorical"
        )
        print("[*] Training model for 10 epochs...")
        history = model.fit(train_ds, validation_data=val_ds, epochs=10)
        print("[+] Training complete!")
    else:
        print("[*] Note: No local 'dataset/' folder found. Initializing and saving")
        print("    Transfer Learning Model with MobileNetV2 weights and classification head...")

    # Save trained model to disk
    print(f"[*] Saving model to: {MODEL_SAVE_PATH}")
    model.save(MODEL_SAVE_PATH)
    print(f"[+] Model successfully saved to {MODEL_SAVE_PATH}")
    print("=" * 60)
    return model

if __name__ == "__main__":
    train_or_export_model()
