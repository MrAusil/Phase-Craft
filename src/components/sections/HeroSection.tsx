"use client";

// ============================================================
// HERO SECTION — Full-viewport, dark gradient mesh
// Floating orbs, product showcase card, animated CTA
// ============================================================

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroStats } from "@/data";

// Featured products for the right-hand showcase card
const featuredProducts = [
  { emoji: "🍜", label: "MAGGI"    },
  { emoji: "🍫", label: "KitKat"  },
  { emoji: "🥤", label: "MILO"    },
  { emoji: "☕", label: "NESCAFÉ" },
];

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-charcoal"
      aria-label="Hero banner — Good Food, Good Life"
    >
      {/* ── GRADIENT MESH BACKGROUND ──────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 50%, rgba(212,43,43,0.22) 0%, transparent 60%),
            radial-gradient(ellipse 60% 80% at 15% 80%, rgba(46,107,78,0.18) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 90% 10%, rgba(197,146,42,0.15) 0%, transparent 50%),
            linear-gradient(160deg, #1A1A1A 0%, #2D2020 40%, #1A2820 100%)
          `,
        }}
      />

      {/* ── FLOATING ORBS ─────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute w-[500px] h-[500px] -top-24 -right-24 rounded-full bg-brand-red opacity-[0.07] animate-float" />
        <div className="absolute w-[300px] h-[300px] -bottom-20 left-[10%] rounded-full bg-brand-green opacity-[0.08] animate-float-2" />
        <div className="absolute w-[200px] h-[200px] top-[20%] left-[40%] rounded-full bg-brand-gold opacity-[0.06] animate-float-3" />
      </div>

      {/* ── CONTENT GRID ──────────────────────────────────── */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT: Text */}
          <div>
            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="inline-flex items-center gap-2.5 mb-7 px-4 py-2 rounded-full
                         bg-white/10 border border-white/15 backdrop-blur-sm
                         text-white/80 text-xs font-semibold tracking-[0.08em] uppercase"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"
                aria-hidden="true"
              />
              Trusted by Indian Families since 1912
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="font-display text-white font-bold leading-[1.1] tracking-[-1px] mb-6"
              style={{ fontSize: "clamp(36px, 5.5vw, 68px)" }}
            >
              Good Food,{" "}
              <span className="italic" style={{ color: "#F5C2A8" }}>
                Good Life
              </span>
              {" "}for Every<br />Indian Family
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-white/60 text-[17px] leading-relaxed max-w-[460px] mb-10"
            >
              Over a century of nutrition science, local flavours, and family trust —
              now reimagined for the India of tomorrow with AI-powered wellness tools.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/brands"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full
                           bg-brand-red text-white font-semibold text-[15px]
                           transition-all duration-200 hover:bg-brand-red-muted hover:-translate-y-0.5
                           shadow-[0_8px_24px_rgba(212,43,43,0.4)] group"
                aria-label="Explore our brands"
              >
                Explore Our Brands
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/ai-assistant"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full
                           bg-white/10 border border-white/20 backdrop-blur-sm
                           text-white/85 font-medium text-[15px]
                           transition-all duration-200 hover:bg-white/[0.15] hover:border-white/30 hover:-translate-y-0.5"
                aria-label="Try AI nutrition assistant"
              >
                <Sparkles size={16} />
                AI Nutrition
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: Product Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="hidden lg:block"
            aria-label="Product showcase"
          >
            <div
              className="rounded-3xl border border-white/10 p-8 backdrop-blur-2xl"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              {/* Card header */}
              <div className="flex items-center justify-between mb-7">
                <div>
                  <div className="font-display text-xl font-semibold text-white mb-1">
                    Our Bestsellers
                  </div>
                  <div className="text-[13px] text-white/45">
                    Loved across 3,000+ cities
                  </div>
                </div>
                <span className="text-[11px] font-bold tracking-[0.08em] uppercase px-3 py-1
                                  rounded-full bg-brand-red/20 border border-brand-red/30 text-brand-red">
                  Trending ↑
                </span>
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-2 gap-3 mb-7" role="list">
                {featuredProducts.map((p) => (
                  <motion.div
                    key={p.label}
                    role="listitem"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
                    className="aspect-square rounded-2xl flex flex-col items-center justify-center
                               bg-white/[0.04] border border-white/[0.06] cursor-pointer
                               transition-colors hover:bg-white/[0.08] gap-2"
                    aria-label={p.label}
                  >
                    <span className="text-4xl">{p.emoji}</span>
                    <span className="text-[10px] font-semibold text-white/40 tracking-[0.06em] uppercase">
                      {p.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3" role="list" aria-label="Key statistics">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    role="listitem"
                    className="text-center bg-white/[0.03] border border-white/[0.05] rounded-xl py-4 px-2"
                  >
                    <div className="font-display text-[22px] font-bold text-white leading-none mb-1">
                      <span style={{ color: "#D42B2B" }}>{stat.value}</span>
                      {stat.suffix}
                    </div>
                    <div className="text-[11px] text-white/40">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── SCROLL HINT ───────────────────────────────────── */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10
                   flex flex-col items-center gap-2 text-white/35 text-[10px]
                   font-semibold tracking-[0.10em] uppercase"
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-scroll-down" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
