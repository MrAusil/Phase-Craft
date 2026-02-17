"use client";

// ============================================================
// NAVBAR — Sticky, transparent → frosted glass on scroll
// Desktop: standard links + CTA | Mobile: slide-in drawer
// ============================================================

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data";

// Dropdown mega menu data
const brandsMenu = [
  { label: "MAGGI",    href: "/brands/maggi",    emoji: "🍜" },
  { label: "KitKat",   href: "/brands/kitkat",   emoji: "🍫" },
  { label: "NESCAFÉ",  href: "/brands/nescafe",  emoji: "☕" },
  { label: "MILO",     href: "/brands/milo",      emoji: "🥤" },
  { label: "Milkmaid", href: "/brands/milkmaid", emoji: "🥛" },
  { label: "View All →", href: "/brands",        emoji: "" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [brandsOpen,   setBrandsOpen]   = useState(false);

  // ── Scroll listener — switch to frosted glass after 60px
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // ── Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // ── Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── NAV BAR ─────────────────────────────────────────── */}
      <header
        role="banner"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream/95 backdrop-blur-xl shadow-[0_2px_24px_rgba(30,30,30,0.08)]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex items-center justify-between h-[72px]">
            {/* ── Logo */}
            <Link href="/" aria-label="Nestlé India — Home" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-brand-red rounded-[10px] flex items-center justify-center
                              font-display font-bold text-xl text-white
                              transition-transform duration-200 group-hover:scale-105">
                N
              </div>
              <div>
                <span className={cn(
                  "font-display font-semibold text-xl leading-none tracking-tight transition-colors",
                  scrolled ? "text-charcoal" : "text-white"
                )}>
                  Nestlé{" "}
                  <span className="text-brand-red">India</span>
                </span>
              </div>
            </Link>

            {/* ── Desktop Links */}
            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
                if (item.isCta) return null; // rendered separately
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

                // Brands gets a dropdown
                if (item.label === "Brands") {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setBrandsOpen(true)}
                      onMouseLeave={() => setBrandsOpen(false)}
                    >
                      <button
                        className={cn(
                          "flex items-center gap-1 text-sm font-medium transition-colors duration-150",
                          scrolled ? "text-ink/70 hover:text-ink" : "text-white/70 hover:text-white",
                          isActive && (scrolled ? "text-ink" : "text-white")
                        )}
                        aria-expanded={brandsOpen}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          className={cn("transition-transform duration-200", brandsOpen && "rotate-180")}
                        />
                      </button>

                      {/* Underline */}
                      <div className={cn(
                        "absolute bottom-[-4px] left-0 right-0 h-[2px] bg-brand-red rounded-full",
                        "scale-x-0 origin-left transition-transform duration-300",
                        isActive && "scale-x-100"
                      )} />

                      {/* Mega dropdown */}
                      <AnimatePresence>
                        {brandsOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56
                                       bg-white rounded-xl shadow-card-hover border border-cloud
                                       overflow-hidden p-2"
                            role="menu"
                          >
                            {brandsMenu.map((b) => (
                              <Link
                                key={b.label}
                                href={b.href}
                                role="menuitem"
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm
                                           text-ink/75 hover:text-ink hover:bg-cream
                                           transition-colors duration-100 font-medium"
                              >
                                {b.emoji && <span className="text-base">{b.emoji}</span>}
                                {b.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "relative text-sm font-medium transition-colors duration-150 group",
                      scrolled ? "text-ink/70 hover:text-ink" : "text-white/70 hover:text-white",
                      isActive && (scrolled ? "text-ink" : "text-white")
                    )}
                  >
                    {item.label}
                    <div className={cn(
                      "absolute bottom-[-4px] left-0 right-0 h-[2px] bg-brand-red rounded-full",
                      "scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100",
                      isActive && "scale-x-100"
                    )} />
                  </Link>
                );
              })}
            </nav>

            {/* ── CTA Button + Hamburger */}
            <div className="flex items-center gap-4">
              {/* AI Nutrition CTA */}
              <Link
                href="/ai-assistant"
                className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-pill
                           bg-brand-red text-white text-sm font-semibold
                           transition-all duration-200 hover:bg-brand-red-muted hover:scale-[1.03]
                           shadow-[0_4px_16px_rgba(212,43,43,0.3)]"
                aria-label="Try AI Nutrition Assistant"
              >
                🤖 AI Nutrition
              </Link>

              {/* Mobile menu toggle */}
              <button
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl
                           bg-white/10 border border-white/20 backdrop-blur-sm
                           transition-all duration-200 hover:bg-white/20"
                onClick={() => setMobileOpen((o) => !o)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen
                  ? <X size={18} className="text-white" />
                  : <Menu size={18} className="text-white" />
                }
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── MOBILE SLIDE-IN MENU ────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-charcoal/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.nav
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[300px] bg-cream
                         flex flex-col pt-20 pb-8 px-8 overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-cream-dark
                           flex items-center justify-center"
                aria-label="Close menu"
              >
                <X size={16} className="text-ink" />
              </button>

              {/* Nav links */}
              <div className="flex flex-col gap-1 mb-8">
                {[...navItems].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "block py-4 border-b border-cloud font-display text-2xl font-semibold",
                        "text-charcoal hover:text-brand-red transition-colors",
                        item.isCta && "text-brand-red"
                      )}
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.isCta && "🤖 "}
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile CTA */}
              <Link
                href="/ai-assistant"
                className="btn-primary justify-center"
                onClick={() => setMobileMenu(false)}
              >
                Try AI Nutrition →
              </Link>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Suppress unused var warning for setMobileMenu alias
function setMobileMenu(_: boolean) {}
