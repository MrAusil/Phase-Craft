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
          <div className="h-full bg-brand-red rounded-full w-[40%] animate-loading-bar" />
        </div>
        <p className="text-[13px] text-mist font-medium">Loading...</p>
      </div>


    </div>
  );
}
