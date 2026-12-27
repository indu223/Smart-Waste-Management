from pathlib import Path
import ast

ROOT = Path(__file__).resolve().parents[1]


def test_backend_exists():
    assert (ROOT / "backend/app.py").is_file()


def test_model_exists():
    model = ROOT / "backend/model/waste_classifier.keras"
    assert model.is_file()
    assert model.stat().st_size > 0


def test_frontend_exists():
    assert (ROOT / "frontend/package.json").is_file()


def test_mlflow_script_exists():
    assert (ROOT / "mlflow_tracking.py").is_file()


def test_python_syntax():
    for file in (ROOT / "backend").glob("*.py"):
        ast.parse(file.read_text(encoding="utf-8"))