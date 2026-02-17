// ============================================================
// NESTLÉ INDIA — TYPE DEFINITIONS
// Centralized interfaces for all data models
// ============================================================

// ── BRAND ───────────────────────────────────────────────────
export type BrandCategory =
  | "all"
  | "food"
  | "beverage"
  | "dairy"
  | "confectionery"
  | "nutrition"
  | "petcare";

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: BrandCategory;
  categoryLabel: string;
  emoji: string;
  color: string; // CSS color for accent
  featured?: boolean;
  launchYear?: number;
  slug: string;
}

// ── PRODUCT ─────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  brand: string;
  brandId: string;
  description: string;
  nutritionHighlight: string;
  emoji: string;
  category: BrandCategory;
  tags: string[];
  recommended?: boolean;
}

// ── STORY / ARTICLE ─────────────────────────────────────────
export type StoryCategory =
  | "sustainability"
  | "innovation"
  | "impact"
  | "nutrition"
  | "community"
  | "recipe";

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: StoryCategory;
  categoryLabel: string;
  date: string;
  readTime: string;
  emoji: string;
  featured?: boolean;
  slug: string;
}

// ── SUSTAINABILITY STAT ──────────────────────────────────────
export interface SustainStat {
  id: string;
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  description: string;
  icon: string;
}

// ── SUSTAINABILITY MILESTONE ─────────────────────────────────
export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: string;
  tag?: string;
}

// ── WELLNESS BENEFIT CARD ────────────────────────────────────
export interface WellnessBenefit {
  id: string;
  icon: string;
  title: string;
  description: string;
  accentColor: string; // Tailwind color class
}

// ── NUTRITION PROFILE ────────────────────────────────────────
export interface NutritionBar {
  label: string;
  percentage: number;
  color: string; // hex
}

// ── AI CHAT ─────────────────────────────────────────────────
export type ChatSender = "bot" | "user";

export type AgeGroup = "child" | "teen" | "adult" | "senior";
export type DietPreference = "vegetarian" | "vegan" | "non-veg" | "diabetic";
export type HealthGoal =
  | "strength"
  | "immunity"
  | "weight"
  | "energy"
  | "growth"
  | "digestion";

export interface ChatMessage {
  id: string;
  from: ChatSender;
  text: string;
  timestamp: Date;
  chips?: string[];
  isProductRecs?: boolean;
  products?: ProductRecommendation[];
}

export interface ProductRecommendation {
  emoji: string;
  name: string;
  reason: string;
  tag: string;
  brand: string;
}

export interface UserProfile {
  age?: AgeGroup;
  diet?: DietPreference;
  goal?: HealthGoal;
}

// ── NAV ─────────────────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  isCta?: boolean;
}

// ── TRUST BAR ───────────────────────────────────────────────
export interface TrustItem {
  text: string;
}

// ── HERO STATS ──────────────────────────────────────────────
export interface HeroStat {
  value: string;
  suffix?: string;
  label: string;
}
