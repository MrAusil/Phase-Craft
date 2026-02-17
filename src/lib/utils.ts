// ============================================================
// NESTLÉ INDIA — UTILITY FUNCTIONS
// ============================================================

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Variants } from "framer-motion";

// ── CN — Tailwind class merging ──────────────────────────────
/** Merge Tailwind classes safely, resolving conflicts */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── FRAMER MOTION VARIANTS ───────────────────────────────────

/** Standard fade-up reveal (for section content) */
export const fadeUpVariants: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } },
};

/** Staggered container for child animations */
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Fade in from right (for hero visuals) */
export const fadeRightVariants: Variants = {
  hidden:  { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

/** Fade in from left */
export const fadeLeftVariants: Variants = {
  hidden:  { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

/** Scale up from center */
export const scaleUpVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] } },
};

/** Card hover spring animation */
export const cardHoverVariants = {
  rest: { y: 0, boxShadow: "0 2px 8px rgba(30,30,30,0.06)" },
  hover: {
    y: -6,
    boxShadow: "0 24px 64px rgba(30,30,30,0.14)",
    transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
  },
};

/** Page transition */
export const pageTransitionVariants: Variants = {
  initial:  { opacity: 0, y: 16 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  exit:     { opacity: 0, y: -16, transition: { duration: 0.3 } },
};

// ── NUMBER FORMATTING ────────────────────────────────────────
/** Format large numbers for Indian number system */
export function formatIndian(num: number): string {
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  if (num >= 1000)   return `${(num / 1000).toFixed(0)}K`;
  return num.toLocaleString("en-IN");
}

// ── COUNTER ANIMATION ────────────────────────────────────────
/** Ease-out-quart easing for smooth counters */
export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

// ── DATE FORMATTING ──────────────────────────────────────────
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ── CATEGORY COLOR MAP ───────────────────────────────────────
export const categoryTagClass: Record<string, string> = {
  food:          "tag-red",
  beverage:      "tag-green",
  dairy:         "tag-gold",
  confectionery: "tag-brown",
  nutrition:     "tag-green",
  petcare:       "tag-brown",
  sustainability: "tag-green",
  innovation:    "tag-red",
  impact:        "tag-brown",
  nutrition_story: "tag-green",
  community:     "tag-gold",
  recipe:        "tag-red",
};

// ── GENERATE CHAT ID ─────────────────────────────────────────
export function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
