// ============================================================
// HOMEPAGE — /
// Assembles all homepage sections in order
// ============================================================

import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import {
  TrustBar,
  BrandEcosystem,
  WellnessSection,
  SustainabilitySection,
  StoriesSection,
  NewsletterSection,
} from "@/components/sections/HomeSections";
import { AISection } from "@/components/sections/AISection";

export const metadata: Metadata = {
  title: "Nestlé India — Good Food, Good Life for Every Indian Family",
  description:
    "Discover Nestlé India's portfolio of beloved brands — MAGGI, KitKat, NESCAFÉ, MILO and more. 112 years of nourishing Indian families with science-backed nutrition.",
};

export default function HomePage() {
  return (
    <>
      {/* Full-viewport hero with dark gradient mesh */}
      <HeroSection />

      {/* Infinite marquee of trust signals */}
      <TrustBar />

      {/* Filterable brand grid */}
      <BrandEcosystem />

      {/* AI-powered nutrition assistant */}
      <AISection />

      {/* Health & wellness with animated bars */}
      <WellnessSection />

      {/* Sustainability stats + timeline */}
      <SustainabilitySection />

      {/* Stories & impact cards */}
      <StoriesSection />

      {/* Newsletter CTA */}
      <NewsletterSection />
    </>
  );
}
