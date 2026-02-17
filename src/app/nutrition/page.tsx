// ============================================================
// NUTRITION PAGE — /nutrition
// Educational content, science-backed info, CTA to AI assistant
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Zap, Shield, Baby, Brain, Leaf } from "lucide-react";
import { SectionHeader, Reveal, AnimatedCounter } from "@/components/shared";
import { nutritionBars, wellnessBenefits } from "@/data";

export const metadata: Metadata = {
  title: "Nutrition",
  description:
    "Science-backed nutrition for every stage of life. Discover Nestlé India's approach to health, wellness, and nourishment for Indian families.",
};

const nutritionPillars = [
  {
    icon: <Baby size={24} className="text-brand-green" />,
    title: "Early Life Nutrition",
    subtitle: "0 – 5 Years",
    description:
      "The first 1000 days are the most critical. CERELAC, NAN, and NANGROW are scientifically formulated to support optimal brain development, immunity, and growth in India's youngest.",
    brands: ["CERELAC", "NAN", "NANGROW"],
    color: "#2E6B4E",
  },
  {
    icon: <Zap size={24} className="text-brand-red" />,
    title: "Active Youth",
    subtitle: "6 – 18 Years",
    description:
      "School years demand peak energy, focus, and growth. MILO, BOOST, and KitKat provide sustained energy and essential nutrients for young achievers and sports champions.",
    brands: ["MILO", "BOOST", "MAGGI Atta"],
    color: "#D42B2B",
  },
  {
    icon: <Heart size={24} className="text-brand-gold" />,
    title: "Adult Wellness",
    subtitle: "19 – 45 Years",
    description:
      "Busy modern lives need smart nutrition. NESCAFÉ fuels focus, MAGGI Atta Noodles offer whole-grain energy, and our health science range addresses specific wellness goals.",
    brands: ["NESCAFÉ", "MAGGI", "Milkmaid"],
    color: "#C5922A",
  },
  {
    icon: <Shield size={24} className="text-brand-brown" />,
    title: "Senior Strength",
    subtitle: "45+ Years",
    description:
      "Maintaining muscle mass, bone density, and immunity becomes crucial. Our senior-focused nutrition solutions are crafted with higher protein, calcium, and Vitamin D levels.",
    brands: ["NESCAFÉ Gold", "a+ Milk", "NestléHealth"],
    color: "#7C5228",
  },
];

const scienceStats = [
  { value: 300, suffix: "Cr", label: "R&D Investment (2024)", icon: "🔬" },
  { value: 200, suffix: "+", label: "Scientists in India", icon: "👩‍🔬" },
  { value: 30,  suffix: "+", label: "New Products (2024)", icon: "✨" },
  { value: 112, suffix: "yr", label: "Nutrition Heritage", icon: "📅" },
];

const nutritionFacts = [
  { icon: "🌾", title: "Whole Grain First", desc: "MAGGI Atta Noodles use 100% whole wheat atta as the primary ingredient, providing 18% of daily fibre needs." },
  { icon: "🦷", title: "Zero Added Sugar Options", desc: "NESCAFÉ Black and our plain Milkmaid variants offer no-added-sugar options for health-conscious consumers." },
  { icon: "💊", title: "Iron Fortification", desc: "Multiple Nestlé products are fortified with iron to address India's widespread anaemia challenge, especially in children." },
  { icon: "🧠", title: "DHA for Brain Health", desc: "NANGROW and NAN products include DHA (omega-3) which is essential for cognitive development in young children." },
  { icon: "🫁", title: "Immunity Nutrients", desc: "Products enriched with Vitamin C, D, and Zinc support the immune system, addressing India's post-pandemic wellness focus." },
  { icon: "🥛", title: "Calcium & Bone Health", desc: "Milkmaid and a+ Milk provide bio-available calcium crucial for bone density — especially for vegetarian Indians." },
];

