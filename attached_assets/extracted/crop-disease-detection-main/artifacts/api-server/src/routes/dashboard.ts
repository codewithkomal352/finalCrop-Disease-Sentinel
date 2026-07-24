import { Router, type IRouter } from "express";
import { requireAuth } from "../middlewares/auth";
import { DiseasePrediction } from "../models/DiseasePrediction";
import { YieldPrediction } from "../models/YieldPrediction";

const router: IRouter = Router();

router.get(
  "/dashboard/stats",
  requireAuth,
  async (req, res): Promise<void> => {
    const [diseasePredictions, yieldCount] = await Promise.all([
      DiseasePrediction.find({ userId: req.userId })
        .sort({ createdAt: -1 })
        .lean(),
      YieldPrediction.countDocuments({ userId: req.userId }),
    ]);

    const totalPredictions = diseasePredictions.length;
    const diseasesDetected = diseasePredictions.filter(
      (p) => p.status === "Disease Detected",
    ).length;
    const healthyCrops = diseasePredictions.filter(
      (p) => p.status === "Healthy",
    ).length;
    const avgConfidence =
      totalPredictions > 0
        ? Math.round(
            (diseasePredictions.reduce((sum, p) => sum + p.confidence, 0) /
              totalPredictions) *
              10,
          ) / 10
        : 0;

    const recentPredictions = diseasePredictions.slice(0, 5).map((p) => ({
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
    }));

    res.json({
      totalPredictions,
      diseasesDetected,
      healthyCrops,
      avgConfidence,
      yieldPredictions: yieldCount,
      recentPredictions,
    });
  },
);

export default router;
