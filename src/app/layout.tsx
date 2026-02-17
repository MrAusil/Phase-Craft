// ============================================================
// ROOT LAYOUT — Next.js App Router
// Wraps every page with nav, footer, and global providers
// ============================================================

import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// ── FONTS ────────────────────────────────────────────────────
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// ── METADATA ─────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Nestlé India — Good Food, Good Life",
    template: "%s | Nestlé India",
  },
  description:
    "Over 112 years of nourishing Indian families. Discover Nestlé India's brands, nutrition science, AI-powered wellness tools, and sustainability commitments.",
  keywords: [
    "Nestlé India",
    "MAGGI",
    "KitKat",
    "NESCAFÉ",
    "nutrition",
    "sustainability",
    "FMCG India",
  ],
  metadataBase: new URL("https://www.nestle.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.nestle.in",
    siteName: "Nestlé India",
    title: "Nestlé India — Good Food, Good Life",
    description:
      "Discover Nestlé India's portfolio of beloved brands, from MAGGI to NESCAFÉ — nourishing Indian families for over a century.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Nestlé India" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nestlé India — Good Food, Good Life",
    description: "Discover MAGGI, KitKat, NESCAFÉ & more — 112 years of trusted nutrition.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D42B2B",
};

// ── LAYOUT ───────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-body bg-cream text-ink antialiased overflow-x-hidden">
        {/* ── Navigation (sticky, transparent → frosted on scroll) */}
        <Navbar />

        {/* ── Page content */}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        {/* ── Footer */}
        <Footer />
      </body>
    </html>
  );
}
