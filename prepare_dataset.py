from pathlib import Path
from sklearn.model_selection import train_test_split
import json

root = Path("mlops_data/dataset/Garbage classification")
classes = sorted(p.name for p in root.iterdir() if p.is_dir())

images = []
labels = []

for index, category in enumerate(classes):
    files = sorted((root / category).glob("*"))
    for file in files:
        if file.suffix.lower() in (".jpg", ".jpeg", ".png"):
            images.append(file.as_posix())
            labels.append(index)

train_x, temp_x, train_y, temp_y = train_test_split(
    images, labels, test_size=0.30,
    random_state=42, stratify=labels
)

val_x, test_x, val_y, test_y = train_test_split(
    temp_x, temp_y, test_size=0.50,
    random_state=42, stratify=temp_y
)

data = {
    "classes": classes,
    "train": {"images": train_x, "labels": train_y},
    "validation": {"images": val_x, "labels": val_y},
    "test": {"images": test_x, "labels": test_y}
}

Path("mlops_results").mkdir(exist_ok=True)

with open("mlops_results/dataset_split.json", "w") as f:
    json.dump(data, f, indent=2)

print("Dataset preparation completed!")
print("Classes:", classes)
print("Total images:", len(images))
print("Training images:", len(train_x))
print("Validation images:", len(val_x))
print("Testing images:", len(test_x))