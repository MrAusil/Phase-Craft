// ============================================================
// SUSTAINABILITY PAGE — /sustainability
// Full storytelling: stats, timeline, commitments, goals
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader, Reveal, AnimatedCounter } from "@/components/shared";
import { sustainStats, milestones } from "@/data";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Nestlé India's commitment to a sustainable future — net zero emissions, responsible sourcing, water stewardship, and community impact.",
};

const commitments = [
  {
    area: "Climate",
    icon: "🌡️",
    headline: "Net Zero by 2050",
    current: "45% GHG emissions reduction vs. 2018 baseline",
    target: "Science Based Targets initiative (SBTi) aligned",
    progress: 45,
  },
  {
    area: "Water",
    icon: "💧",
    headline: "Water Positive by 2030",
    current: "42% water use reduction at all India plants",
    target: "Replenish more water than we consume",
    progress: 60,
  },
  {
    area: "Packaging",
    icon: "📦",
    headline: "100% Sustainable Packaging",
    current: "90% recyclable or reusable packaging achieved",
    target: "Eliminate all non-recyclable plastics by 2025",
    progress: 90,
  },
  {
    area: "Sourcing",
    icon: "🌾",
    headline: "Responsible Sourcing",
    current: "98% traceable palm oil supply chain",
    target: "Deforestation-free supply chain by 2030",
    progress: 78,
  },
];

