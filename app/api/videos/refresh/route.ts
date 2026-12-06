import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Video } from "@/lib/db/models/Video";
import { requireAdmin } from "@/lib/auth/middleware";
import { toErrorResponse } from "@/lib/utils/errors";

export const dynamic = "force-dynamic";

/**
 * Refresh videos for the next day.
 * Expires old videos and adds new ones.
 * Can be called by admin or via cron.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await requireAdmin(req);
    await connectDB();

    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    // Expire all current videos
    await Video.updateMany(
      { expiresAt: { $lte: now } },
      { $set: { isActive: false } }
    );

    // New videos to add for tomorrow
    const newVideos = [
      {
        platform: "youtube" as const,
        videoId: "dQw4w9WgXcQ",
        title: "How to Build Wealth Online",
        description: "Learn the fundamentals of building wealth online through smart investing and side hustles.",
        category: "Finance",
        duration: "10:24",
        thumbnailUrl: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        rewardKES: 50,
      },
      {
        platform: "youtube" as const,
        videoId: "jNQ3-YZSMPA",
        title: "M-Pesa Business Tips",
        description: "Practical tips for growing your M-Pesa business and mobile money earnings.",
        category: "Business",
        duration: "8:15",
        thumbnailUrl: "https://img.youtube.com/vi/jNQ3-YZSMPA/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/jNQ3-YZSMPA",
        rewardKES: 50,
      },
      {
        platform: "youtube" as const,
        videoId: "aqz-KE-bpKQ",
        title: "Passive Income Strategies",
        description: "Discover proven passive income strategies that work in Kenya.",
        category: "Finance",
        duration: "12:30",
        thumbnailUrl: "https://img.youtube.com/vi/aqz-KE-bpKQ/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
        rewardKES: 50,
      },
      {
        platform: "youtube" as const,
        videoId: "9bZkp7q19f0",
        title: "Digital Marketing 101",
        description: "Complete beginner's guide to digital marketing for Kenyan entrepreneurs.",
        category: "Marketing",
        duration: "15:45",
        thumbnailUrl: "https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
        rewardKES: 50,
      },
      {
        platform: "youtube" as const,
        videoId: "3JZ_D3ELwOQ",
        title: "Side Hustles in Kenya",
        description: "Best side hustles you can start in Kenya with minimal capital.",
        category: "Business",
        duration: "9:50",
        thumbnailUrl: "https://img.youtube.com/vi/3JZ_D3ELwOQ/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/3JZ_D3ELwOQ",
        rewardKES: 50,
      },
      {
        platform: "youtube" as const,
        videoId: "LXb3EKWsInQ",
        title: "Investing for Beginners",
        description: "Start your investing journey with this beginner-friendly guide.",
        category: "Finance",
        duration: "11:20",
        thumbnailUrl: "https://img.youtube.com/vi/LXb3EKWsInQ/maxresdefault.jpg",
        embedUrl: "https://www.youtube.com/embed/LXb3EKWsInQ",
        rewardKES: 50,
      },
    ];

    // Insert new videos (upsert to avoid duplicates)
    for (const video of newVideos) {
      await Video.findOneAndUpdate(
        { videoId: video.videoId, platform: video.platform },
        {
          $set: {
            ...video,
            dateAdded: now,
            expiresAt: tomorrow,
            isActive: true,
          },
          $setOnInsert: { createdAt: now },
        },
        { upsert: true, new: true }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Refreshed ${newVideos.length} videos for tomorrow`,
      expiresAt: tomorrow,
    });
  } catch (err) {
    return toErrorResponse(err);
  }
}
