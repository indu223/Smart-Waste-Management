"""
Smart Waste Segregation and Recycling System - Flask Backend API Server
Final-Year B.Tech AIML Project

Endpoints:
- POST   /api/analyze    : Upload & analyze waste image using TensorFlow/Keras
- GET    /api/history    : Retrieve stored waste analysis history
- GET    /api/dashboard  : Real-time dashboard KPI metrics & distribution charts
- GET    /api/health     : Health check & model status
- GET    /uploads/<file> : Static file server for uploaded waste images
- DELETE /api/history/<id> : Delete individual analysis record
- DELETE /api/history    : Clear all records
- GET    /               : Serves modern React production SPA from frontend/dist
"""

import os
import uuid
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename

from model_engine import ai_engine
from database_manager import (
    init_db,
    save_analysis_record,
    get_history_records,
    get_dashboard_metrics,
    delete_record,
    clear_all_history
)

DIST_FOLDER = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))

# Initialize Flask application
app = Flask(__name__, static_folder=DIST_FOLDER if os.path.exists(DIST_FOLDER) else None)
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)

# Configurations
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), "uploads")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}
MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16 MB max upload
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_CONTENT_LENGTH

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Initialize database schema and seeds
init_db()

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route("/api/health", methods=["GET"])
def health_check():
    """System health and AI model diagnostic check."""
    return jsonify({
        "status": "healthy",
        "service": "Smart Waste Segregation and Recycling AI Engine",
        "version": "1.0.0",
        "model_loaded": ai_engine.model is not None or ai_engine.mobilenet_backbone is not None,
        "supported_formats": list(ALLOWED_EXTENSIONS),
        "target_classes_count": 12
    }), 200

@app.route("/uploads/<path:filename>", methods=["GET"])
def serve_upload(filename):
    """Serves uploaded user images."""
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

@app.route("/api/analyze", methods=["POST"])
def analyze_waste_image():
    """
    Primary Image Analysis Endpoint:
    1. Receives image multipart file.
    2. Validates format and size.
    3. Saves locally to uploads/ folder.
    4. Passes to TensorFlow/Keras WasteClassificationEngine.
    5. Determines material, category, recyclability, and disposal instructions.
    6. Stores in SQLite database.
    7. Returns complete structured JSON.
    """
    if "file" not in request.files:
        return jsonify({"success": False, "error": "No file uploaded in form data 'file'"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"success": False, "error": "No selected file"}), 400

    if not allowed_file(file.filename):
        return jsonify({
            "success": False,
            "error": f"Invalid file format. Only {', '.join(ALLOWED_EXTENSIONS).upper()} images are supported."
        }), 400

    original_filename = secure_filename(file.filename)
    extension = original_filename.rsplit(".", 1)[1].lower()
    unique_filename = f"waste_{uuid.uuid4().hex[:12]}.{extension}"
    save_path = os.path.join(app.config["UPLOAD_FOLDER"], unique_filename)

    try:
        # Save file to disk
        file.save(save_path)

        # Run AI Model Inference
        inference_result = ai_engine.analyze_image(save_path)

        # Build Host URL for client image preview
        host_url = request.host_url.rstrip("/")
        image_url = f"{host_url}/uploads/{unique_filename}"

        # Persist record in SQLite database
        db_payload = {
            "filename": unique_filename,
            "image_url": image_url,
            "original_name": original_filename,
            "material_name": inference_result["detected_material"],
            "category": inference_result["category"],
            "category_code": inference_result.get("category_code", "DRY"),
            "confidence": inference_result["confidence"],
            "is_recyclable": inference_result["is_recyclable"],
            "recyclability_type": inference_result.get("recyclability_type", ""),
            "recycling_possibilities": inference_result.get("recycling_possibilities", []),
            "disposal_instructions": inference_result.get("disposal_instructions", []),
            "eco_impact": inference_result.get("eco_impact", {}),
            "is_uncertain": inference_result.get("is_uncertain", False)
        }

        record_id = save_analysis_record(db_payload)

        # Package comprehensive response
        response_data = {
            "success": True,
            "record_id": record_id,
            "image_url": image_url,
            "filename": unique_filename,
            "original_name": original_filename,
            **inference_result
        }

        return jsonify(response_data), 200

    except Exception as e:
        print(f"[-] Error analyzing image: {str(e)}")
        return jsonify({
            "success": False,
            "error": f"Internal image analysis error: {str(e)}"
        }), 500

@app.route("/api/history", methods=["GET"])
def get_history():
    """
    Retrieves stored waste classification history with filtering.
    Query parameters:
    - search: keyword search in material or file name
    - category: WET | DRY | METAL | ALL
    - recyclable: true | false | all
    - limit: integer (default 50)
    - offset: integer (default 0)
    """
    search = request.args.get("search", None)
    category = request.args.get("category", None)
    recyclable = request.args.get("recyclable", None)
    limit = int(request.args.get("limit", 50))
    offset = int(request.args.get("offset", 0))

    data = get_history_records(search=search, category=category, recyclable=recyclable, limit=limit, offset=offset)
    return jsonify({
        "success": True,
        **data
    }), 200

@app.route("/api/dashboard", methods=["GET"])
def get_dashboard():
    """Returns aggregated real metrics for charts and KPI cards."""
    metrics = get_dashboard_metrics()
    return jsonify({
        "success": True,
        **metrics
    }), 200

@app.route("/api/history/<int:record_id>", methods=["DELETE"])
def delete_history_item(record_id):
    """Deletes single analysis record."""
    success = delete_record(record_id)
    if success:
        return jsonify({"success": True, "message": f"Record #{record_id} deleted."}), 200
    return jsonify({"success": False, "error": f"Record #{record_id} not found."}), 404

@app.route("/api/history", methods=["DELETE"])
def clear_history():
    """Clears all analysis history."""
    clear_all_history()
    return jsonify({"success": True, "message": "All history records cleared."}), 200

# Client SPA static files route
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    """Serves compiled React frontend from frontend/dist."""
    if os.path.exists(DIST_FOLDER):
        if path != "" and os.path.exists(os.path.join(DIST_FOLDER, path)):
            return send_from_directory(DIST_FOLDER, path)
        return send_from_directory(DIST_FOLDER, "index.html")
    return jsonify({
        "message": "Smart Waste Segregation and Recycling System API is running.",
        "endpoints": ["/api/health", "/api/dashboard", "/api/history", "/api/analyze"]
    }), 200

if __name__ == "__main__":
    print("=" * 60)
    print("SMART WASTE SEGREGATION AND RECYCLING SYSTEM - FLASK API")
    print("Listening on: http://127.0.0.1:5000")
    print("=" * 60)
    app.run(host="0.0.0.0", port=5000, debug=False)
