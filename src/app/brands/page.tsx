"use client";

// ============================================================
// BRANDS PAGE — /brands
// Full filterable grid of all Nestlé India brands
// ============================================================

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { SectionHeader, Tag, Reveal } from "@/components/shared";
import { brands } from "@/data";
import { cn } from "@/lib/utils";
import type { BrandCategory } from "@/types";

const filterOptions: { label: string; value: BrandCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Food", value: "food" },
  { label: "Beverages", value: "beverage" },
  { label: "Dairy", value: "dairy" },
  { label: "Confectionery", value: "confectionery" },
  { label: "Nutrition", value: "nutrition" },
  { label: "Pet Care", value: "petcare" },
];

const catTag: Record<string, "red" | "green" | "brown" | "gold"> = {
  food: "red", beverage: "green", dairy: "gold",
  confectionery: "brown", nutrition: "green", petcare: "brown",
};

export default function BrandsPage() {
  const [active, setActive] = useState<BrandCategory | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = brands.filter((b) => {
    const matchesCat = active === "all" || b.category === active;
    const matchesQuery = query === "" ||
      b.name.toLowerCase().includes(query.toLowerCase()) ||
      b.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-cream">
      {/* ── PAGE HEADER ─────────────────────────────────── */}
      <div className="bg-charcoal pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
             style={{
               background: `radial-gradient(ellipse 60% 60% at 70% 50%, rgba(212,43,43,0.15) 0%, transparent 60%)`
             }} />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em]
                            uppercase text-brand-red mb-4">
              <span className="w-6 h-0.5 bg-brand-red rounded-full" />
              Our Portfolio
            </div>
            <h1 className="font-display text-[clamp(36px,5vw,64px)] font-bold text-white leading-tight
                           tracking-tight mb-4" style={{ letterSpacing: "-1px" }}>
              Brands That{" "}
              <span className="italic" style={{ color: "#F5C2A8" }}>India Loves</span>
            </h1>
            <p className="text-white/55 text-[17px] max-w-xl leading-relaxed">
              {brands.length} iconic brands across food, beverages, dairy, nutrition and more —
              trusted by millions of Indian families every day.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── FILTER + SEARCH ──────────────────────────────── */}
      <div className="sticky top-[72px] z-30 bg-cream/95 backdrop-blur-xl border-b border-cloud py-4 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category filters */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter brands by category">
            {filterOptions.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setActive(value as BrandCategory | "all")}
                aria-pressed={active === value}
                className={cn(
                  "px-4 py-2 rounded-full text-[12px] font-semibold border transition-all duration-200",
                  active === value
                    ? "bg-brand-red border-brand-red text-white shadow-red-glow"
                    : "bg-white border-cloud text-mist hover:border-mist hover:text-ink"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-mist" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brands..."
              aria-label="Search brands"
              className="pl-9 pr-4 py-2 rounded-full border border-cloud bg-white text-[13px]
                         text-ink placeholder:text-mist outline-none
                         focus:border-brand-red transition w-52"
            />
          </div>
        </div>
      </div>

      {/* ── BRAND GRID ───────────────────────────────────── */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Result count */}
        <p className="text-[13px] text-mist mb-6" aria-live="polite">
          Showing {filtered.length} brand{filtered.length !== 1 ? "s" : ""}
          {active !== "all" && ` in ${filterOptions.find((f) => f.value === active)?.label}`}
        </p>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((brand, i) => (
              <motion.article
                key={brand.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={{ y: -6, boxShadow: "0 24px 64px rgba(30,30,30,0.14)" }}
                className="bg-white rounded-card border border-cloud shadow-card p-7 flex flex-col
                           cursor-pointer group relative overflow-hidden"
                aria-label={`${brand.name} — ${brand.categoryLabel}`}
              >
                {/* Featured badge */}
                {brand.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5
                                     rounded-full bg-brand-gold-light text-brand-gold border border-brand-gold/20">
                      Featured
                    </span>
                  </div>
                )}

                <span className="text-5xl mb-5 block" aria-hidden="true">{brand.emoji}</span>
                <div className="mb-3">
                  <Tag variant={catTag[brand.category] ?? "red"}>{brand.categoryLabel}</Tag>
                </div>
                <h2 className="font-display text-[22px] font-bold text-charcoal mb-1">{brand.name}</h2>
                <p className="text-[13px] text-brand-red font-medium italic mb-3">{brand.tagline}</p>
                <p className="text-[13px] text-mist leading-relaxed flex-1 mb-5">{brand.description}</p>

                {brand.launchYear && (
                  <p className="text-[11px] text-cloud font-medium mb-4" style={{ color: "#9CA3AF" }}>
                    Since {brand.launchYear} in India
                  </p>
                )}

                <Link
                  href={`/brands/${brand.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-red
                             transition-all duration-200 group-hover:gap-2.5"
                  aria-label={`Explore ${brand.name}`}
                >
                  Explore <ArrowRight size={13} />
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24 text-mist">
            <div className="text-5xl mb-4">🔍</div>
            <div className="font-display text-xl font-semibold text-charcoal mb-2">No brands found</div>
            <p className="text-[14px]">Try a different filter or search term.</p>
            <button
              onClick={() => { setActive("all"); setQuery(""); }}
              className="mt-4 btn-primary text-sm"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
