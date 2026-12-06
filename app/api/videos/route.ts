import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Video } from "@/lib/db/models/Video";
import { UserVideo } from "@/lib/db/models/UserVideo";
import { requireAuth } from "@/lib/auth/middleware";
import { toErrorResponse } from "@/lib/utils/errors";

export const dynamic = "force-dynamic";

/**
 * Get today's active videos for the authenticated user.
 * Returns videos that haven't expired yet, plus which ones the user has already watched.
 */
export async function GET(req: NextRequest) {
  try {
    const session = await requireAuth(req);
    await connectDB();

    const now = new Date();

    // Get active, non-expired videos
    const videos = await Video.find({
      isActive: true,
      expiresAt: { $gt: now },
    })
      .sort({ platform: 1, dateAdded: -1 })
      .lean();

    // Get videos already watched by this user today
    const watched = await UserVideo.find({
      userId: session.userId,
      watchedAt: { $gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) },
    }).lean();

    const watchedVideoIds = new Set(watched.map((w) => `${w.platform}:${w.videoId}`));

    return NextResponse.json({
      videos: videos.map((v) => ({
        ...v,
        id: `${v.platform}:${v.videoId}`,
        isWatched: watchedVideoIds.has(`${v.platform}:${v.videoId}`),
      })),
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}

/**
 * Mark a video as watched and credit KES 50 to the user's wallet.
 * Prevents double-counting for the same video.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await requireAuth(req);
    await connectDB();

    const body = await req.json();
    const { videoId, platform, rewardKES = 50 } = body;

    if (!videoId || !platform) {
      return NextResponse.json(
        { error: "videoId and platform are required" },
        { status: 422 }
      );
    }

    // Check if video exists and is active
    const video = await Video.findOne({
      videoId,
      platform,
      isActive: true,
      expiresAt: { $gt: new Date() },
    });

    if (!video) {
      return NextResponse.json(
        { error: "Video not found or expired" },
        { status: 404 }
      );
    }

    // Check if already watched today
    const todayStart = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate()
    );

    const existing = await UserVideo.findOne({
      userId: session.userId,
      videoId,
      platform,
      watchedAt: { $gte: todayStart },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Video already watched today" },
        { status: 409 }
      );
    }

    // Record the watch
    await UserVideo.create({
      userId: session.userId,
      videoId,
      platform,
      rewardKES,
    });

    // Credit the wallet
    const { Wallet } = await import("@/lib/db/models/Wallet");
    await Wallet.updateOne(
      { userId: session.userId },
      {
        $inc: { balance: rewardKES, totalEarned: rewardKES },
        $setOnInsert: { userId: session.userId },
      },
      { upsert: true, setDefaultsOnInsert: true }
    );

    // Also update the legacy user field
    const { User } = await import("@/lib/db/models/User");
    await User.updateOne(
      { _id: session.userId },
      { $inc: { walletBalance: rewardKES } }
    );

    return NextResponse.json({
      success: true,
      rewardKES,
      message: `Credited KES ${rewardKES} for watching video`,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
