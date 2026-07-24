import mongoose, { Schema, Document } from "mongoose";

export interface IDiseasePrediction extends Document {
  userId: mongoose.Types.ObjectId;
  crop: string;
  imageUrl: string | null;
  disease: string;
  confidence: number;
  status: "Disease Detected" | "Healthy";
  symptoms: string;
  causes: string;
  remedies: string;
  prevention: string;
  createdAt: Date;
}

const DiseasePredictionSchema = new Schema<IDiseasePrediction>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  crop: { type: String, required: true },
  imageUrl: { type: String, default: null },
  disease: { type: String, required: true },
  confidence: { type: Number, required: true },
  status: {
    type: String,
    enum: ["Disease Detected", "Healthy"],
    required: true,
  },
  symptoms: { type: String, required: true },
  causes: { type: String, required: true },
  remedies: { type: String, required: true },
  prevention: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const DiseasePrediction = mongoose.model<IDiseasePrediction>(
  "DiseasePrediction",
  DiseasePredictionSchema,
);
