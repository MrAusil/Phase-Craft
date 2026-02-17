import type { Config } from "tailwindcss";

// ============================================================
// NESTLÉ INDIA — TAILWIND DESIGN SYSTEM
// Warm, human-centered brand palette with editorial typography
// ============================================================
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── BRAND COLORS ──────────────────────────────────────
      colors: {
        cream: {
          DEFAULT: "#FAF7F2",
          dark: "#F2EDE4",
          muted: "#E8E3DA",
        },
        brand: {
          red: "#D42B2B",
          "red-muted": "#B82525",
          "red-light": "#FCEAEA",
          green: "#2E6B4E",
          "green-muted": "#3D8B64",
          "green-light": "#EBF5EF",
          brown: "#7C5228",
          "brown-light": "#F5EEE6",
          gold: "#C5922A",
          "gold-light": "#FBF4E8",
        },
        charcoal: "#1E1E1E",
        ink: "#2D2D2D",
        mist: "#6B7280",
        cloud: "#E8E4DF",
      },

      // ── TYPOGRAPHY ────────────────────────────────────────
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },

      // ── FONT SIZES — fluid scale ──────────────────────────
      fontSize: {
        "display-2xl": ["clamp(48px,7vw,88px)", { lineHeight: "1.06", letterSpacing: "-2px" }],
        "display-xl": ["clamp(36px,5vw,64px)", { lineHeight: "1.12", letterSpacing: "-1px" }],
        "display-lg": ["clamp(28px,4vw,48px)", { lineHeight: "1.18", letterSpacing: "-0.5px" }],
        "display-md": ["clamp(22px,3vw,36px)", { lineHeight: "1.22", letterSpacing: "-0.3px" }],
      },

      // ── BORDER RADIUS ─────────────────────────────────────
      borderRadius: {
        card: "16px",
        pill: "999px",
        xl2: "20px",
        xl3: "24px",
      },

      // ── BOX SHADOWS ───────────────────────────────────────
      boxShadow: {
        card: "0 2px 8px rgba(30,30,30,0.06)",
        "card-hover": "0 24px 64px rgba(30,30,30,0.14)",
        hero: "0 40px 120px rgba(30,30,30,0.18)",
        "red-glow": "0 8px 24px rgba(212,43,43,0.35)",
        "red-glow-hover": "0 16px 40px rgba(212,43,43,0.45)",
        "green-glow": "0 8px 24px rgba(46,107,78,0.35)",
      },

      // ── ANIMATIONS ────────────────────────────────────────
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(20px,-20px) scale(1.03)" },
          "66%": { transform: "translate(-15px,15px) scale(0.97)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulse: {
          "0%, 100%": { boxShadow: "0 0 0 3px rgba(212,43,43,0.3)" },
          "50%": { boxShadow: "0 0 0 6px rgba(212,43,43,0.1)" },
        },
        typing: {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-6px)", opacity: "1" },
        },
        scrollDown: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top", opacity: "0" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top", opacity: "1" },
          "51%": { transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom", opacity: "0" },
        },
        "loading-bar": {
          "0%": { transform: "translateX(-200%)" },
          "100%": { transform: "translateX(400%)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-2": "float 8s ease-in-out -3s infinite",
        "float-3": "float 8s ease-in-out -5s infinite",
        marquee: "marquee 32s linear infinite",
        pulse: "pulse 2s ease-in-out infinite",
        "typing-1": "typing 1.2s ease-in-out infinite",
        "typing-2": "typing 1.2s ease-in-out 0.2s infinite",
        "typing-3": "typing 1.2s ease-in-out 0.4s infinite",
        "scroll-down": "scrollDown 1.5s ease-in-out infinite",
        "loading-bar": "loading-bar 1.5s ease-in-out infinite",
      },

      // ── SPACING ───────────────────────────────────────────
      spacing: {
        section: "96px",
        "section-sm": "64px",
        "18": "4.5rem",
        "22": "5.5rem",
      },

      // ── TRANSITIONS ───────────────────────────────────────
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      // ── BACKGROUND IMAGES ─────────────────────────────────
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
        "hero-gradient": "linear-gradient(160deg, #1A1A1A 0%, #2D2020 40%, #1A2820 100%)",
        "sustain-gradient": "linear-gradient(160deg, #0A1E14 0%, #0F2B1B 50%, #0A1A0A 100%)",
        "ai-gradient": "linear-gradient(160deg, #0F1F17 0%, #1A1A1A 50%, #1A0F0F 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
