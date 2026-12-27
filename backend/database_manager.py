"""
Smart Waste Segregation and Recycling System - Database Manager
Final-Year B.Tech AIML Project

Provides SQLite storage for:
- Analysis history records
- Dashboard metrics and aggregations
- Category distribution and recyclability statistics
"""

import os
import json
import sqlite3
from datetime import datetime, timedelta

DB_DIR = os.path.join(os.path.dirname(__file__), "database")
os.makedirs(DB_DIR, exist_ok=True)
DB_PATH = os.path.join(DB_DIR, "waste_database.db")

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS analysis_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        image_url TEXT NOT NULL,
        original_name TEXT,
        material_name TEXT NOT NULL,
        category TEXT NOT NULL,
        category_code TEXT NOT NULL,
        confidence REAL NOT NULL,
        is_recyclable INTEGER NOT NULL,
        recyclability_type TEXT,
        recycling_possibilities TEXT,
        disposal_instructions TEXT,
        carbon_reduction TEXT,
        degradation_time TEXT,
        is_uncertain INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    """)

    conn.commit()

    # Check if empty; if so, populate with rich realistic academic demo history
    cursor.execute("SELECT COUNT(*) as count FROM analysis_history;")
    count = cursor.fetchone()["count"]
    if count == 0:
        seed_sample_data(conn)

    conn.close()

def seed_sample_data(conn):
    """Seeds initial demonstration dataset for academic presentation."""
    samples = [
        {
            "filename": "sample_bottle.jpg",
            "image_url": "https://images.unsplash.com/photo-1562077772-3ab1218634e2?w=500&q=80",
            "original_name": "pet_water_bottle.jpg",
            "material_name": "Plastic bottles",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 96.4,
            "is_recyclable": 1,
            "recyclability_type": "High Recyclability (Type 1 PET)",
            "recycling_possibilities": json.dumps([
                "Processed into food-grade rPET bottles.",
                "Spun into recycled polyester yarn for athletic wear."
            ]),
            "disposal_instructions": json.dumps([
                "Empty leftover liquid completely.",
                "Rinse with clean water and crush.",
                "Deposit in DRY WASTE (Blue) recycling bin."
            ]),
            "carbon_reduction": "Saves ~1.5 kg CO2 per kg PET recycled.",
            "degradation_time": "450 to 1,000 years in landfills.",
            "is_uncertain": 0,
            "days_ago": 3
        },
        {
            "filename": "sample_apple.jpg",
            "image_url": "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=500&q=80",
            "original_name": "apple_cores_peels.jpg",
            "material_name": "Vegetable waste",
            "category": "CATEGORY 1: WET WASTE",
            "category_code": "WET",
            "confidence": 94.8,
            "is_recyclable": 1,
            "recyclability_type": "100% Compostable (Organic Biomass)",
            "recycling_possibilities": json.dumps([
                "Vermicomposting into organic worm-cast fertilizer.",
                "Municipal anaerobic digestion for green methane fuel."
            ]),
            "disposal_instructions": json.dumps([
                "Strip away any produce labels or stickers.",
                "Chop large peels for rapid microbial composting.",
                "Deposit in WET WASTE (Green) compost bin."
            ]),
            "carbon_reduction": "Prevents landfill methane gas emissions.",
            "degradation_time": "2 to 8 weeks.",
            "is_uncertain": 0,
            "days_ago": 2
        },
        {
            "filename": "sample_can.jpg",
            "image_url": "https://images.unsplash.com/photo-1584282479905-23c2a688b1fc?w=500&q=80",
            "original_name": "aluminium_soda_can.jpg",
            "material_name": "Aluminium",
            "category": "CATEGORY 3: METAL WASTE",
            "category_code": "METAL",
            "confidence": 98.2,
            "is_recyclable": 1,
            "recyclability_type": "100% Infinitely Recyclable (Alloy)",
            "recycling_possibilities": [
                "Re-melted into new beverage cans within 60 days.",
                "Extruded into automotive components and window frames."
            ],
            "disposal_instructions": json.dumps([
                "Drain remaining soda completely.",
                "Rinse clean with water.",
                "Deposit in METAL WASTE (Silver) bin."
            ]),
            "carbon_reduction": "Conserves 95% energy vs virgin bauxite smelting.",
            "degradation_time": "200 to 500 years.",
            "is_uncertain": 0,
            "days_ago": 2
        },
        {
            "filename": "sample_cardboard.jpg",
            "image_url": "https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&q=80",
            "original_name": "shipping_cardboard_box.jpg",
            "material_name": "Cardboard",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 95.1,
            "is_recyclable": 1,
            "recyclability_type": "High Recyclability (Corrugated)",
            "recycling_possibilities": json.dumps([
                "Repulped into fresh shipping cartons and egg trays.",
                "Shredded for garden moisture barrier mulch."
            ]),
            "disposal_instructions": json.dumps([
                "Remove all shipping tape and bubble wraps.",
                "Flatten box completely to save volume.",
                "Keep dry and place in DRY WASTE bin."
            ]),
            "carbon_reduction": "Uses 24% less energy than virgin paperboard.",
            "degradation_time": "2 to 3 months.",
            "is_uncertain": 0,
            "days_ago": 1
        },
        {
            "filename": "sample_glass_green.jpg",
            "image_url": "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=500&q=80",
            "original_name": "green_wine_bottle.jpg",
            "material_name": "Green glass bottles",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 97.5,
            "is_recyclable": 1,
            "recyclability_type": "100% Infinitely Recyclable (Green Cullet)",
            "recycling_possibilities": json.dumps([
                "Remelted into new green glass containers in a closed-loop cullet cycle.",
                "Added to road-surfacing asphalt and decorative aggregate for construction."
            ]),
            "disposal_instructions": json.dumps([
                "Rinse wine or beverage residues clean with water.",
                "Remove metal screw-caps or foil and place them in Metal Waste.",
                "Sort green glass separately from clear and brown glass.",
                "Deposit in DRY WASTE (Blue) bin or dedicated glass drop-off point."
            ]),
            "carbon_reduction": "Saves 315 kg CO2 per tonne of green cullet processed.",
            "degradation_time": "Over 1,000,000 years in nature.",
            "is_uncertain": 0,
            "days_ago": 1
        },
        {
            "filename": "sample_glass_jar.jpg",
            "image_url": "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=500&q=80",
            "original_name": "glass_storage_mason_jar.jpg",
            "material_name": "Glass jars",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 95.1,
            "is_recyclable": 1,
            "recyclability_type": "100% Infinitely Recyclable (Clear Cullet)",
            "recycling_possibilities": json.dumps([
                "Crushed into cullet and remelted into new food-grade glass jars.",
                "Upcycled as pencil holders, candle holders, or spice organisers."
            ]),
            "disposal_instructions": json.dumps([
                "Remove lids: metal lids go to Metal Waste, plastic lids to Dry Waste.",
                "Rinse out all food residue thoroughly.",
                "Deposit clean jar in DRY WASTE (Blue) or glass drop-off point."
            ]),
            "carbon_reduction": "Recycling one glass jar saves enough energy to power an LED bulb for 4 hours.",
            "degradation_time": "Over 1,000,000 years in nature.",
            "is_uncertain": 0,
            "days_ago": 0
        },
        {
            "filename": "sample_broken_glass.jpg",
            "image_url": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
            "original_name": "broken_glass_shards.jpg",
            "material_name": "Broken glass pieces",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 91.8,
            "is_recyclable": 1,
            "recyclability_type": "Recyclable with Special Handling (Broken Cullet)",
            "recycling_possibilities": json.dumps([
                "Crushed into cullet powder for glass wool insulation and fibre-optic panels.",
                "Ground as fine aggregate for concrete and terrazzo floor mixes."
            ]),
            "disposal_instructions": json.dumps([
                "NEVER place loose broken glass directly in ordinary recycling bins — serious injury risk.",
                "Wrap broken pieces firmly in several layers of thick cardboard or newspaper.",
                "Seal the parcel with strong tape and label it clearly: BROKEN GLASS — SHARP.",
                "Deliver wrapped parcel to an authorised glass recycling or hazardous waste drop-off."
            ]),
            "carbon_reduction": "Properly handled broken glass prevents facility injuries and stream contamination.",
            "degradation_time": "Over 1,000,000 years in nature.",
            "is_uncertain": 0,
            "days_ago": 0
        },
        {
            "filename": "sample_ewaste.jpg",
            "image_url": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500&q=80",
            "original_name": "old_pc_motherboard.jpg",
            "material_name": "E-waste",
            "category": "CATEGORY 2: DRY WASTE",
            "category_code": "DRY",
            "confidence": 92.7,
            "is_recyclable": 1,
            "recyclability_type": "Specialized E-Waste Recycling",
            "recycling_possibilities": json.dumps([
                "Hydrometallurgical extraction of gold, silver, and copper.",
                "Component recovery for electronic education kits."
            ]),
            "disposal_instructions": json.dumps([
                "DO NOT throw into normal municipal waste dustbins.",
                "Remove lithium batteries to eliminate fire hazards.",
                "Deliver to certified E-waste collection centers."
            ]),
            "carbon_reduction": "Prevents toxic lead and cadmium groundwater contamination.",
            "degradation_time": "Indefinite.",
            "is_uncertain": 0,
            "days_ago": 0
        },
        {
            "filename": "sample_food.jpg",
            "image_url": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80",
            "original_name": "food_meal_leftovers.jpg",
            "material_name": "Food waste",
            "category": "CATEGORY 1: WET WASTE",
            "category_code": "WET",
            "confidence": 93.3,
            "is_recyclable": 1,
            "recyclability_type": "Compostable & Biodegradable",
            "recycling_possibilities": json.dumps([
                "Aerobic composting for community gardens.",
                "Bio-gas generation for cooking fuel."
            ]),
            "disposal_instructions": json.dumps([
                "Drain liquid gravies before discarding.",
                "Keep free of plastic cutlery or foil wraps.",
                "Deposit in WET WASTE (Green) compost bin."
            ]),
            "carbon_reduction": "Eliminates potent methane production in landfills.",
            "degradation_time": "1 to 6 months.",
            "is_uncertain": 0,
            "days_ago": 0
        },
        {
            "filename": "sample_tin_can.jpg",
            "image_url": "https://images.unsplash.com/photo-1584282479905-23c2a688b1fc?w=500&q=80",
            "original_name": "soup_tin_can.jpg",
            "material_name": "Metal cans",
            "category": "CATEGORY 3: METAL WASTE",
            "category_code": "METAL",
            "confidence": 96.9,
            "is_recyclable": 1,
            "recyclability_type": "100% Infinitely Recyclable (Steel)",
            "recycling_possibilities": json.dumps([
                "Melted for structural construction steel beams.",
                "Remanufactured into appliance metal frames."
            ]),
            "disposal_instructions": json.dumps([
                "Scrape out food residue and rinse.",
                "Push sharp lid inside the can.",
                "Deposit in METAL WASTE (Silver) bin."
            ]),
            "carbon_reduction": "Conserves 74% energy and 1.5 tons of iron ore.",
            "degradation_time": "50 to 100 years.",
            "is_uncertain": 0,
            "days_ago": 0
        }
    ]

    cursor = conn.cursor()
    for s in samples:
        time_offset = datetime.now() - timedelta(days=s.get("days_ago", 0), hours=2)
        formatted_time = time_offset.strftime("%Y-%m-%d %H:%M:%S")

        possibilities = s["recycling_possibilities"]
        if isinstance(possibilities, list):
            possibilities = json.dumps(possibilities)

        cursor.execute("""
            INSERT INTO analysis_history (
                filename, image_url, original_name, material_name,
                category, category_code, confidence, is_recyclable,
                recyclability_type, recycling_possibilities, disposal_instructions,
                carbon_reduction, degradation_time, is_uncertain, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            s["filename"], s["image_url"], s["original_name"], s["material_name"],
            s["category"], s["category_code"], s["confidence"], s["is_recyclable"],
            s["recyclability_type"], possibilities, s["disposal_instructions"],
            s["carbon_reduction"], s["degradation_time"], s["is_uncertain"], formatted_time
        ))

    conn.commit()

