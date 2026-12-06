import mongoose, { Schema, model, models } from "mongoose";

export interface IVideo {
  _id: string;
  platform: "youtube" | "tiktok";
  videoId: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  embedUrl: string;
  isActive: boolean;
  dateAdded: Date;
  expiresAt: Date;
  rewardKES: number;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<IVideo>({
  platform: { type: String, enum: ["youtube", "tiktok"], required: true },
  videoId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String, required: true },
  duration: { type: String, required: true },
  thumbnailUrl: { type: String, required: true },
  embedUrl: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  dateAdded: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  rewardKES: { type: Number, default: 50 },
}, { timestamps: true });

// Index for efficient daily queries
VideoSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const Video = models.Video || model<IVideo>("Video", VideoSchema);
