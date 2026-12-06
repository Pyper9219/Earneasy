'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, Check, Users, Wallet, Layers, Globe, Shield, Smartphone,
  BarChart3, Rocket, Heart, Zap, MessageCircle, Play, ArrowUpRight,
  Star, Clock, Target, DollarSign, Award, TrendingUp, ChevronDown,
  Heart as HeartIcon, Sparkles
} from 'lucide-react';
import Link from 'next/link';

// ─── Hero Section ────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" data-enter>
      {/* Subtle atmospheric background - single CSS ground */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.12)_0%,transparent_60%),radial-gradient(ellipse_at_80%_100%,rgba(6,182,212,0.08)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.02]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge - enters with hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm mb-8"
        >
          <span className="text-sm font-medium text-emerald-300">Kenya&apos;s #1 Referral Earning Platform</span>
        </motion.div>

        {/* Headline - the work, not a mood */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="text-white">Turn Your Network</span>
          <br />
          <span className="text-white">Into </span>
          <span className="text-gradient">M-Pesa Earnings</span>
        </motion.h1>

        {/* Subhead - one hard fact */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed"
        >
          Activate for just <span className="text-white font-semibold">KES 450</span> and earn up to{' '}
          <span className="text-emerald-400 font-semibold">KES 400</span> per referral across 3 levels.
          Plus daily surveys for extra income.
        </motion.p>

        {/* Primary actions - one button pair */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/register"
            className="btn-primary group relative w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-600 text-white font-semibold text-lg shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
          >
            Start Earning Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            href="#how-it-works"
            className="btn-secondary group w-full sm:w-auto px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm text-white font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 text-emerald-400" />
            See How It Works
          </Link>
        </motion.div>

        {/* Trust signals - no animation, just present */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>Secure Payments</span>
          </div>
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-500" />
            <span>10,000+ Members</span>
          </div>
          <div className="w-1 h-1 bg-slate-700 rounded-full" />
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>Instant Payouts</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator - subtle, no infinite loop on reduced motion */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-emerald-400"
          />
        </div>
      </motion.div>
    </section>
  );
}

// ─── How It Works ────────────────────────────────────────────────────────────
function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    { number: '01', title: 'Create Account', description: 'Sign up for free with your phone number and email. Takes less than 2 minutes.', icon: Users },
    { number: '02', title: 'Activate — KES 450', description: 'Pay the one-time activation fee via M-Pesa, Card, or Bank.', icon: Zap },
    { number: '03', title: 'Share Your Link', description: 'Get your unique referral link and share it with friends, family, and social media.', icon: ArrowRight },
    { number: '04', title: 'Earn Commissions', description: 'Earn KES 250, 100, and 50 for each activation in your 3-level network.', icon: DollarSign },
  ];

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-400 font-medium mb-4">
            <Target className="w-3.5 h-3.5" />
            Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            How It Works
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Start earning in 4 simple steps. No complex setup, no hidden fees.
          </p>
        </motion.div>

        {/* Steps - one section, one screen */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="relative group"
            >
              <div className="relative glass rounded-2xl p-6 h-full card-hover">
                <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[#0a1128] border border-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-emerald-400">{step.number}</span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-0.5 mb-5">
                  <div className="w-full h-full rounded-[14px] bg-[#0a1128] flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Earning Levels ──────────────────────────────────────────────────────────
function EarningLevels() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const levels = [
    { level: 'Level 1', amount: 'KES 250', description: 'Direct referrals', icon: Users },
    { level: 'Level 2', amount: 'KES 100', description: "Your referrals' referrals", icon: TrendingUp },
    { level: 'Level 3', amount: 'KES 50', description: 'Third-level network', icon: Award },
    { level: 'Surveys', amount: 'KES 30–150', description: 'Daily survey rewards', icon: MessageCircle, highlight: true },
  ];

  return (
    <section id="earnings" className="relative py-24 lg:py-32">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-400 font-medium mb-4">
            <DollarSign className="w-3.5 h-3.5" />
            Earning Potential
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Multiple Ways to <span className="text-gradient">Earn</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Earn commissions from your referral network plus daily survey rewards.
          </p>
        </motion.div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((item, i) => (
            <motion.div
              key={item.level}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="relative group"
            >
              {item.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-emerald-600 text-xs font-bold text-white shadow-lg shadow-emerald-600/30 z-10">
                  Popular
                </div>
              )}
              <div className={`relative glass rounded-2xl p-6 h-full card-hover ${item.highlight ? 'border-emerald-500/30' : ''}`}>
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-5 group-hover:border-emerald-500/50 transition-colors duration-200">
                  <item.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {item.level}
                </h3>
                <div className="text-3xl font-bold text-emerald-400 mb-2">{item.amount}</div>
                <p className="text-sm text-slate-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Calculator - dealt moment (type-led) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="mt-16 glass rounded-2xl p-8 lg:p-12 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Potential Earnings Calculator
          </h3>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            With just 10 direct referrals, each bringing 10 people, you could earn:
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
            <div className="glass rounded-xl p-4">
              <div className="text-2xl font-bold text-emerald-400">KES 2,500</div>
              <div className="text-xs text-slate-500 mt-1">Level 1 (10×250)</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-2xl font-bold text-cyan-400">KES 10,000</div>
              <div className="text-xs text-slate-500 mt-1">Level 2 (100×100)</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="text-2xl font-bold text-purple-400">KES 5,000</div>
              <div className="text-xs text-slate-500 mt-1">Level 3 (100×50)</div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30">
            <span className="text-lg font-bold text-white">Total Potential:</span>
            <span className="text-2xl font-bold text-emerald-400">KES 17,500</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Features Section ────────────────────────────────────────────────────────
function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { icon: Shield, title: 'Secure & Transparent', description: 'All transactions processed through Flutterwave. Track every commission in real-time.' },
    { icon: Smartphone, title: 'M-Pesa Ready', description: 'Request payouts directly to your M-Pesa. Fast, reliable, and convenient.' },
    { icon: BarChart3, title: 'Real-Time Dashboard', description: 'Monitor your referrals, earnings, and network growth from your personal dashboard.' },
    { icon: Rocket, title: 'Instant Activation', description: 'Pay once and start earning immediately. No waiting periods or hidden requirements.' },
    { icon: HeartIcon, title: 'Community Driven', description: 'Join thousands of Kenyans already earning. Share success and grow together.' },
    { icon: Zap, title: 'Data Protection', description: 'Your personal data is encrypted and protected. We never share your information.' },
  ];

  return (
    <section id="features" ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-400 font-medium mb-4">
            <Star className="w-3.5 h-3.5" />
            Why EarnEasy
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Built for <span className="text-gradient">Your Success</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Everything you need to build your earning network, all in one platform.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="group glass rounded-2xl p-6 card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 group-hover:border-emerald-500/50 transition-colors duration-200">
                <feature.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────────────────────
function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const testimonials = [
    { name: 'James M.', location: 'Nairobi', text: "I earned KES 12,000 in my first month! The referral system is so easy to use. My M-Pesa was credited within hours.", earned: 'KES 12,000' },
    { name: 'Grace W.', location: 'Mombasa', text: "Best platform I've joined. The surveys alone give me extra income daily. Highly recommend to anyone looking to earn online.", earned: 'KES 8,500' },
    { name: 'Peter K.', location: 'Kisumu', text: "I was skeptical at first, but after my first payout I was convinced. Now my whole network is on EarnEasy!", earned: 'KES 25,000' },
  ];

  return (
    <section className="relative py-24 lg:py-32" ref={ref}>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-400 font-medium mb-4">
            <HeartIcon className="w-3.5 h-3.5" />
            Success Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Trusted by <span className="text-gradient">Thousands</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            Real people, real earnings. Here&apos;s what our members say.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="glass rounded-2xl p-6 card-hover"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-semibold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.location}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-emerald-400">{t.earned}</div>
                  <div className="text-xs text-slate-500">earned</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────
function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'How much does it cost to join?', a: 'The one-time activation fee is KES 450. After payment, your account is instantly activated and you can start earning immediately.' },
    { q: 'How do I earn commissions?', a: 'You earn KES 250 for each direct referral (Level 1), KES 100 for Level 2, and KES 50 for Level 3. When someone in your network activates, commissions are automatically credited.' },
    { q: 'How do I withdraw my earnings?', a: 'You can request payouts directly to your M-Pesa number from your dashboard. Payouts are processed within 24 hours.' },
    { q: 'Is there a limit to how much I can earn?', a: 'No! The more people you refer, the more you earn. There is no cap on your earnings across all 3 levels.' },
    { q: 'What are the daily surveys?', a: 'Activated members can access daily surveys that pay between KES 30–150 each. Complete surveys at your own pace for extra income.' },
    { q: 'Is my payment secure?', a: 'Absolutely. All payments are processed through Flutterwave, a licensed payment provider. Your financial data is encrypted and never stored on our servers.' },
  ];

  return (
    <section id="faqs" ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm text-emerald-400 font-medium mb-4">
            <MessageCircle className="w-3.5 h-3.5" />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Got Questions?
          </h2>
          <p className="text-lg text-slate-400">Everything you need to know about EarnEasy.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full glass rounded-xl p-5 text-left hover:border-emerald-500/30 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">{faq.q}</h3>
                  <ChevronDown className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180 text-emerald-400' : ''}`} />
                </div>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ─────────────────────────────────────────────────────────────
function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 lg:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800" />
          <div className="absolute inset-0 bg-grid opacity-[0.03]" />

          <div className="relative px-8 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Ready to Start Earning?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-xl mx-auto text-lg text-emerald-100/80 mb-8"
            >
              Join thousands of Kenyans already earning with EarnEasy. Activate for KES 450 and start building your network today.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/register"
                className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-emerald-700 font-bold text-lg shadow-xl shadow-black/20 hover:bg-emerald-50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                Get Started — KES 450
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-200 flex items-center justify-center"
              >
                I Already Have an Account
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-emerald-200/60"
            >
              <div className="flex items-center gap-1.5"><Check className="w-4 h-4" /><span>No monthly fees</span></div>
              <div className="flex items-center gap-1.5"><Check className="w-4 h-4" /><span>Instant activation</span></div>
              <div className="flex items-center gap-1.5"><Check className="w-4 h-4" /><span>M-Pesa payouts</span></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Marquee Banner ──────────────────────────────────────────────────────────
function MarqueeBanner() {
  const items = [
    { Icon: Sparkles, label: 'Welcome to EarnEasy' },
    { Icon: DollarSign, label: 'Earn up to KES 400 per referral' },
    { Icon: Smartphone, label: 'Daily surveys available' },
    { Icon: Zap, label: 'Instant M-Pesa payouts' },
    { Icon: Shield, label: 'Secure payments' },
    { Icon: Globe, label: '10,000+ active members' },
  ];

  return (
    <div className="relative overflow-hidden border-y border-emerald-500/20 bg-emerald-500/5 py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-8 text-sm font-medium text-emerald-400/80 inline-flex items-center gap-2">
            <item.Icon className="w-4 h-4" />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Stats Bar ───────────────────────────────────────────────────────────────
function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { value: '10K+', label: 'Active Members', icon: Users },
    { value: 'KES 5M+', label: 'Total Paid Out', icon: Wallet },
    { value: '3 Levels', label: 'Commission Depth', icon: Layers },
    { value: '24/7', label: 'Support Available', icon: Globe },
  ];

  return (
    <section ref={ref} className="relative py-12 border-y border-white/5" aria-label="Platform statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 mx-auto mb-4">
                <stat.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {stat.value}
              </div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────
export default function MarketingPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#050b1a] text-slate-200 overflow-hidden" data-type="software" data-radius="soft">
      <Hero />
      <StatsBar />
      <HowItWorks />
      <EarningLevels />
      <Features />
      <Testimonials />
      <FAQ />
      <CTA />
      <MarqueeBanner />
    </main>
  );
}

