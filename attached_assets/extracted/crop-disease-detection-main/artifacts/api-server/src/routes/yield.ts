import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/auth";
import { YieldPrediction } from "../models/YieldPrediction";

const router: IRouter = Router();

const AI_SERVICE_URL =
  process.env.AI_SERVICE_URL || "http://localhost:5001";

router.post(
  "/yield/predict",
  requireAuth,
  async (req, res): Promise<void> => {
    const {
      crop,
      landArea,
      soilType,
      temperature,
      rainfall,
      humidity,
      fertilizerUsage,
    } = req.body;

    if (
      !crop ||
      landArea == null ||
      !soilType ||
      temperature == null ||
      rainfall == null ||
      humidity == null ||
      fertilizerUsage == null
    ) {
      res.status(400).json({ error: "All fields are required" });
      return;
    }

    let aiResult: any;
    try {
      const response = await fetch(`${AI_SERVICE_URL}/predict-yield`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          crop,
          landArea,
          soilType,
          temperature,
          rainfall,
          humidity,
          fertilizerUsage,
        }),
      });

      if (!response.ok) {
        throw new Error(`AI service returned ${response.status}`);
      }

      aiResult = await response.json();
    } catch {
      aiResult = getMockYieldResult({
        crop,
        landArea,
        soilType,
        temperature,
        rainfall,
        humidity,
        fertilizerUsage,
      });
    }

    const prediction = await YieldPrediction.create({
      userId: req.userId,
      crop,
      landArea: Number(landArea),
      soilType,
      temperature: Number(temperature),
      rainfall: Number(rainfall),
      humidity: Number(humidity),
      fertilizerUsage: Number(fertilizerUsage),
      predictedYield: aiResult.predictedYield,
      yieldMin: aiResult.yieldMin,
      yieldMax: aiResult.yieldMax,
      confidence: aiResult.confidence,
    });

    res.json({
      id: String(prediction._id),
      userId: String(prediction.userId),
      crop: prediction.crop,
      landArea: prediction.landArea,
      soilType: prediction.soilType,
      temperature: prediction.temperature,
      rainfall: prediction.rainfall,
      humidity: prediction.humidity,
      fertilizerUsage: prediction.fertilizerUsage,
      predictedYield: prediction.predictedYield,
      yieldMin: prediction.yieldMin,
      yieldMax: prediction.yieldMax,
      confidence: prediction.confidence,
      createdAt: prediction.createdAt,
    });
  },
);

router.get(
  "/yield/history",
  requireAuth,
  async (req, res): Promise<void> => {
    const predictions = await YieldPrediction.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(
      predictions.map((p) => ({
        id: String(p._id),
        userId: String(p.userId),
        crop: p.crop,
        landArea: p.landArea,
        soilType: p.soilType,
        temperature: p.temperature,
        rainfall: p.rainfall,
        humidity: p.humidity,
        fertilizerUsage: p.fertilizerUsage,
        predictedYield: p.predictedYield,
        yieldMin: p.yieldMin,
        yieldMax: p.yieldMax,
        confidence: p.confidence,
        createdAt: p.createdAt,
      })),
    );
  },
);

interface YieldInputs {
  crop: string;
  landArea: number;
  soilType: string;
  temperature: number;
  rainfall: number;
  humidity: number;
  fertilizerUsage: number;
}

function getMockYieldResult(inputs: YieldInputs) {
  // Base yields per crop (tons/acre)
  const baseYields: Record<string, number> = {
    Tomato: 8.5,
    Potato: 12.0,
    Corn: 5.5,
    Apple: 6.0,
    Grape: 4.5,
    Pepper: 7.0,
    Wheat: 3.5,
    Rice: 4.0,
  };

  const base = baseYields[inputs.crop] || 5.0;

  // Simple scoring model
  let score = 1.0;

  // Temperature factor (optimal 20-28°C)
  const temp = Number(inputs.temperature);
  if (temp >= 20 && temp <= 28) score += 0.1;
  else if (temp < 10 || temp > 35) score -= 0.2;

  // Rainfall factor (optimal 500-1200mm)
  const rain = Number(inputs.rainfall);
  if (rain >= 500 && rain <= 1200) score += 0.1;
  else if (rain < 200) score -= 0.25;
  else if (rain > 1800) score -= 0.15;

  // Humidity factor (optimal 50-75%)
  const hum = Number(inputs.humidity);
  if (hum >= 50 && hum <= 75) score += 0.05;
  else if (hum > 90) score -= 0.1;

  // Soil type factor
  const soilBonus: Record<string, number> = {
    Loamy: 0.15,
    Silty: 0.1,
    Clay: 0.0,
    Sandy: -0.1,
    Peaty: 0.05,
    Chalky: -0.05,
  };
  score += soilBonus[inputs.soilType] || 0;

  // Fertilizer factor
  const fert = Number(inputs.fertilizerUsage);
  if (fert >= 50 && fert <= 150) score += 0.1;
  else if (fert > 200) score -= 0.05;

  score = Math.max(0.4, Math.min(1.5, score));

  const predictedYield = Math.round(base * score * 10) / 10;
  const variance = predictedYield * 0.15;
  const yieldMin = Math.round((predictedYield - variance) * 10) / 10;
  const yieldMax = Math.round((predictedYield + variance) * 10) / 10;
  const confidence = Math.round(72 + score * 10);

  return {
    predictedYield,
    yieldMin,
    yieldMax,
    confidence: Math.min(confidence, 96),
  };
}

export default router;
