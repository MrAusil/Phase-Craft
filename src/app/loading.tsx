// ============================================================
// LOADING — Page-level skeleton while RSC hydrates
// ============================================================

export default function Loading() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {/* Animated logo */}
        <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center
                        font-display font-bold text-3xl text-white
                        animate-pulse">
          N
        </div>
        {/* Loading bar */}
        <div className="w-40 h-1 bg-cream-dark rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-red rounded-full"
            style={{
              animation: "loading-bar 1.5s ease-in-out infinite",
              width: "40%",
            }}
          />
        </div>
        <p className="text-[13px] text-mist font-medium">Loading...</p>
      </div>

      <style jsx>{`
        @keyframes loading-bar {
          0%   { transform: translateX(-200%); }
          100% { transform: translateX(400%); }
        }
      `}</style>
    </div>
  );
}
