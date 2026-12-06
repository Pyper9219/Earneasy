import mongoose, { Schema, model, models } from "mongoose";

export interface IUserVideo {
  _id: string;
  userId: mongoose.Types.ObjectId;
  videoId: string;
  platform: "youtube" | "tiktok";
  watchedAt: Date;
  rewardKES: number;
  createdAt: Date;
}

const UserVideoSchema = new Schema<IUserVideo>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  videoId: { type: String, required: true },
  platform: { type: String, enum: ["youtube", "tiktok"], required: true },
  watchedAt: { type: Date, default: Date.now },
  rewardKES: { type: Number, default: 50 },
}, { timestamps: true });

// Prevent duplicate watches for the same video by same user
UserVideoSchema.index({ userId: 1, videoId: 1 }, { unique: true });

export const UserVideo = models.UserVideo || model<IUserVideo>("UserVideo", UserVideoSchema);
