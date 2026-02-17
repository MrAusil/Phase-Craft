"use client";

// ============================================================
// HOMEPAGE SECTIONS — Trust Bar, Brands, Wellness, Sustain, Stories
// ============================================================

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Leaf, Zap, Shield, Sprout } from "lucide-react";
import { SectionHeader, Tag, AnimatedCounter, Reveal } from "@/components/shared";
import {
  trustItems, brands, stories, sustainStats,
  milestones, wellnessBenefits, nutritionBars,
} from "@/data";
import { cn, staggerContainer, fadeUpVariants } from "@/lib/utils";
import type { BrandCategory } from "@/types";

// ─────────────────────────────────────────────────────────────
// TRUST MARQUEE BAR
// ─────────────────────────────────────────────────────────────
export function TrustBar() {
  // Duplicate items for seamless infinite scroll
  const doubled = [...trustItems, ...trustItems];
  return (
    <div className="bg-charcoal border-b border-white/5 py-5 overflow-hidden" role="complementary" aria-label="Company highlights">
      <div className="flex gap-16 animate-marquee w-max hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white/45 text-[13px] font-medium whitespace-nowrap">
            <span className="w-1 h-1 rounded-full bg-brand-red flex-shrink-0" aria-hidden="true" />
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// BRAND ECOSYSTEM
// ─────────────────────────────────────────────────────────────
const filterOptions: { label: string; value: BrandCategory | "all" }[] = [
  { label: "All Brands",     value: "all" },
  { label: "Food",           value: "food" },
  { label: "Beverages",      value: "beverage" },
  { label: "Dairy",          value: "dairy" },
  { label: "Confectionery",  value: "confectionery" },
  { label: "Nutrition",      value: "nutrition" },
  { label: "Pet Care",       value: "petcare" },
];

const catTagVariant: Record<string, "red" | "green" | "brown" | "gold"> = {
  food: "red", beverage: "green", dairy: "gold",
  confectionery: "brown", nutrition: "green", petcare: "brown",
};

export function BrandEcosystem() {
  const [active, setActive] = useState<BrandCategory | "all">("all");
  const filtered = active === "all" ? brands : brands.filter((b) => b.category === active);

  return (
    <section
      id="brands"
      className="bg-cream py-[96px]"
      aria-label="Our brand portfolio"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          eyebrow="Our Portfolio"
          title={<>Brands That <em className="italic text-brand-red">India Loves</em></>}
          description="From your morning cup to evening snack — we're with you at every moment that matters."
        />

        {/* Filter bar */}
        <div
          className="flex flex-wrap gap-2.5 mb-10"
          role="group"
          aria-label="Filter brands by category"
        >
          {filterOptions.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActive(value as BrandCategory | "all")}
              aria-pressed={active === value}
              className={cn(
                "px-5 py-2 rounded-full text-[13px] font-semibold border transition-all duration-200",
                active === value
                  ? "bg-brand-red border-brand-red text-white shadow-red-glow"
                  : "bg-white border-cloud text-mist hover:border-mist hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Brand grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((brand, i) => (
            <Reveal key={brand.id} delay={i * 0.04}>
              <motion.article
                layout
                whileHover={{ y: -6, boxShadow: "0 24px 64px rgba(30,30,30,0.14)" }}
                transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
                className="bg-white rounded-card border border-cloud shadow-card p-7 flex flex-col h-full
                           cursor-pointer group"
                tabIndex={0}
                aria-label={`${brand.name} — ${brand.categoryLabel}`}
              >
                <span className="text-5xl mb-5 block" aria-hidden="true">{brand.emoji}</span>
                <div className="mb-3">
                  <Tag variant={catTagVariant[brand.category] ?? "red"}>
                    {brand.categoryLabel}
                  </Tag>
                </div>
                <h3 className="font-display text-[22px] font-bold text-charcoal mb-2">
                  {brand.name}
                </h3>
                <p className="text-[14px] text-mist leading-relaxed flex-1 mb-5">
                  {brand.description}
                </p>
                <Link
                  href={`/brands/${brand.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-red
                             transition-all duration-200 group-hover:gap-2.5"
                  aria-label={`Explore ${brand.name}`}
                >
                  Explore <ArrowRight size={13} />
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/brands" className="btn-primary">
            View All Brands <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// HEALTH & WELLNESS
// ─────────────────────────────────────────────────────────────
export function WellnessSection() {
  const barsRef = useRef(null);
  const barsInView = useInView(barsRef, { once: true, margin: "-80px" });

  return (
    <section id="nutrition" className="bg-cream-dark py-[96px]" aria-label="Health and Wellness">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Visual side — nutrition progress card */}
          <Reveal direction="left">
            <div className="relative rounded-3xl overflow-hidden">
              {/* Decorative background */}
              <div className="aspect-[4/5] bg-gradient-to-br from-[#F0EBE0] to-[#D4C9B5]
                              rounded-3xl flex items-center justify-center text-8xl"
                   role="img" aria-label="Family enjoying nutritious meal">
                🥗
              </div>

              {/* Floating nutrition card */}
              <div ref={barsRef}
                   className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl
                              rounded-2xl p-5 border border-white/80 shadow-card">
                <div className="font-display text-[15px] font-semibold text-charcoal mb-4">
                  Daily Nutritional Goals
                </div>
                <div className="flex flex-col gap-3" role="list">
                  {nutritionBars.map(({ label, percentage, color }) => (
                    <div key={label} className="flex items-center gap-3" role="listitem">
                      <span className="text-[12px] text-mist w-16 flex-shrink-0">{label}</span>
                      <div className="flex-1 h-1.5 bg-cloud rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: color }}
                          initial={{ width: 0 }}
                          animate={{ width: barsInView ? `${percentage}%` : "0%" }}
                          transition={{ duration: 1.4, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                          role="progressbar"
                          aria-valuenow={percentage}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${label} ${percentage}%`}
                        />
                      </div>
                      <span
                        className="text-[11px] font-semibold min-w-[28px]"
                        style={{ color }}
                      >
                        {percentage}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content side */}
          <div>
            <SectionHeader
              eyebrow="Health & Wellness"
              title={<>Nutrition Science for <em className="italic text-brand-red">Every Stage</em></>}
              description="From baby's first food to a senior's daily strength — our products are designed around India's unique nutritional needs at every life stage."
            />

            <div className="grid grid-cols-2 gap-4" role="list">
              {wellnessBenefits.map((benefit, i) => (
                <Reveal key={benefit.id} delay={i * 0.1}>
                  <motion.div
                    role="listitem"
                    whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(30,30,30,0.10)" }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-card border border-cloud p-6 cursor-pointer"
                  >
                    <span className="text-[28px] block mb-3" aria-hidden="true">{benefit.icon}</span>
                    <h3 className="font-semibold text-[15px] text-charcoal mb-2">{benefit.title}</h3>
                    <p className="text-[13px] text-mist leading-relaxed">{benefit.description}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/ai-assistant" className="btn-primary">
                Get My Nutrition Plan 🤖
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// SUSTAINABILITY SECTION
// ─────────────────────────────────────────────────────────────
export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="relative py-[96px] overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #0A1E14 0%, #0F2B1B 50%, #0A1A0A 100%)"
      }}
      aria-label="Sustainability initiatives"
    >
      {/* Gradient accents */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
           style={{
             background: `
               radial-gradient(ellipse 70% 50% at 20% 50%, rgba(46,107,78,0.2) 0%, transparent 60%),
               radial-gradient(ellipse 40% 40% at 80% 20%, rgba(197,146,42,0.1) 0%, transparent 50%)
             `
           }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <SectionHeader
          eyebrow="Good Food, Good Planet"
          title={<>Our Planet is <em className="italic" style={{ color: "#4ADE80" }}>Our Family Too</em></>}
          description="Every choice we make today shapes the world our children will inherit. Here's how we're acting on that responsibility."
          light
        />

        {/* Stat cards */}
        <div
          className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-16"
          role="list"
          aria-label="Sustainability statistics"
        >
          {sustainStats.map((stat, i) => (
            <Reveal key={stat.id} delay={i * 0.08}>
              <motion.div
                role="listitem"
                whileHover={{ y: -4, background: "rgba(255,255,255,0.07)" }}
                className="bg-white/[0.04] border border-white/[0.08] rounded-card p-6
                           transition-colors duration-200 cursor-default"
              >
                <span className="text-3xl block mb-4" aria-hidden="true">{stat.icon}</span>
                <div
                  className="font-display text-4xl font-bold text-white leading-none mb-1.5"
                  aria-label={`${stat.value}${stat.suffix} — ${stat.label}`}
                >
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    className="text-white"
                  />
                </div>
                <div className="text-[13px] text-white/50 leading-snug">{stat.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Milestones */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-white/10" aria-hidden="true" />

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6"
            role="list"
            aria-label="Sustainability milestones"
          >
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.07}>
                <div role="listitem" className="relative">
                  {/* Dot */}
                  <div className="w-10 h-10 rounded-full bg-brand-green border-2 border-white/15
                                  flex items-center justify-center text-base mb-4 relative z-10"
                       aria-hidden="true">
                    {m.icon}
                  </div>
                  <div className="text-[11px] font-bold tracking-[0.08em] uppercase text-emerald-400 mb-1.5">
                    {m.year}
                  </div>
                  <h3 className="text-[14px] font-semibold text-white mb-2 leading-tight">{m.title}</h3>
                  <p className="text-[12px] text-white/45 leading-relaxed">{m.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/sustainability"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm
                       bg-white/10 border border-white/20 text-white backdrop-blur-sm
                       transition-all duration-200 hover:bg-white/[0.15] hover:-translate-y-0.5"
          >
            Our Full Sustainability Report <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// STORIES & IMPACT
// ─────────────────────────────────────────────────────────────
const storyCatVariant: Record<string, "red" | "green" | "brown" | "gold"> = {
  sustainability: "green", innovation: "red",
  impact: "brown", community: "gold", recipe: "red", nutrition: "green",
};

export function StoriesSection() {
  const featured = stories.find((s) => s.featured);
  const rest = stories.filter((s) => !s.featured).slice(0, 4);

  return (
    <section id="stories" className="bg-cream py-[96px]" aria-label="Stories and impact">
      <div className="max-w-[1200px] mx-auto px-6">
        <SectionHeader
          eyebrow="Stories & Impact"
          title={<>Real Stories, <em className="italic text-brand-red">Real Difference</em></>}
          description="From farms to families — the human impact of what we do every day."
        />

        {/* Featured + Grid layout */}
        <div className="grid lg:grid-cols-5 gap-5">
          {/* Featured story (spans 2 cols) */}
          {featured && (
            <Reveal className="lg:col-span-3">
              <motion.article
                whileHover={{ y: -5, boxShadow: "0 24px 64px rgba(30,30,30,0.14)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-card border border-cloud shadow-card overflow-hidden
                           h-full flex flex-col cursor-pointer group"
                aria-label={featured.title}
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-cream-dark to-cloud
                                flex items-center justify-center text-7xl relative"
                     aria-hidden="true">
                  {featured.emoji}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <Tag variant={storyCatVariant[featured.category] ?? "red"} className="mb-3 self-start">
                    {featured.categoryLabel}
                  </Tag>
                  <h3 className="font-display text-2xl font-semibold text-charcoal leading-snug mb-3
                                 group-hover:text-brand-red transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-[14px] text-mist leading-relaxed flex-1 mb-4">{featured.excerpt}</p>
                  <div className="flex items-center gap-2 text-[12px] text-mist/70">
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          )}

          {/* Rest of stories */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {rest.slice(0, 3).map((story, i) => (
              <Reveal key={story.id} delay={i * 0.1}>
                <motion.article
                  whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(30,30,30,0.10)" }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-card border border-cloud shadow-card overflow-hidden
                             flex cursor-pointer group"
                  aria-label={story.title}
                >
                  <div className="w-24 flex-shrink-0 bg-cream-dark flex items-center justify-center text-4xl"
                       aria-hidden="true">
                    {story.emoji}
                  </div>
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <Tag variant={storyCatVariant[story.category] ?? "red"} className="mb-2 self-start">
                        {story.categoryLabel}
                      </Tag>
                      <h3 className="font-display text-[15px] font-semibold text-charcoal leading-snug
                                     group-hover:text-brand-red transition-colors">
                        {story.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-mist/60 mt-2">
                      <span>{story.date}</span><span>·</span><span>{story.readTime}</span>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link href="/#stories" className="btn-primary">
            All Stories <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// NEWSLETTER CTA
// ─────────────────────────────────────────────────────────────
export function NewsletterSection() {
  return (
    <section
      className="relative py-20 bg-brand-red overflow-hidden"
      aria-label="Newsletter subscription"
    >
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
           style={{
             background: `
               radial-gradient(ellipse 60% 80% at 0% 50%, rgba(255,255,255,0.05) 0%, transparent 60%),
               radial-gradient(ellipse 40% 60% at 100% 50%, rgba(255,255,255,0.04) 0%, transparent 50%)
             `
           }} />

      <div className="relative z-10 max-w-[560px] mx-auto px-6 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(28px,4vw,40px)] font-bold text-white mb-3 leading-tight">
            Good Food Stories, Straight to You
          </h2>
          <p className="text-white/70 text-[16px] mb-9">
            Recipes, nutrition tips, and innovation updates — weekly in your inbox.
          </p>

          <form
            className="flex gap-3 max-w-[440px] mx-auto"
            onSubmit={(e) => e.preventDefault()}
            role="form"
            aria-label="Newsletter subscription"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              aria-label="Email address for newsletter subscription"
              className="flex-1 bg-white/15 border border-white/25 rounded-full px-5 py-3.5
                         text-white placeholder:text-white/50 text-sm font-medium
                         outline-none focus:bg-white/20 focus:border-white/50 transition"
            />
            <button
              type="submit"
              className="bg-white text-brand-red rounded-full px-7 py-3.5 font-bold text-sm
                         whitespace-nowrap transition-all duration-200 hover:scale-[1.03]
                         hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            >
              Subscribe
            </button>
          </form>

          <p className="text-white/40 text-[12px] mt-4">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
