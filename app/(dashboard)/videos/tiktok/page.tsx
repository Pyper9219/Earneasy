"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, CheckCircle2, ArrowLeft, Sparkles, ExternalLink, Heart } from "lucide-react";
import Link from "next/link";
import { TikTokIcon, MusicNoteIcon } from "@/components/ui/icons";

interface Video {
  _id: string;
  id: string;
  platform: string;
  videoId: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  embedUrl: string;
  isWatched: boolean;
  rewardKES: number;
}

export default function TikTokPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [videoBalance, setVideoBalance] = useState(0);
  const [showReward, setShowReward] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch today's videos from server
  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch("/api/videos", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        // Filter for tiktok videos only
        const tiktokVideos = (data.videos || []).filter((v: Video) => v.platform === "tiktok");
        setVideos(tiktokVideos);
      }
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Load balance from localStorage
  useEffect(() => {
    const balance = localStorage.getItem("earneasy_video_balance");
    if (balance) setVideoBalance(parseInt(balance) || 0);
  }, []);

  const markAsWatched = useCallback(async (videoId: string) => {
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId, platform: "tiktok" }),
      });

      if (res.ok) {
        const data = await res.json();
        setVideos((prev) =>
          prev.map((v) =>
            v.videoId === videoId ? { ...v, isWatched: true } : v
          )
        );
        const newBalance = videoBalance + (data.rewardKES || 50);
        setVideoBalance(newBalance);
        localStorage.setItem("earneasy_video_balance", newBalance.toString());
        setShowReward(true);
        setTimeout(() => setShowReward(false), 3000);
        setActiveVideo(null);
      }
    } catch (err) {
      console.error("Failed to mark video as watched:", err);
    }
  }, [videoBalance]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050b1a]">
        <div className="text-slate-400 text-sm">Loading videos…</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/videos" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 mb-4 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Videos
        </Link>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
            <TikTokIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              TikTok Videos
            </h1>
            <p className="text-sm text-slate-400">Watch and earn KES 50 per video</p>
          </div>
        </div>
      </div>

      {/* Balance Banner */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-700 to-pink-800" />
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="relative p-6 flex items-center justify-between">
          <div>
            <div className="text-sm text-pink-200 mb-1">TikTok Bonus Balance</div>
            <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              KES {videoBalance.toLocaleString()}
            </div>
            <div className="text-xs text-pink-200 mt-1">
              {videos.filter((v) => v.isWatched).length} of {videos.length} videos watched today
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-pink-200">Per Video</div>
            <div className="text-2xl font-bold text-white">KES 50</div>
          </div>
        </div>
      </div>

      {/* Reward Toast */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 right-6 z-50 rounded-xl p-4 border border-pink-500/30 shadow-2xl shadow-pink-500/20 bg-[#0a1128]/95 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">+KES 50 Earned!</div>
                <div className="text-xs text-slate-400">Added to your video balance</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {videos.map((video, i) => {
          const isWatched = video.isWatched;
          const isPlaying = activeVideo === video.id;

          return (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-sm border border-white/[0.08] hover:border-pink-500/30 transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              {/* Thumbnail - vertical format */}
              <div className="relative aspect-[9/14] bg-gradient-to-br from-pink-900/50 to-purple-900/50 overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-pink-500/30 text-pink-200 border border-pink-500/40 backdrop-blur-sm">
                    TikTok
                  </span>
                  {isWatched && (
                    <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="text-xs text-pink-300 mb-1">{video.category}</div>
                  <div className="text-sm font-semibold text-white line-clamp-2 mb-2">{video.title}</div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Heart className="w-3.5 h-3.5 text-pink-400" />
                    <span>{video.duration}</span>
                  </div>
                </div>
                {!isWatched && !isPlaying && (
                  <button
                    onClick={() => setActiveVideo(video.id)}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-full bg-pink-600 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </div>
                  </button>
                )}
              </div>

              {/* Action */}
              <div className="p-3">
                {isWatched ? (
                  <div className="flex items-center gap-2 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Watched — KES 50
                  </div>
                ) : isPlaying ? (
                  <div className="space-y-2">
                    <a
                      href={video.embedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-xs shadow-lg flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Watch on TikTok
                    </a>
                    <button
                      onClick={() => markAsWatched(video.videoId)}
                      className="w-full py-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-medium text-xs hover:bg-emerald-500/30 transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      I Watched (+KES 50)
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveVideo(video.id)}
                    className="w-full py-2 rounded-lg border border-white/10 bg-white/5 text-white font-medium text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Watch Video
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
