// ============================================================
// NESTLÉ INDIA — MOCK DATA
// All static content / mock API responses for the frontend
// ============================================================

import type {
  Brand,
  Story,
  SustainStat,
  Milestone,
  WellnessBenefit,
  NutritionBar,
  ProductRecommendation,
  NavItem,
  TrustItem,
  HeroStat,
} from "@/types";

// ── NAVIGATION ──────────────────────────────────────────────
export const navItems: NavItem[] = [
  { label: "Brands",         href: "/brands" },
  { label: "Nutrition",      href: "/nutrition" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Stories",        href: "/#stories" },
  { label: "AI Nutrition",   href: "/ai-assistant", isCta: true },
];

// ── HERO STATS ──────────────────────────────────────────────
export const heroStats: HeroStat[] = [
  { value: "2Cr",  label: "Families Daily" },
  { value: "30",   suffix: "+", label: "Brands" },
  { value: "112",  suffix: "yr", label: "Legacy" },
];

// ── TRUST BAR ───────────────────────────────────────────────
export const trustItems: TrustItem[] = [
  { text: "ISO 22000 Certified Manufacturing" },
  { text: "Zero Trans Fat across all products" },
  { text: "30% Water Replenishment achieved" },
  { text: "Net Zero Commitment by 2050" },
  { text: "9 Manufacturing Plants in India" },
  { text: "Responsibly Sourced Cocoa" },
  { text: "MAGGI Healthy Kids — 5 Lakh Children Reached" },
  { text: "₹16,000+ Crore Domestic Sales (2024)" },
];

// ── BRANDS ──────────────────────────────────────────────────
export const brands: Brand[] = [
  {
    id: "maggi",
    name: "MAGGI",
    tagline: "2 Minutes, 100% Love",
    description:
      "India's most beloved instant noodles brand, loved across generations for its iconic masala flavour. Now available in Atta, Korean, and SpicyFusion variants.",
    category: "food",
    categoryLabel: "Food",
    emoji: "🍜",
    color: "#D42B2B",
    featured: true,
    launchYear: 1983,
    slug: "maggi",
  },
  {
    id: "kitkat",
    name: "KitKat",
    tagline: "Have a Break, Have a KitKat",
    description:
      "The iconic chocolate wafer bar loved globally. From Classic to Invent flavours, KitKat brings joy to every break moment across India.",
    category: "confectionery",
    categoryLabel: "Confectionery",
    emoji: "🍫",
    color: "#C5922A",
    featured: true,
    launchYear: 1990,
    slug: "kitkat",
  },
  {
    id: "nescafe",
    name: "NESCAFÉ",
    tagline: "It All Starts with a NESCAFÉ",
    description:
      "India's #1 coffee brand. From NESCAFÉ Classic to Gold and Roastery — fuelling millions of Indian mornings with bold, rich flavour since 1963.",
    category: "beverage",
    categoryLabel: "Beverages",
    emoji: "☕",
    color: "#7C5228",
    featured: true,
    launchYear: 1963,
    slug: "nescafe",
  },
  {
    id: "milo",
    name: "MILO",
    tagline: "Energy to Win",
    description:
      "The world's leading malt-based nutritious food drink with ActiGo nutrients. Trusted by athletes and young champions across India.",
    category: "beverage",
    categoryLabel: "Beverages",
    emoji: "🥤",
    color: "#2E6B4E",
    featured: false,
    launchYear: 1995,
    slug: "milo",
  },
  {
    id: "milkmaid",
    name: "Milkmaid",
    tagline: "India ka Meetha Dil",
    description:
      "India's sweetheart condensed milk — the heart of every festive mithai, barfi, and kheer. Trusted by home cooks for over 150 years.",
    category: "dairy",
    categoryLabel: "Dairy",
    emoji: "🥛",
    color: "#C5922A",
    featured: false,
    launchYear: 1875,
    slug: "milkmaid",
  },
  {
    id: "munch",
    name: "Munch",
    tagline: "Crunch Ka Crunch",
    description:
      "The crunchy wafer layered with puffed rice and dipped in chocolate — irresistibly light, impossibly addictive. Now with Max Nuts variant.",
    category: "confectionery",
    categoryLabel: "Confectionery",
    emoji: "🍬",
    color: "#B82525",
    featured: false,
    launchYear: 1999,
    slug: "munch",
  },
  {
    id: "nestea",
    name: "NESTEA",
    tagline: "Refresh Your Senses",
    description:
      "Premium iced tea blends that quench every Indian summer. Real tea leaves, real fruit flavours, no artificial colours.",
    category: "beverage",
    categoryLabel: "Beverages",
    emoji: "🍵",
    color: "#2E6B4E",
    featured: false,
    launchYear: 2000,
    slug: "nestea",
  },
  {
    id: "cerelac",
    name: "CERELAC",
    tagline: "Nutrition for Every First",
    description:
      "Scientifically formulated infant cereal enriched with 18 nutrients for baby's critical first 1000 days. Trusted by paediatricians across India.",
    category: "nutrition",
    categoryLabel: "Nutrition",
    emoji: "🌾",
    color: "#C5922A",
    featured: false,
    launchYear: 1985,
    slug: "cerelac",
  },
  {
    id: "boost",
    name: "BOOST",
    tagline: "Stamina Kitna Badhao",
    description:
      "Sports nutrition drink that builds 3× stamina for young achievers. Fortified with 45 nutrients and endorsed by cricket legends.",
    category: "beverage",
    categoryLabel: "Beverages",
    emoji: "⚡",
    color: "#D42B2B",
    featured: false,
    launchYear: 1996,
    slug: "boost",
  },
  {
    id: "nan",
    name: "NAN",
    tagline: "Closer to Mother's Love",
    description:
      "Premium infant formula crafted with precision for optimal early development. Manufactured in India to the highest global quality standards.",
    category: "nutrition",
    categoryLabel: "Nutrition",
    emoji: "🍼",
    color: "#2E6B4E",
    featured: false,
    launchYear: 1990,
    slug: "nan",
  },
  {
    id: "a-plus",
    name: "a+ Milk",
    tagline: "Pure. Fresh. Responsible.",
    description:
      "Farm-fresh milk from responsibly managed dairy farms. High protein, no adulterants — the purest start to your day.",
    category: "dairy",
    categoryLabel: "Dairy",
    emoji: "🐄",
    color: "#C5922A",
    featured: false,
    launchYear: 2004,
    slug: "a-plus-milk",
  },
  {
    id: "felix",
    name: "Felix",
    tagline: "The Cat's Choice",
    description:
      "Premium cat food loved by felines across India. Made with real meat and balanced nutrition for happy, healthy cats.",
    category: "petcare",
    categoryLabel: "Pet Care",
    emoji: "🐱",
    color: "#7C5228",
    featured: false,
    launchYear: 2022,
    slug: "felix",
  },
  {
    id: "nangrow",
    name: "NANGROW",
    tagline: "Growing Up Strong",
    description:
      "Specialised toddler milk drink with 34 nutrients supporting immune health, brain development, and healthy growth from age 2.",
    category: "nutrition",
    categoryLabel: "Nutrition",
    emoji: "🌱",
    color: "#2E6B4E",
    featured: false,
    launchYear: 2018,
    slug: "nangrow",
  },
  {
    id: "polo",
    name: "POLO",
    tagline: "The Mint with the Hole",
    description:
      "The iconic mint candy that's been freshening Indian breath since 1994. Strong, refreshing, and unmistakably POLO.",
    category: "confectionery",
    categoryLabel: "Confectionery",
    emoji: "🍭",
    color: "#B82525",
    featured: false,
    launchYear: 1994,
    slug: "polo",
  },
];

// ── STORIES ─────────────────────────────────────────────────
export const stories: Story[] = [
  {
    id: "1",
    title: "How MAGGI is Transforming Lives of 5,000 Tomato Farmers in Nashik",
    excerpt:
      "Our direct sourcing programme gives smallholder farmers fair pricing, climate-resilient seeds, and guaranteed market access — creating lasting economic change.",
    category: "sustainability",
    categoryLabel: "Sustainability",
    date: "Feb 14, 2025",
    readTime: "5 min read",
    emoji: "🌾",
    featured: true,
    slug: "maggi-farmers-nashik",
  },
  {
    id: "2",
    title: "The Lab Behind Your Morning NESCAFÉ",
    excerpt:
      "Inside Nestlé's R&D Centre in Goa — where 200 scientists craft the perfect brew using AI-assisted flavour profiling.",
    category: "innovation",
    categoryLabel: "Innovation",
    date: "Jan 28, 2025",
    readTime: "4 min read",
    emoji: "👩‍🔬",
    featured: false,
    slug: "nescafe-rnd-centre",
  },
  {
    id: "3",
    title: "Nestlé Healthy Kids: Reaching 5 Lakh Children Across Rural India",
    excerpt:
      "Our school nutrition education programme has now touched half a million young lives, teaching healthy habits that last a lifetime.",
    category: "impact",
    categoryLabel: "Impact",
    date: "Dec 18, 2024",
    readTime: "3 min read",
    emoji: "🏫",
    featured: false,
    slug: "healthy-kids-programme",
  },
  {
    id: "4",
    title: "KitKat's Golden Ticket: India's Biggest Consumer Campaign",
    excerpt:
      "Behind the scenes of 'Find the Golden KitKat' — the campaign that reached 180 million impressions in 60 days.",
    category: "innovation",
    categoryLabel: "Innovation",
    date: "Dec 5, 2024",
    readTime: "6 min read",
    emoji: "🏆",
    featured: false,
    slug: "kitkat-golden-campaign",
  },
  {
    id: "5",
    title: "Our Commitment to Zero Deforestation by 2030",
    excerpt:
      "Nestlé India's palm oil traceability programme now covers 98% of our supply chain. Here's how we got there.",
    category: "sustainability",
    categoryLabel: "Sustainability",
    date: "Nov 20, 2024",
    readTime: "4 min read",
    emoji: "🌳",
    featured: false,
    slug: "zero-deforestation-pledge",
  },
  {
    id: "6",
    title: "MILO Champions League: Stories from Small-Town India",
    excerpt:
      "From Bhilai to Bhubaneswar — young athletes discover their potential with MILO's school sports programme.",
    category: "community",
    categoryLabel: "Community",
    date: "Nov 8, 2024",
    readTime: "5 min read",
    emoji: "🏃‍♀️",
    featured: false,
    slug: "milo-champions-league",
  },
];

// ── SUSTAINABILITY STATS ─────────────────────────────────────
export const sustainStats: SustainStat[] = [
  {
    id: "packaging",
    value: 95,
    suffix: "%",
    label: "Packaging Recyclable",
    description: "Recyclable or reusable packaging across all product lines by 2025",
    icon: "♻️",
  },
  {
    id: "water",
    value: 42,
    suffix: "%",
    label: "Water Usage Reduced",
    description: "Reduction in water consumption per tonne of production since 2010",
    icon: "💧",
  },
  {
    id: "farmers",
    value: 60000,
    suffix: "+",
    label: "Farmers Supported",
    description: "Smallholder farmers in responsible and sustainable sourcing networks",
    icon: "🌾",
  },
  {
    id: "energy",
    value: 100,
    suffix: "%",
    label: "Renewable Energy Target",
    description: "All India manufacturing powered entirely by renewable energy by 2025",
    icon: "🔋",
  },
  {
    id: "plastic",
    value: 2000,
    suffix: " T",
    label: "Virgin Plastic Removed",
    description: "Tonnes of virgin plastic eliminated from packaging since 2021",
    icon: "🚯",
  },
  {
    id: "children",
    value: 5,
    suffix: "L+",
    label: "Children Reached",
    description: "Children impacted through Nestlé Healthy Kids nutrition education",
    icon: "👧",
  },
];

// ── SUSTAINABILITY MILESTONES ────────────────────────────────
export const milestones: Milestone[] = [
  {
    year: "2019",
    title: "Zero Trans Fat Pledge",
    description: "Eliminated trans fats from all Nestlé India products, well ahead of global regulatory timelines.",
    icon: "✅",
    tag: "Nutrition",
  },
  {
    year: "2020",
    title: "Deforestation-Free Supply Chain",
    description: "Committed to 100% traceable palm oil and other agricultural commodities by 2023.",
    icon: "🌱",
    tag: "Environment",
  },
  {
    year: "2021",
    title: "Sustainable Packaging Initiative",
    description: "Launched Project ReLeaf — removing 2,000+ tonnes of virgin plastic from product packaging.",
    icon: "📦",
    tag: "Packaging",
  },
  {
    year: "2022",
    title: "Water Neutrality in Moga",
    description: "Achieved water neutrality at our oldest factory in Moga, Punjab — replenishing more than we use.",
    icon: "💧",
    tag: "Water",
  },
  {
    year: "2023",
    title: "Sanand Plant Goes Green",
    description: "New Sanand facility runs 100% on renewable energy, setting the benchmark for all future plants.",
    icon: "🏭",
    tag: "Renewable",
  },
  {
    year: "2025",
    title: "Net Zero Roadmap Published",
    description: "Published India-specific Net Zero roadmap aligned with Science Based Targets initiative (SBTi).",
    icon: "🎯",
    tag: "Climate",
  },
];

// ── WELLNESS BENEFITS ────────────────────────────────────────
export const wellnessBenefits: WellnessBenefit[] = [
  {
    id: "protein",
    icon: "💪",
    title: "Protein & Strength",
    description:
      "MILO, BOOST, and NESCAFÉ support active lifestyles with high-quality protein and essential amino acids.",
    accentColor: "#D42B2B",
  },
  {
    id: "immunity",
    icon: "🛡️",
    title: "Immunity Building",
    description:
      "Products fortified with Vitamin C, D, Zinc, and Selenium to keep Indian families strong and resilient.",
    accentColor: "#2E6B4E",
  },
  {
    id: "growth",
    icon: "🌱",
    title: "Growth & Development",
    description:
      "CERELAC, NANGROW, and NAN support critical child development with 18–34 essential micronutrients.",
    accentColor: "#C5922A",
  },
  {
    id: "energy",
    icon: "⚡",
    title: "Energy & Focus",
    description:
      "NESCAFÉ and BOOST provide sustainable, science-backed energy for millions of productive Indian mornings.",
    accentColor: "#7C5228",
  },
];

// ── NUTRITION BARS ───────────────────────────────────────────
export const nutritionBars: NutritionBar[] = [
  { label: "Protein",   percentage: 82, color: "#D42B2B" },
  { label: "Immunity",  percentage: 74, color: "#2E6B4E" },
  { label: "Energy",    percentage: 91, color: "#C5922A" },
  { label: "Growth",    percentage: 68, color: "#7C5228" },
];

// ── AI PRODUCT RECOMMENDATIONS ───────────────────────────────
// Mapped by [ageGroup][dietPreference][healthGoal]
export const aiRecommendations: Record<string, ProductRecommendation[]> = {
  // Child + Vegetarian + Immunity
  "child-vegetarian-immunity": [
    { emoji: "🌾", name: "CERELAC Multi-Grain", reason: "18 nutrients, iron-fortified for growing children", tag: "Top Pick", brand: "CERELAC" },
    { emoji: "🥤", name: "MILO with ActiGo", reason: "Vitamins B2, B3, C + Iron for immunity", tag: "Recommended", brand: "MILO" },
    { emoji: "🌱", name: "NANGROW Milk Drink", reason: "34 nutrients including DHA for brain health", tag: "Best Match", brand: "NANGROW" },
  ],
  // Adult + Vegetarian + Energy
  "adult-vegetarian-energy": [
    { emoji: "☕", name: "NESCAFÉ CLASSIC", reason: "Natural caffeine for sustained mental focus", tag: "Top Pick", brand: "NESCAFÉ" },
    { emoji: "⚡", name: "BOOST Sport+", reason: "45 nutrients + 3× stamina formula", tag: "Recommended", brand: "BOOST" },
    { emoji: "🍜", name: "MAGGI Atta Noodles", reason: "Whole grain energy with 10 added nutrients", tag: "Balanced", brand: "MAGGI" },
  ],
  // Adult + Non-veg + Strength
  "adult-non-veg-strength": [
    { emoji: "⚡", name: "BOOST High Protein", reason: "25g protein per serving, ideal post-workout", tag: "Top Pick", brand: "BOOST" },
    { emoji: "☕", name: "NESCAFÉ GOLD", reason: "Premium arabica for pre-workout focus", tag: "Recommended", brand: "NESCAFÉ" },
    { emoji: "🥤", name: "MILO Champions", reason: "Malt + B-vitamins for muscle recovery", tag: "Best Match", brand: "MILO" },
  ],
  // Default fallback
  default: [
    { emoji: "⚡", name: "BOOST Sport Nutrition", reason: "High protein + 23 essential nutrients", tag: "Top Pick", brand: "BOOST" },
    { emoji: "🥤", name: "MILO with ActiGo", reason: "Energy drink for active lifestyles", tag: "Recommended", brand: "MILO" },
    { emoji: "🌾", name: "MAGGI Atta Noodles", reason: "Whole grain nutrition, iron-fortified", tag: "Balanced", brand: "MAGGI" },
  ],
};

// ── FOOTER LINKS ─────────────────────────────────────────────
export const footerLinks = {
  brands: [
    { label: "MAGGI",       href: "/brands/maggi" },
    { label: "KitKat",      href: "/brands/kitkat" },
    { label: "NESCAFÉ",     href: "/brands/nescafe" },
    { label: "MILO",        href: "/brands/milo" },
    { label: "Milkmaid",    href: "/brands/milkmaid" },
    { label: "View All",    href: "/brands" },
  ],
  company: [
    { label: "About Nestlé",         href: "/about" },
    { label: "Investor Relations",   href: "/investors" },
    { label: "Careers",              href: "/careers" },
    { label: "Media Centre",         href: "/media" },
    { label: "Sustainability",       href: "/sustainability" },
    { label: "CSR",                  href: "/csr" },
  ],
  help: [
    { label: "Consumer Care",   href: "/contact" },
    { label: "FAQ",             href: "/faq" },
    { label: "Product Recall",  href: "/recall" },
    { label: "Feedback",        href: "/feedback" },
    { label: "AI Nutrition",    href: "/ai-assistant" },
  ],
};
