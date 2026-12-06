"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Wallet, Users, Video, ArrowUpRight, MessageCircle,
  Gift, Clock, PlayCircle, ArrowRight, Shield, Smartphone
} from "lucide-react";

export default function DashboardPage() {
  const reduceMotion = useReducedMotion();
  const [videoBalance, setVideoBalance] = useState(0);
  const [videosWatched, setVideosWatched] = useState(0);
  const [account, setAccount] = useState<{
    referralEarnings: number;
    referralCount: number;
    chatEarnings: number;
  } | null>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });

  useEffect(() => {
    fetch("/api/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.user) return;
        setAccount({
          referralEarnings: data.user.referralEarnings ?? 0,
          referralCount: data.user.referralCount ?? 0,
          chatEarnings: data.user.chatEarnings ?? 0,
        });
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("earneasy_video_balance");
    const watched = localStorage.getItem("earneasy_videos_watched");
    if (stored) setVideoBalance(parseInt(stored) || 0);
    if (watched) setVideosWatched(parseInt(watched) || 0);
  }, []);

  const referralBalance = account?.referralEarnings ?? 0;
  const referralCount = account?.referralCount ?? 0;
  const chatEarnings = account?.chatEarnings ?? 0;
  const totalEarnings = videoBalance + referralBalance + chatEarnings;

  const stats = [
    {
      label: "Video Bonus",
      value: `KES ${videoBalance.toLocaleString()}`,
      sub: `${videosWatched} videos × KES 50`,
      icon: Video,
      href: "/videos/earnings",
    },
    {
      label: "Referral Balance",
      value: `KES ${referralBalance.toLocaleString()}`,
      sub: `${referralCount} referral${referralCount === 1 ? "" : "s"}`,
      icon: Users,
      href: "/referrals",
    },
    {
      label: "Chat Earnings",
      value: `KES ${chatEarnings.toLocaleString()}`,
      sub: "From conversations",
      icon: MessageCircle,
      href: "/chat",
    },
    {
      label: "Total Earnings",
      value: `KES ${totalEarnings.toLocaleString()}`,
      sub: "Video + referrals + chat",
      icon: Wallet,
      href: "/earnings",
    },
  ];

  const recentActivity = [
    { type: "video", title: "Watched YouTube Video #1", amount: "+KES 50", time: "2 min ago", icon: PlayCircle, color: "text-red-400" },
    { type: "referral", title: "New referral: John K.", amount: "+KES 250", time: "1 hour ago", icon: Users, color: "text-emerald-400" },
    { type: "video", title: "Watched TikTok Video #3", amount: "+KES 50", time: "3 hours ago", icon: PlayCircle, color: "text-pink-400" },
  ];

  const quickActions = [
    { title: "YouTube Videos", sub: "Earn KES 50 per video", icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ), href: "/videos/youtube", color: "bg-red-500/20 border-red-500/30 text-red-400" },
    { title: "TikTok Videos", sub: "Earn KES 50 per video", icon: (
      <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z"/>
      </svg>
    ), href: "/videos/tiktok", color: "bg-pink-500/20 border-pink-500/30 text-pink-400" },
    { title: "Invite Friends", sub: "Earn KES 250 per referral", icon: <Gift className="w-6 h-6 text-white" />, href: "/referrals/invite", color: "bg-emerald-500/20 border-emerald-500/30 text-emerald-400" },
    { title: "Request Payout", sub: "Withdraw to M-Pesa", icon: <Wallet className="w-6 h-6 text-white" />, href: "/payouts", color: "bg-amber-500/20 border-amber-500/30 text-amber-400" },
  ];

  return (
    <div className="space-y-8" data-enter>
      {/* Header - clean, no decorative animation */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Welcome back
          </h1>
          <p className="text-slate-400 mt-1">Here&apos;s your earning overview for today</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/videos"
            className="btn-primary px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
          >
            <PlayCircle className="w-4 h-4" />
            Watch & Earn
          </Link>
          <Link
            href="/referrals/invite"
            className="btn-secondary px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
          >
            <Gift className="w-4 h-4" />
            Invite
          </Link>
        </div>
      </div>

      {/* Balance Cards - one section per screen at 1440 */}
      <section ref={statsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Earnings overview">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : i * 0.06, ease: [0.23, 1, 0.32, 1] }}
          >
            <Link href={stat.href} className="block">
              <div className="stat-card glass rounded-xl p-5 card-hover group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:border-emerald-500/50 transition-colors duration-200">
                    <stat.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>
                <div className="text-xs text-slate-500 uppercase tracking-wider font-medium mb-1">
                  {stat.label}
                </div>
                <div className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400">{stat.sub}</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Two-Column Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <section className="lg:col-span-2 glass rounded-2xl p-6" aria-label="Quick actions">
          <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Quick Actions
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {quickActions.map((action, i) => (
              <motion.div
                key={action.title}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.1 + i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              >
                <Link href={action.href} className={`group action-card glass rounded-xl p-4 card-hover flex items-center gap-4 border ${action.color}`}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                    {action.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white group-hover:text-emerald-400 transition-colors duration-200">{action.title}</div>
                    <div className="text-xs text-slate-400">{action.sub}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="glass rounded-2xl p-6" aria-label="Recent activity">
          <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((activity, i) => (
              <motion.div
                key={i}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : 0.1 + i * 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors duration-200"
              >
                <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${activity.color}`}>
                  <activity.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{activity.title}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </div>
                </div>
                <div className="text-sm font-bold text-emerald-400">{activity.amount}</div>
              </motion.div>
            ))}
          </div>
          <Link href="/earnings" className="mt-4 flex items-center justify-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 font-medium">
            View all activity <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </section>
      </div>

      {/* Video Bonus Highlight - dealt moment */}
      <section className="relative rounded-2xl overflow-hidden" aria-label="Video earning opportunity">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-700" />
        <div className="absolute inset-0 bg-grid opacity-[0.03]" />
        <div className="relative p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <Video className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Watch Videos, Earn KES 50 Each
              </h3>
              <p className="text-white/70 text-sm mt-1">
                Complete daily video tasks on YouTube & TikTok to grow your bonus balance
              </p>
            </div>
          </div>
          <Link
            href="/videos"
            className="btn-primary px-6 py-3 rounded-xl font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
          >
            Start Watching
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

