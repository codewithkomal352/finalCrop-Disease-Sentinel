import { Router, type IRouter } from "express";
import { requireAuth, requireAdmin } from "../middlewares/auth";
import { User } from "../models/User";
import { DiseasePrediction } from "../models/DiseasePrediction";
import { YieldPrediction } from "../models/YieldPrediction";

const router: IRouter = Router();

router.get(
  "/admin/stats",
  requireAuth,
  requireAdmin,
  async (_req, res): Promise<void> => {
    const [totalUsers, totalDisease, totalYield, allPredictions] =
      await Promise.all([
        User.countDocuments(),
        DiseasePrediction.countDocuments(),
        YieldPrediction.countDocuments(),
        DiseasePrediction.find().lean(),
      ]);

    // Count disease occurrences
    const diseaseCounts: Record<string, number> = {};
    for (const p of allPredictions) {
      if (p.status === "Disease Detected") {
        diseaseCounts[p.disease] = (diseaseCounts[p.disease] || 0) + 1;
      }
    }
    const commonDiseases = Object.entries(diseaseCounts)
      .map(([disease, count]) => ({ disease, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.json({
      totalUsers,
      totalDiseasePredictions: totalDisease,
      totalYieldPredictions: totalYield,
      commonDiseases,
      recentUsers: recentUsers.map((u) => ({
        id: String(u._id),
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      })),
    });
  },
);

router.get(
  "/admin/users",
  requireAuth,
  requireAdmin,
  async (_req, res): Promise<void> => {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    res.json(
      users.map((u) => ({
        id: String(u._id),
        name: u.name,
        email: u.email,
        role: u.role,
        createdAt: u.createdAt,
      })),
    );
  },
);

router.get(
  "/admin/predictions",
  requireAuth,
  requireAdmin,
  async (_req, res): Promise<void> => {
    const predictions = await DiseasePrediction.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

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

export default router;
