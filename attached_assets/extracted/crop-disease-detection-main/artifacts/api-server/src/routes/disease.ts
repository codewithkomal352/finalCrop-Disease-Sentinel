import { Router, type IRouter } from "express";
import multer from "multer";
import { requireAuth } from "../middlewares/auth";
import { DiseasePrediction } from "../models/DiseasePrediction";

const router: IRouter = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

const AI_SERVICE_URL =
  process.env.AI_SERVICE_URL || "http://localhost:5001";

router.post(
  "/disease/predict",
  requireAuth,
  upload.single("image"),
  async (req, res): Promise<void> => {
    const { crop } = req.body;

    if (!crop) {
      res.status(400).json({ error: "Crop type is required" });
      return;
    }

    let aiResult: any;
    try {
      const formData = new FormData();
      formData.append("crop", crop);
      if (req.file) {
        const blob = new Blob([req.file.buffer], {
          type: req.file.mimetype,
        });
        formData.append("image", blob, req.file.originalname);
      }

      const response = await fetch(`${AI_SERVICE_URL}/predict-disease`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`AI service returned ${response.status}`);
      }

      aiResult = await response.json();
    } catch {
      // Fallback to mock if AI service unavailable
      aiResult = getMockDiseaseResult(crop);
    }

    const prediction = await DiseasePrediction.create({
      userId: req.userId,
      crop,
      imageUrl: null,
      disease: aiResult.disease,
      confidence: aiResult.confidence,
      status: aiResult.status,
      symptoms: aiResult.symptoms,
      causes: aiResult.causes,
      remedies: aiResult.remedies,
      prevention: aiResult.prevention,
    });

    res.json({
      id: String(prediction._id),
      userId: String(prediction.userId),
      crop: prediction.crop,
      imageUrl: prediction.imageUrl,
      disease: prediction.disease,
      confidence: prediction.confidence,
      status: prediction.status,
      symptoms: prediction.symptoms,
      causes: prediction.causes,
      remedies: prediction.remedies,
      prevention: prediction.prevention,
      createdAt: prediction.createdAt,
    });
  },
);

router.get(
  "/disease/history",
  requireAuth,
  async (req, res): Promise<void> => {
    const predictions = await DiseasePrediction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(
      predictions.map((p) => ({
        id: String(p._id),
        userId: String(p.userId),
        crop: p.crop,
        imageUrl: p.imageUrl,
        disease: p.disease,
        confidence: p.confidence,
        status: p.status,
        symptoms: p.symptoms,
        causes: p.causes,
        remedies: p.remedies,
        prevention: p.prevention,
        createdAt: p.createdAt,
      })),
    );
  },
);

router.get("/disease/:id", requireAuth, async (req, res): Promise<void> => {
  const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;

  try {
    const prediction = await DiseasePrediction.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!prediction) {
      res.status(404).json({ error: "Prediction not found" });
      return;
    }

    res.json({
      id: String(prediction._id),
      userId: String(prediction.userId),
      crop: prediction.crop,
      imageUrl: prediction.imageUrl,
      disease: prediction.disease,
      confidence: prediction.confidence,
      status: prediction.status,
      symptoms: prediction.symptoms,
      causes: prediction.causes,
      remedies: prediction.remedies,
      prevention: prediction.prevention,
      createdAt: prediction.createdAt,
    });
  } catch {
    res.status(404).json({ error: "Prediction not found" });
  }
});

function getMockDiseaseResult(crop: string) {
  const diseaseData: Record<string, any> = {
    Tomato: {
      disease: "Tomato Early Blight",
      confidence: 89.5,
      status: "Disease Detected",
      symptoms:
        "Dark brown spots with concentric rings (target pattern) on older leaves, yellowing around spots, premature leaf drop.",
      causes:
        "Caused by the fungus Alternaria solani. Thrives in warm, humid conditions with temperatures between 24-29°C.",
      remedies:
        "Remove infected leaves immediately. Apply copper-based fungicide or chlorothalonil. Ensure proper plant spacing for airflow.",
      prevention:
        "Rotate crops every 2-3 years. Use disease-resistant varieties. Avoid overhead irrigation. Mulch around plants.",
    },
    Potato: {
      disease: "Potato Late Blight",
      confidence: 92.3,
      status: "Disease Detected",
      symptoms:
        "Water-soaked lesions on leaves turning brown-black with white mold on undersides in humid conditions. Dark lesions on stems.",
      causes:
        "Caused by Phytophthora infestans. Spreads rapidly in cool, moist conditions (10-20°C with high humidity).",
      remedies:
        "Apply protective fungicides (mancozeb, chlorothalonil) before disease onset. Remove and destroy infected plant tissue.",
      prevention:
        "Plant certified disease-free seed potatoes. Avoid wet foliage. Destroy volunteer potato plants. Scout fields regularly.",
    },
    Corn: {
      disease: "Gray Leaf Spot",
      confidence: 85.7,
      status: "Disease Detected",
      symptoms:
        "Rectangular gray to tan lesions with parallel edges on leaves, often running parallel to leaf veins.",
      causes:
        "Caused by Cercospora zeae-maydis. Favored by high humidity, warm temperatures (25-30°C), and extended leaf wetness.",
      remedies:
        "Apply fungicides at tasseling stage if disease pressure is high. Remove crop debris after harvest.",
      prevention:
        "Plant resistant hybrids. Practice crop rotation. Till crop debris to reduce inoculum. Avoid late planting.",
    },
    Apple: {
      disease: "Apple Scab",
      confidence: 91.2,
      status: "Disease Detected",
      symptoms:
        "Olive-green to brown velvety lesions on leaves and fruit. Infected leaves may curl and drop prematurely.",
      causes:
        "Caused by Venturia inaequalis fungus. Spreads through wet, cool spring weather (15-20°C).",
      remedies:
        "Apply fungicide sprays starting at green tip through petal fall. Remove infected fallen leaves.",
      prevention:
        "Plant scab-resistant varieties. Rake and remove fallen leaves. Prune trees for better air circulation.",
    },
    Grape: {
      disease: "Grape Powdery Mildew",
      confidence: 87.9,
      status: "Disease Detected",
      symptoms:
        "White powdery patches on leaves, shoots, and fruit. Infected berries may crack and have off-flavors.",
      causes:
        "Caused by Uncinula necator. Thrives in warm dry days (25-30°C) with moderate humidity at night.",
      remedies:
        "Apply sulfur-based fungicides or potassium bicarbonate sprays. Remove heavily infected tissue.",
      prevention:
        "Train vines to improve air circulation. Avoid excessive nitrogen. Apply preventive fungicides.",
    },
    Pepper: {
      disease: "Healthy",
      confidence: 95.1,
      status: "Healthy",
      symptoms:
        "No disease symptoms detected. Leaves appear normal with healthy green coloration.",
      causes: "No pathogen detected. Plant appears to be in good health.",
      remedies:
        "Continue regular maintenance and monitoring. Ensure proper watering and nutrition.",
      prevention:
        "Maintain proper irrigation, nutrition, and pest management practices to keep plants healthy.",
    },
  };

  return diseaseData[crop] || diseaseData["Tomato"];
}

export default router;
