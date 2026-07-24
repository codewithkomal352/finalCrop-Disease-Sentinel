"""
AI Crop Disease Detection & Yield Prediction Service
=====================================================
This is a DEMO/MOCK AI service for development purposes.
The API architecture is ready to plug in a real trained CNN model.

To use a real model:
1. Replace get_disease_prediction() with real inference code
2. Load your trained .h5 or .pt model at startup
3. Replace get_yield_prediction() with a trained regression model

NOTE: All predictions from this service are clearly labeled as demo predictions.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import random
import math

app = Flask(__name__)
CORS(app)

PORT = int(os.environ.get("PORT", 5001))

# ============================================================
# MOCK DISEASE PREDICTION DATA
# In production: replace with real CNN inference
# ============================================================

DISEASE_DATABASE = {
    "Tomato": [
        {
            "disease": "Tomato Early Blight",
            "confidence": 89.5,
            "status": "Disease Detected",
            "symptoms": "Dark brown spots with concentric rings (target pattern) on older leaves, yellowing around spots, premature leaf drop.",
            "causes": "Caused by the fungus Alternaria solani. Thrives in warm, humid conditions with temperatures between 24-29\u00b0C.",
            "remedies": "Remove infected leaves immediately. Apply copper-based fungicide or chlorothalonil. Ensure proper plant spacing for airflow.",
            "prevention": "Rotate crops every 2-3 years. Use disease-resistant varieties. Avoid overhead irrigation. Mulch around plants.",
        },
        {
            "disease": "Tomato Leaf Mold",
            "confidence": 84.2,
            "status": "Disease Detected",
            "symptoms": "Pale greenish-yellow spots on upper leaf surface with olive-green to grayish-purple velvety mold on underside.",
            "causes": "Caused by the fungus Passalora fulva. Thrives in humid greenhouse conditions above 85% relative humidity.",
            "remedies": "Reduce humidity by improving ventilation. Apply fungicides containing mancozeb or chlorothalonil.",
            "prevention": "Improve air circulation. Avoid working among wet plants. Use resistant varieties when possible.",
        },
    ],
    "Potato": [
        {
            "disease": "Potato Late Blight",
            "confidence": 92.3,
            "status": "Disease Detected",
            "symptoms": "Water-soaked lesions on leaves turning brown-black with white mold on undersides in humid conditions. Dark lesions on stems.",
            "causes": "Caused by Phytophthora infestans. Spreads rapidly in cool, moist conditions (10-20\u00b0C with high humidity).",
            "remedies": "Apply protective fungicides (mancozeb, chlorothalonil) before disease onset. Remove and destroy infected plant tissue.",
            "prevention": "Plant certified disease-free seed potatoes. Avoid wet foliage. Destroy volunteer potato plants. Scout fields regularly.",
        },
        {
            "disease": "Potato Early Blight",
            "confidence": 87.6,
            "status": "Disease Detected",
            "symptoms": "Small dark brown circular lesions with concentric rings, yellowing of leaves from the bottom up.",
            "causes": "Caused by Alternaria solani. More severe in warm (24-29\u00b0C), wet weather and in stressed or aging plants.",
            "remedies": "Apply fungicide sprays every 7-10 days. Remove and destroy infected debris after harvest.",
            "prevention": "Use certified seed potatoes. Rotate crops. Maintain proper nutrition to reduce plant stress.",
        },
    ],
    "Corn": [
        {
            "disease": "Gray Leaf Spot",
            "confidence": 85.7,
            "status": "Disease Detected",
            "symptoms": "Rectangular gray to tan lesions with parallel edges on leaves, often running parallel to leaf veins.",
            "causes": "Caused by Cercospora zeae-maydis. Favored by high humidity, warm temperatures (25-30\u00b0C), and extended leaf wetness.",
            "remedies": "Apply fungicides at tasseling stage if disease pressure is high. Remove crop debris after harvest.",
            "prevention": "Plant resistant hybrids. Practice crop rotation. Till crop debris to reduce inoculum. Avoid late planting.",
        },
    ],
    "Apple": [
        {
            "disease": "Apple Scab",
            "confidence": 91.2,
            "status": "Disease Detected",
            "symptoms": "Olive-green to brown velvety lesions on leaves and fruit. Infected leaves may curl and drop prematurely.",
            "causes": "Caused by Venturia inaequalis fungus. Spreads through wet, cool spring weather (15-20\u00b0C).",
            "remedies": "Apply fungicide sprays starting at green tip through petal fall. Remove infected fallen leaves.",
            "prevention": "Plant scab-resistant varieties. Rake and remove fallen leaves. Prune trees for better air circulation.",
        },
    ],
    "Grape": [
        {
            "disease": "Grape Powdery Mildew",
            "confidence": 87.9,
            "status": "Disease Detected",
            "symptoms": "White powdery patches on leaves, shoots, and fruit. Infected berries may crack and have off-flavors.",
            "causes": "Caused by Uncinula necator. Thrives in warm dry days (25-30\u00b0C) with moderate humidity at night.",
            "remedies": "Apply sulfur-based fungicides or potassium bicarbonate sprays. Remove heavily infected tissue.",
            "prevention": "Train vines to improve air circulation. Avoid excessive nitrogen. Apply preventive fungicides.",
        },
    ],
    "Pepper": [
        {
            "disease": "Healthy",
            "confidence": 95.1,
            "status": "Healthy",
            "symptoms": "No disease symptoms detected. Leaves appear normal with healthy green coloration.",
            "causes": "No pathogen detected. Plant appears to be in good health.",
            "remedies": "Continue regular maintenance and monitoring. Ensure proper watering and nutrition.",
            "prevention": "Maintain proper irrigation, nutrition, and pest management to keep plants healthy.",
        },
    ],
}

# Base yields per crop (tons/acre)
BASE_YIELDS = {
    "Tomato": 8.5,
    "Potato": 12.0,
    "Corn": 5.5,
    "Apple": 6.0,
    "Grape": 4.5,
    "Pepper": 7.0,
    "Wheat": 3.5,
    "Rice": 4.0,
}

SOIL_BONUS = {
    "Loamy": 0.15,
    "Silty": 0.10,
    "Clay": 0.00,
    "Sandy": -0.10,
    "Peaty": 0.05,
    "Chalky": -0.05,
}


def get_disease_prediction(crop: str, has_image: bool) -> dict:
    """
    DEMO IMPLEMENTATION
    -------------------
    In production: load a trained CNN model (e.g., ResNet50, MobileNetV2)
    and run inference on the uploaded image.
    
    Example production code:
        model = tf.keras.models.load_model("models/crop_disease_model.h5")
        img = preprocess_image(image_bytes)
        predictions = model.predict(img)
        class_idx = np.argmax(predictions[0])
        disease = CLASS_NAMES[class_idx]
        confidence = float(predictions[0][class_idx]) * 100
    """
    options = DISEASE_DATABASE.get(crop, DISEASE_DATABASE["Tomato"])
    result = random.choice(options).copy()
    
    # Add slight randomness to confidence to simulate model variance
    result["confidence"] = round(
        result["confidence"] + random.uniform(-3.0, 3.0), 1
    )
    result["_demo"] = True
    result["_note"] = "This is a demo prediction. Real AI model inference will be used in production."
    
    return result


def get_yield_prediction(data: dict) -> dict:
    """
    DEMO IMPLEMENTATION
    -------------------
    In production: load a trained regression model (e.g., XGBoost, Random Forest)
    trained on historical yield data with climate and soil features.
    
    Example production code:
        model = joblib.load("models/yield_model.pkl")
        features = extract_features(data)
        predicted_yield = float(model.predict([features])[0])
    """
    crop = data.get("crop", "Tomato")
    base = BASE_YIELDS.get(crop, 5.0)
    
    score = 1.0
    
    temp = float(data.get("temperature", 25))
    if 20 <= temp <= 28:
        score += 0.10
    elif temp < 10 or temp > 35:
        score -= 0.20
    
    rain = float(data.get("rainfall", 800))
    if 500 <= rain <= 1200:
        score += 0.10
    elif rain < 200:
        score -= 0.25
    elif rain > 1800:
        score -= 0.15
    
    hum = float(data.get("humidity", 65))
    if 50 <= hum <= 75:
        score += 0.05
    elif hum > 90:
        score -= 0.10
    
    soil = data.get("soilType", "Loamy")
    score += SOIL_BONUS.get(soil, 0)
    
    fert = float(data.get("fertilizerUsage", 100))
    if 50 <= fert <= 150:
        score += 0.10
    elif fert > 200:
        score -= 0.05
    
    score = max(0.4, min(1.5, score))
    
    land_area = float(data.get("landArea", 1))
    predicted_yield = round(base * score * 10) / 10
    variance = round(predicted_yield * 0.15 * 10) / 10
    
    return {
        "predictedYield": predicted_yield,
        "yieldMin": round((predicted_yield - variance) * 10) / 10,
        "yieldMax": round((predicted_yield + variance) * 10) / 10,
        "confidence": min(int(72 + score * 10), 96),
        "totalExpected": round(predicted_yield * land_area * 10) / 10,
        "_demo": True,
        "_note": "This is a demo prediction. A trained ML model will be used in production.",
    }


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "crop-ai-service", "demo_mode": True})


@app.route("/predict-disease", methods=["POST"])
def predict_disease():
    crop = request.form.get("crop") or (request.json or {}).get("crop", "Tomato")
    has_image = "image" in request.files
    
    result = get_disease_prediction(crop, has_image)
    return jsonify(result)


@app.route("/predict-yield", methods=["POST"])
def predict_yield():
    data = request.get_json() or {}
    result = get_yield_prediction(data)
    return jsonify(result)


if __name__ == "__main__":
    print(f"[AI Service] Starting demo AI service on port {PORT}")
    print("[AI Service] NOTE: This is a demo service with mock predictions.")
    print("[AI Service] Replace prediction functions with real ML models for production.")
    app.run(host="0.0.0.0", port=PORT, debug=False)