const impactPrograms = [
  {
    icon: "👩‍🌾",
    title: "MAGGI Farmer Connect",
    description: "5,000+ tomato, chilli, and spice farmers in Maharashtra and Rajasthan receive fair pricing, climate-resilient seeds, and direct access to Nestlé's supply chain.",
    impact: "₹18 Cr additional farmer income in FY24",
    tag: "Agriculture",
    color: "#2E6B4E",
  },
  {
    icon: "🏫",
    title: "Nestlé Healthy Kids",
    description: "School nutrition education programme operating in 10 states, teaching children and mothers about balanced diets, hygiene, and activity for healthy growth.",
    impact: "5 Lakh+ children reached since 2010",
    tag: "Community",
    color: "#D42B2B",
  },
  {
    icon: "♻️",
    title: "Project ReLeaf",
    description: "India-wide plastic collection and recycling programme in partnership with waste management companies, collecting and recycling flexible plastic packaging.",
    impact: "2,000+ tonnes plastic offset in 2023",
    tag: "Environment",
    color: "#C5922A",
  },
  {
    icon: "☕",
    title: "NESCAFÉ Coffee Farmers",
    description: "Supporting 5,000 coffee farmers in Karnataka, Kerala, and Tamil Nadu with climate-smart agriculture techniques, fair wages, and soil health management.",
    impact: "3.7M households brought into coffee",
    tag: "Livelihoods",
    color: "#7C5228",
  },
];

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen">
      {/* ── PAGE HERO ───────────────────────────────────── */}
      <div
        className="pt-28 pb-24 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A1E14 0%, #0F2B1B 50%, #0A1A0A 100%)" }}
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
             style={{
               background: `
                 radial-gradient(ellipse 60% 60% at 20% 50%, rgba(46,107,78,0.25) 0%, transparent 60%),
                 radial-gradient(ellipse 40% 40% at 80% 30%, rgba(197,146,42,0.1) 0%, transparent 50%)
               `
             }} />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-emerald-400 mb-4">
              <span className="w-6 h-0.5 bg-emerald-400 rounded-full" />
              Good Food, Good Planet
            </div>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-bold text-white leading-tight tracking-tight mb-5"
                style={{ letterSpacing: "-1px" }}>
              Our Planet is{" "}
              <span className="italic" style={{ color: "#86EFAC" }}>Our Family Too</span>
            </h1>
            <p className="text-white/55 text-[17px] max-w-xl leading-relaxed mb-8">
              Every package we sell, every crop we source, every factory we run —
              each is a choice about the world we leave for future generations.
            </p>
            <Link
              href="#commitments"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                         bg-emerald-500 text-white font-semibold text-sm
                         hover:bg-emerald-400 hover:-translate-y-0.5 transition-all duration-200"
            >
              Our Commitments <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* ── ANIMATED STATS ─────────────────────────────── */}
      <div className="bg-charcoal py-16" aria-label="Sustainability statistics">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5" role="list">
            {sustainStats.map((stat, i) => (
              <Reveal key={stat.id} delay={i * 0.08}>
                <div
                  className="text-center bg-white/[0.04] border border-white/[0.08] rounded-card p-5
                              hover:bg-white/[0.07] transition-colors"
                  role="listitem"
                >
                  <span className="text-3xl block mb-3" aria-hidden="true">{stat.icon}</span>
                  <div className="font-display text-3xl font-bold text-white leading-none mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[12px] text-white/45 leading-tight mt-1">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── COMMITMENTS WITH PROGRESS BARS ─────────────── */}
      <section id="commitments" className="bg-cream py-[96px]" aria-label="Our sustainability commitments">
        <div className="max-w-[1200px] mx-auto px-6">
          <SectionHeader
            eyebrow="Our Commitments"
            title={<>Measurable Goals, <em className="italic text-brand-red">Accountable Progress</em></>}
            description="We don't make pledges we can't track. Here's where we stand on our four core sustainability commitments."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {commitments.map((c, i) => (
              <Reveal key={c.area} delay={i * 0.1}>
                <div className="bg-white rounded-card border border-cloud shadow-card p-8
                                hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl" aria-hidden="true">{c.icon}</span>
                    <div>
                      <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-brand-red mb-0.5">{c.area}</div>
                      <h3 className="font-display text-[20px] font-bold text-charcoal">{c.headline}</h3>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-[12px] text-mist mb-2">
                      <span>Progress</span>
                      <span className="font-semibold text-brand-green">{c.progress}%</span>
                    </div>
                    <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-green rounded-full transition-all duration-1000"
                        style={{ width: `${c.progress}%` }}
                        role="progressbar"
                        aria-valuenow={c.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    </div>
                  </div>

                  <p className="text-[13px] text-mist mb-2">{c.current}</p>
                  <p className="text-[12px] text-brand-green font-medium flex items-center gap-1">
                    🎯 {c.target}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────── */}
      <section
        className="py-[96px] relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A1E14 0%, #0F2B1B 100%)" }}
        aria-label="Sustainability timeline"
      >
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <SectionHeader
            eyebrow="Our Journey"
            title={<>Milestones in <em className="italic" style={{ color: "#86EFAC" }}>Responsible Business</em></>}
            description="A decade of progress, year by year."
            light
          />

          <div className="relative">
            {/* Vertical line on desktop */}
            <div className="hidden lg:block absolute left-[120px] top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />

            <div className="flex flex-col gap-8" role="list" aria-label="Sustainability milestones">
              {milestones.map((m, i) => (
                <Reveal key={m.year} delay={i * 0.07}>
                  <div className="flex gap-8 items-start" role="listitem">
                    {/* Year */}
                    <div className="hidden lg:flex flex-col items-end w-[100px] flex-shrink-0 pt-1">
                      <span className="font-display text-2xl font-bold text-white/20">{m.year}</span>
                    </div>

                    {/* Dot */}
                    <div className="hidden lg:flex w-10 h-10 rounded-full bg-brand-green border-2 border-white/15
                                    flex-shrink-0 items-center justify-center text-base relative z-10 -ml-5"
                         aria-hidden="true">
                      {m.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-card p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="lg:hidden text-[11px] font-bold tracking-wide uppercase text-emerald-400">{m.year}</span>
                        {m.tag && (
                          <span className="text-[10px] font-bold tracking-[0.08em] uppercase px-2 py-0.5
                                           rounded-full bg-emerald-400/15 border border-emerald-400/25 text-emerald-400">
                            {m.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-[17px] font-bold text-white mb-2">{m.title}</h3>
                      <p className="text-[13px] text-white/50 leading-relaxed">{m.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPACT PROGRAMS ───────────────────────────────── */}
      <section className="bg-cream-dark py-[96px]" aria-label="Community impact programs">
        <div className="max-w-[1200px] mx-auto px-6">
          <SectionHeader
            eyebrow="Community Impact"
            title={<>Creating <em className="italic text-brand-red">Shared Value</em></>}
            description="Sustainability for us means building thriving communities — farmers, families, and ecosystems."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {impactPrograms.map((prog, i) => (
              <Reveal key={prog.title} delay={i * 0.1}>
                <div className="bg-white rounded-card border border-cloud shadow-card p-7
                                hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <span className="text-4xl" aria-hidden="true">{prog.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-display text-[18px] font-bold text-charcoal">{prog.title}</h3>
                        <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: `${prog.color}15`, color: prog.color }}>
                          {prog.tag}
                        </span>
                      </div>
                      <p className="text-[13px] text-mist leading-relaxed mb-3">{prog.description}</p>
                      <div className="text-[12px] font-semibold flex items-center gap-1.5"
                           style={{ color: prog.color }}>
                        📊 {prog.impact}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
