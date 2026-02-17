// ============================================================
// AI NUTRITION ASSISTANT PAGE — /ai-assistant
// Full-page conversational UI with multi-step flow
// ============================================================

import type { Metadata } from "next";
import { AIChatWidget } from "@/components/sections/AISection";
import { Sparkles, Shield, Zap, Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Nutrition Assistant",
  description:
    "NutriBot by Nestlé — your personalised AI nutrition guide. Get science-backed product recommendations tailored to your age, diet, and health goals.",
};

const features = [
  {
    icon: <Sparkles size={18} className="text-emerald-400" />,
    title: "AI-Powered Insights",
    desc: "Multi-step conversational flow that understands your unique nutritional profile",
  },
  {
    icon: <Shield size={18} className="text-emerald-400" />,
    title: "Science-Backed",
    desc: "Recommendations grounded in ICMR guidelines and Nestlé nutrition research",
  },
  {
    icon: <Zap size={18} className="text-emerald-400" />,
    title: "Instant Results",
    desc: "Get personalised product suggestions in under 60 seconds",
  },
  {
    icon: <Leaf size={18} className="text-emerald-400" />,
    title: "Diet-Aware",
    desc: "Respects vegetarian, vegan, and diabetic-friendly preferences",
  },
];

export default function AIAssistantPage() {
  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #0F1F17 0%, #1A1A1A 50%, #1A0F0F 100%)" }}
    >
      {/* ── DECORATIVE BACKGROUND ─────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 80% 20%, rgba(46,107,78,0.2) 0%, transparent 60%),
            radial-gradient(ellipse 50% 60% at 5% 80%, rgba(212,43,43,0.1) 0%, transparent 50%),
            radial-gradient(ellipse 40% 40% at 50% 50%, rgba(197,146,42,0.06) 0%, transparent 60%)
          `
        }}
      />

      {/* ── PAGE CONTENT ─────────────────────────────── */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-28 pb-16">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full
                          bg-white/10 border border-white/15 backdrop-blur-sm
                          text-white/75 text-xs font-semibold tracking-[0.08em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Concept Demo · Frontend Only
          </div>

          <h1
            className="font-display font-bold text-white leading-tight tracking-tight mb-4"
            style={{ fontSize: "clamp(36px,5vw,64px)", letterSpacing: "-1px" }}
          >
            NutriBot by{" "}
            <span className="italic" style={{ color: "#86EFAC" }}>Nestlé</span>
          </h1>
          <p className="text-white/55 text-[17px] max-w-xl mx-auto leading-relaxed">
            Your personalised AI nutrition guide. Tell me about yourself and I&apos;ll
            recommend the perfect Nestlé products for your health goals.
          </p>
        </div>

        {/* Main layout: features + full chat */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">

          {/* Left: Feature pills (desktop) */}
          <aside className="hidden lg:flex flex-col gap-4" aria-label="Feature highlights">
            <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-white/30 mb-1">
              Why NutriBot?
            </div>
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 flex gap-3 items-start"
              >
                <div className="mt-0.5 flex-shrink-0">{f.icon}</div>
                <div>
                  <div className="text-[13px] font-semibold text-white mb-1">{f.title}</div>
                  <div className="text-[12px] text-white/45 leading-relaxed">{f.desc}</div>
                </div>
              </div>
            ))}

            {/* Disclaimer */}
            <div className="mt-4 bg-white/[0.02] border border-white/[0.05] rounded-xl p-4">
              <div className="text-[11px] font-bold uppercase tracking-wide text-white/25 mb-2">
                ⚠️ Disclaimer
              </div>
              <p className="text-[11px] text-white/30 leading-relaxed">
                NutriBot is a frontend concept demo. Recommendations are simulated and
                not a substitute for professional medical or nutritional advice.
              </p>
            </div>
          </aside>

          {/* Right: Full chat widget */}
          <div>
            <AIChatWidget />
          </div>
        </div>

        {/* Mobile features (below chat) */}
        <div className="lg:hidden mt-8 grid sm:grid-cols-2 gap-4" aria-label="Feature highlights">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 flex gap-3"
            >
              <div className="flex-shrink-0">{f.icon}</div>
              <div>
                <div className="text-[13px] font-semibold text-white mb-1">{f.title}</div>
                <div className="text-[12px] text-white/45">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
