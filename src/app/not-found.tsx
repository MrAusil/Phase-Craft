// ============================================================
// 404 NOT FOUND PAGE
// ============================================================

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center px-6"
         style={{
           background: `
             radial-gradient(ellipse 60% 60% at 50% 40%, rgba(212,43,43,0.12) 0%, transparent 60%),
             linear-gradient(160deg, #1A1A1A 0%, #2D2020 100%)
           `
         }}>
      <div className="text-center">
        <div className="font-display text-[120px] font-bold text-white/10 leading-none mb-6">404</div>
        <div className="text-6xl mb-6">🍜</div>
        <h1 className="font-display text-3xl font-bold text-white mb-3">
          Oops! This page went missing.
        </h1>
        <p className="text-white/50 text-[16px] mb-10 max-w-sm mx-auto">
          Looks like this page took a 2-minute break. Let's get you back to something delicious.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                       bg-brand-red text-white font-semibold text-sm
                       hover:bg-brand-red-muted hover:-translate-y-0.5 transition-all"
          >
            <Home size={15} /> Back to Home
          </Link>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full
                       bg-white/10 border border-white/20 text-white/80 text-sm font-medium
                       hover:bg-white/[0.15] hover:-translate-y-0.5 transition-all"
          >
            <ArrowLeft size={15} /> View Brands
          </Link>
        </div>
      </div>
    </div>
  );
}
