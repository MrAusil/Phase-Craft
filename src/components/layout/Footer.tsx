// ============================================================
// FOOTER — Dark charcoal, 4-column grid, social links
// ============================================================

import Link from "next/link";
import { Instagram, Twitter, Youtube, Linkedin, Facebook } from "lucide-react";
import { footerLinks } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-8" role="contentinfo">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* ── MAIN GRID ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo mark */}
            <div className="w-12 h-12 bg-brand-red rounded-[10px] flex items-center justify-center
                            font-display font-bold text-2xl text-white mb-5">
              N
            </div>

            <div className="font-display text-2xl font-semibold text-white mb-3">
              Nestlé <span className="text-brand-red">India</span>
            </div>

            <p className="text-white/45 text-sm leading-relaxed mb-6 max-w-[240px]">
              Good food, good life — a promise we&apos;ve kept for over a century
              to families across every corner of India.
            </p>

            {/* Social links */}
            <div className="flex gap-2.5" aria-label="Social media links">
              {[
                { Icon: Facebook,  href: "https://facebook.com/NestleIndia",   label: "Facebook"  },
                { Icon: Instagram, href: "https://instagram.com/NestleIndia",  label: "Instagram" },
                { Icon: Twitter,   href: "https://twitter.com/NestleIndia",    label: "Twitter/X" },
                { Icon: Youtube,   href: "https://youtube.com/@NestleIndia",   label: "YouTube"   },
                { Icon: Linkedin,  href: "https://linkedin.com/company/nestle", label: "LinkedIn"  },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-[10px]
                             bg-white/6 border border-white/10 text-white/55
                             transition-all duration-200 hover:bg-white/12 hover:text-white hover:scale-110"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Our Brands */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-white/35 mb-5">
              Our Brands
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.brands.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-all duration-150
                               hover:text-white hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-white/35 mb-5">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-all duration-150
                               hover:text-white hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-white/35 mb-5">
              Help & Support
            </h3>
            <ul className="flex flex-col gap-3">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-all duration-150
                               hover:text-white hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Certifications */}
            <div className="mt-8">
              <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-white/35 mb-3">
                Certified By
              </h3>
              <div className="flex flex-wrap gap-2">
                {["ISO 22000", "FSSC", "FSSAI"].map((cert) => (
                  <span
                    key={cert}
                    className="text-[10px] font-semibold px-2.5 py-1 rounded-full
                               bg-white/6 border border-white/10 text-white/45 tracking-wide"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── DIVIDER ───────────────────────────────────────── */}
        <div className="border-t border-white/6 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-xs text-white/35">
              © {new Date().getFullYear()} Nestlé India Limited. All rights reserved.
              CIN: L15202HR1959FLC008694
            </p>

            <nav className="flex flex-wrap justify-center gap-5" aria-label="Legal links">
              {["Privacy Policy", "Terms of Use", "Cookie Settings", "Accessibility"].map((label) => (
                <Link
                  key={label}
                  href="#"
                  className="text-xs text-white/35 hover:text-white/70 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

      </div>
    </footer>
  );
}