export default function NutritionPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── PAGE HERO ───────────────────────────────────── */}
      <div className="bg-charcoal pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
             style={{ background: "radial-gradient(ellipse 60% 60% at 30% 50%, rgba(46,107,78,0.2) 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-emerald-400 mb-4">
              <span className="w-6 h-0.5 bg-emerald-400 rounded-full" />
              Health & Wellness
            </div>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-bold text-white leading-tight tracking-tight mb-4"
                style={{ letterSpacing: "-1px" }}>
              Nutrition Science{" "}
              <span className="italic" style={{ color: "#86EFAC" }}>for Every Indian</span>
            </h1>
            <p className="text-white/55 text-[17px] max-w-xl leading-relaxed">
              Our nutrition journey is guided by science, shaped by India's diverse dietary culture,
              and committed to improving lives at every stage.
            </p>
          </Reveal>
        </div>
      </div>

      {/* ── SCIENCE STATS ─────────────────────────────────── */}
      <div className="bg-cream-dark border-b border-cloud py-10">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {scienceStats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="text-center" role="listitem">
                  <div className="text-3xl mb-2" aria-hidden="true">{stat.icon}</div>
                  <div className="font-display text-[36px] font-bold text-charcoal leading-none mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[13px] text-mist">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ── NUTRITION PILLARS BY LIFE STAGE ─────────────── */}
      <section className="py-[96px]" aria-label="Nutrition by life stage">
        <div className="max-w-[1200px] mx-auto px-6">
          <SectionHeader
            eyebrow="Life-Stage Nutrition"
            title={<>Science-Backed Nourishment at <em className="italic text-brand-red">Every Age</em></>}
            description="From infant formula to senior wellness — Nestlé India addresses the full spectrum of nutritional needs across India's 1.4 billion lives."
          />

          <div className="grid md:grid-cols-2 gap-6">
            {nutritionPillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <div className="bg-white rounded-card border border-cloud shadow-card p-8
                                hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300"
                     style={{ borderLeft: `4px solid ${pillar.color}` }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                         style={{ backgroundColor: `${pillar.color}15` }}>
                      {pillar.icon}
                    </div>
                    <div>
                      <h2 className="font-display text-xl font-bold text-charcoal">{pillar.title}</h2>
                      <p className="text-[12px] font-semibold tracking-wide uppercase"
                         style={{ color: pillar.color }}>{pillar.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-[14px] text-mist leading-relaxed mb-4">{pillar.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {pillar.brands.map((brand) => (
                      <span key={brand}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                            style={{ background: `${pillar.color}12`, color: pillar.color }}>
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── NUTRITION FACTS ───────────────────────────────── */}
      <section className="bg-cream-dark py-[96px]" aria-label="Key nutrition facts">
        <div className="max-w-[1200px] mx-auto px-6">
          <SectionHeader
            eyebrow="What's Inside"
            title={<>Ingredients You Can <em className="italic text-brand-red">Trust</em></>}
            description="Our nutrition promise is built on transparency, science, and India-specific formulation."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {nutritionFacts.map((fact, i) => (
              <Reveal key={fact.title} delay={i * 0.08}>
                <div className="bg-white rounded-card border border-cloud p-6
                                hover:-translate-y-1 hover:shadow-card-hover transition-all duration-300">
                  <span className="text-3xl block mb-3" aria-hidden="true">{fact.icon}</span>
                  <h3 className="font-semibold text-[15px] text-charcoal mb-2">{fact.title}</h3>
                  <p className="text-[13px] text-mist leading-relaxed">{fact.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI ASSISTANT CTA ──────────────────────────────── */}
      <section className="py-20 bg-brand-green" aria-label="Try AI nutrition assistant">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <div className="text-5xl mb-5" aria-hidden="true">🤖</div>
            <h2 className="font-display text-[clamp(24px,3.5vw,40px)] font-bold text-white mb-4 leading-tight">
              Get Your Personalised<br />Nutrition Plan
            </h2>
            <p className="text-white/70 text-[16px] mb-8 leading-relaxed">
              Tell NutriBot your age, diet preference, and health goals.
              Get science-backed Nestlé product recommendations tailored to you.
            </p>
            <Link href="/ai-assistant" className="inline-flex items-center gap-2 px-9 py-4 rounded-full
                        bg-white text-brand-green font-bold text-[15px]
                        transition-all duration-200 hover:scale-[1.03]
                        shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
              Try NutriBot Free <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
