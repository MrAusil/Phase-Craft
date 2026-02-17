# 🏆 Nestlé India — Premium Frontend Redesign

> **"Good Food, Good Life for Every Indian Family"**
> A hackathon-winning, production-grade frontend redesign of [nestle.in](https://www.nestle.in)
> Built with AI-accelerated development following enterprise-grade design systems.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

> **Requires:** Node.js 18+ and npm 9+

---

## 🏗️ Project Architecture

```
nestle-india/
├── src/
│   ├── app/                        # Next.js App Router pages
│   │   ├── layout.tsx              # Root layout (nav + footer + metadata)
│   │   ├── page.tsx                # Homepage (all sections assembled)
│   │   ├── loading.tsx             # Page-level loading skeleton
│   │   ├── not-found.tsx           # 404 page
│   │   ├── brands/
│   │   │   └── page.tsx            # Brands listing + filter
│   │   ├── nutrition/
│   │   │   └── page.tsx            # Nutrition educational content
│   │   ├── sustainability/
│   │   │   └── page.tsx            # Sustainability storytelling
│   │   └── ai-assistant/
│   │       └── page.tsx            # Full AI Nutrition chatbot page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky nav: transparent → frosted glass
│   │   │   └── Footer.tsx          # 4-column footer with social links
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx     # Full-viewport hero with gradient mesh
│   │   │   ├── HomeSections.tsx    # TrustBar, Brands, Wellness, Sustain, Stories
│   │   │   └── AISection.tsx       # AI chat widget (homepage + full page)
│   │   ├── shared/
│   │   │   └── index.tsx           # SectionHeader, Tag, AnimatedCounter, Reveal
│   │   └── ui/                     # (reserved for additional UI primitives)
│   │
│   ├── data/
│   │   └── index.ts                # All mock data (brands, stories, stats, etc.)
│   │
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces for all data models
│   │
│   ├── lib/
│   │   └── utils.ts                # cn(), Framer Motion variants, helpers
│   │
│   └── styles/
│       └── globals.css             # Design system: CSS vars, Tailwind layers, animations
│
├── public/                         # Static assets
├── tailwind.config.ts              # Full design system tokens
├── next.config.ts                  # Next.js config (image optimization, etc.)
├── tsconfig.json                   # TypeScript strict config
└── package.json                    # Dependencies
```

---

## 🎨 Design System

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| `cream` | `#FAF7F2` | Page backgrounds |
| `charcoal` | `#1E1E1E` | Dark sections, nav |
| `brand-red` | `#D42B2B` | Heritage accent, CTAs |
| `brand-green` | `#2E6B4E` | Sustainability, AI |
| `brand-brown` | `#7C5228` | Trust, dairy |
| `brand-gold` | `#C5922A` | Premium, confectionery |

### Typography
- **Display:** `Playfair Display` — editorial, premium, warm
- **Body:** `DM Sans` — humanist, legible, modern
- **Mono:** `DM Mono` — code elements, data

### Spacing System
- Sections: `96px` (desktop) / `64px` (mobile)
- Cards: `16px` border-radius
- Buttons: `pill` (999px border-radius)

---

## 🧩 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14.x | App Router, SSG/SSR |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 3.x | Design tokens, utilities |
| **Framer Motion** | 11.x | Page transitions, micro-interactions |
| **Lucide React** | 0.417 | Icon system |
| **DM Sans / Playfair Display** | Google Fonts | Typography |

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, brands, AI, wellness, sustainability, stories |
| `/brands` | Filterable brand grid with search |
| `/nutrition` | Educational nutrition content by life stage |
| `/sustainability` | Sustainability story, milestones, commitments |
| `/ai-assistant` | Full-page AI NutriBot conversational UI |

---

## ✨ Key Features

### 🤖 AI Nutrition Assistant (NutriBot)
- Multi-step conversational UI
- Chip-based quick replies
- Typing indicators
- Personalised product recommendations
- Clearly labelled as "Concept Demo"

### 🏷️ Brand Ecosystem
- 14 Nestlé India brands with full data
- Live category filter + search
- Smooth Framer Motion layout animations

### 📊 Sustainability Section
- Animated counters (scroll-triggered, ease-out-quart)
- Milestone timeline
- Progress bars with real targets

### 🎬 Animations
- Hero: fade + slide on load
- All sections: scroll-triggered reveal (Framer Motion + IntersectionObserver)
- Cards: spring hover elevation
- Numbers: animated counter on viewport entry
- Navigation: smooth scroll + active state tracking
- Trust bar: infinite marquee

### ♿ Accessibility
- Semantic HTML throughout
- ARIA labels on all interactive elements
- `role="list"`, `role="listitem"`, `role="dialog"` where appropriate
- Focus-visible styles
- Screen-reader-friendly animated counters

---

## 🏆 Hackathon Pitch

> *"This frontend was built using AI-accelerated development while following
> enterprise-grade design systems — combining the design thinking of a global
> FMCG brand with the speed of modern AI tooling."*

**What makes it stand out:**
1. **Premium design system** — custom Tailwind tokens, editorial typography, warm palette
2. **AI innovation** — fully functional simulated conversational AI flow
3. **Real data depth** — 14 brands, 6 sustainability stats, 6 milestones, multiple stories
4. **Accessibility-first** — proper ARIA, semantic HTML, focus management
5. **Production-ready structure** — scalable folder architecture, TypeScript, reusable components

---

## 📦 Scripts

```bash
npm run dev        # Start development server
npm run build      # Production build
npm run start      # Start production server
npm run lint       # ESLint check
npm run type-check # TypeScript check (no emit)
```

---

*Made with ❤️ for Nestlé India — Good Food, Good Life*
