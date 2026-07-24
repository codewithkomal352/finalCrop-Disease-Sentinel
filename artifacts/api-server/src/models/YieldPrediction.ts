import mongoose, { Schema, Document } from "mongoose";

export interface IYieldPrediction extends Document {
  userId: mongoose.Types.ObjectId;
  crop: string;
  landArea: number;
  soilType: string;
  temperature: number;
  rainfall: number;
  humidity: number;
  fertilizerUsage: number;
  predictedYield: number;
  yieldMin: number;
  yieldMax: number;
  confidence: number;
  createdAt: Date;
}

const YieldPredictionSchema = new Schema<IYieldPrediction>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  crop: { type: String, required: true },
  landArea: { type: Number, required: true },
  soilType: { type: String, required: true },
  temperature: { type: Number, required: true },
  rainfall: { type: Number, required: true },
  humidity: { type: Number, required: true },
  fertilizerUsage: { type: Number, required: true },
  predictedYield: { type: Number, required: true },
  yieldMin: { type: Number, required: true },
  yieldMax: { type: Number, required: true },
  confidence: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const YieldPrediction = mongoose.model<IYieldPrediction>(
  "YieldPrediction",
  YieldPredictionSchema,
);