def save_analysis_record(record):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO analysis_history (
            filename, image_url, original_name, material_name,
            category, category_code, confidence, is_recyclable,
            recyclability_type, recycling_possibilities, disposal_instructions,
            carbon_reduction, degradation_time, is_uncertain, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        record.get("filename"),
        record.get("image_url"),
        record.get("original_name"),
        record.get("material_name"),
        record.get("category"),
        record.get("category_code"),
        record.get("confidence"),
        1 if record.get("is_recyclable") else 0,
        record.get("recyclability_type"),
        json.dumps(record.get("recycling_possibilities", [])),
        json.dumps(record.get("disposal_instructions", [])),
        record.get("eco_impact", {}).get("carbon_reduction", ""),
        record.get("eco_impact", {}).get("degradation_time", ""),
        1 if record.get("is_uncertain") else 0,
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    inserted_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return inserted_id

def get_history_records(search=None, category=None, recyclable=None, limit=50, offset=0):
    conn = get_connection()
    cursor = conn.cursor()

    query = "SELECT * FROM analysis_history WHERE 1=1"
    params = []

    if search:
        query += " AND (material_name LIKE ? OR original_name LIKE ?)"
        params.extend([f"%{search}%", f"%{search}%"])

    if category and category.upper() != "ALL":
        query += " AND category_code = ?"
        params.append(category.upper())

    if recyclable is not None and recyclable.lower() != "all":
        val = 1 if recyclable.lower() in ("true", "1", "yes") else 0
        query += " AND is_recyclable = ?"
        params.append(val)

    # Count total matching
    count_query = query.replace("SELECT *", "SELECT COUNT(*) as total")
    cursor.execute(count_query, params)
    total_count = cursor.fetchone()["total"]

    query += " ORDER BY id DESC LIMIT ? OFFSET ?"
    params.extend([limit, offset])

    cursor.execute(query, params)
    rows = cursor.fetchall()

    results = []
    for r in rows:
        results.append({
            "id": r["id"],
            "filename": r["filename"],
            "image_url": r["image_url"],
            "original_name": r["original_name"],
            "material_name": r["material_name"],
            "category": r["category"],
            "category_code": r["category_code"],
            "confidence": r["confidence"],
            "is_recyclable": bool(r["is_recyclable"]),
            "recyclability_type": r["recyclability_type"],
            "recycling_possibilities": json.loads(r["recycling_possibilities"] or "[]"),
            "disposal_instructions": json.loads(r["disposal_instructions"] or "[]"),
            "carbon_reduction": r["carbon_reduction"],
            "degradation_time": r["degradation_time"],
            "is_uncertain": bool(r["is_uncertain"]),
            "created_at": r["created_at"]
        })

    conn.close()
    return {"total": total_count, "items": results}

def get_dashboard_metrics():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) as total FROM analysis_history;")
    total_images = cursor.fetchone()["total"]

    cursor.execute("SELECT COUNT(*) as count FROM analysis_history WHERE is_recyclable = 1;")
    total_recyclable = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(*) as count FROM analysis_history WHERE category_code = 'WET';")
    wet_count = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(*) as count FROM analysis_history WHERE category_code = 'DRY';")
    dry_count = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(*) as count FROM analysis_history WHERE category_code = 'METAL';")
    metal_count = cursor.fetchone()["count"]

    recycling_percentage = round((total_recyclable / total_images * 100.0), 1) if total_images > 0 else 0.0

    # Distribution for Pie Chart
    waste_distribution = [
        {"name": "Wet Waste", "count": wet_count, "color": "#10b981", "code": "WET"},
        {"name": "Dry Waste", "count": dry_count, "color": "#3b82f6", "code": "DRY"},
        {"name": "Metal Waste", "count": metal_count, "color": "#94a3b8", "code": "METAL"}
    ]

    # Material-wise breakdown for Bar Chart
    cursor.execute("""
        SELECT material_name, category_code, COUNT(*) as count
        FROM analysis_history
        WHERE is_uncertain = 0
        GROUP BY material_name
        ORDER BY count DESC
        LIMIT 8;
    """)
    material_breakdown = [
        {"material": row["material_name"], "count": row["count"], "category": row["category_code"]}
        for row in cursor.fetchall()
    ]

    # Recent 7-day trend
    cursor.execute("""
        SELECT DATE(created_at) as date,
               SUM(CASE WHEN category_code = 'WET' THEN 1 ELSE 0 END) as wet,
               SUM(CASE WHEN category_code = 'DRY' THEN 1 ELSE 0 END) as dry,
               SUM(CASE WHEN category_code = 'METAL' THEN 1 ELSE 0 END) as metal,
               COUNT(*) as total
        FROM analysis_history
        GROUP BY DATE(created_at)
        ORDER BY DATE(created_at) DESC
        LIMIT 7;
    """)
    trends = [
        {"date": row["date"], "wet": row["wet"], "dry": row["dry"], "metal": row["metal"], "total": row["total"]}
        for row in cursor.fetchall()
    ]
    trends.reverse()

    # Recent 6 items
    cursor.execute("SELECT * FROM analysis_history ORDER BY id DESC LIMIT 6;")
    recent_items = []
    for r in cursor.fetchall():
        recent_items.append({
            "id": r["id"],
            "filename": r["filename"],
            "image_url": r["image_url"],
            "original_name": r["original_name"],
            "material_name": r["material_name"],
            "category": r["category"],
            "category_code": r["category_code"],
            "confidence": r["confidence"],
            "is_recyclable": bool(r["is_recyclable"]),
            "created_at": r["created_at"]
        })

    conn.close()

    return {
        "total_images": total_images,
        "total_recyclable": total_recyclable,
        "wet_waste_count": wet_count,
        "dry_waste_count": dry_count,
        "metal_waste_count": metal_count,
        "recycling_percentage": recycling_percentage,
        "waste_distribution": waste_distribution,
        "material_breakdown": material_breakdown,
        "activity_trends": trends,
        "recent_history": recent_items
    }

def delete_record(record_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM analysis_history WHERE id = ?", (record_id,))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted

def clear_all_history():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM analysis_history;")
    conn.commit()
    conn.close()
    return True
