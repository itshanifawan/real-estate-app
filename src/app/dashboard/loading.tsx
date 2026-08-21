export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Fake sidebar so the layout doesn't jump once the real page loads */}
      <div className="fixed inset-y-0 left-0 hidden w-64 bg-ink-900 lg:block" />

      <div className="lg:pl-64">
        {/* Fake topbar */}
        <div className="border-b border-gold/15 bg-surface/95 px-4 py-3.5 sm:px-6 sm:py-5 lg:px-10">
          <div className="h-6 w-32 animate-pulse rounded bg-ink-900/[0.08] sm:h-7 sm:w-40" />
        </div>

        <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-10">
          {/* Centered spinner + message */}
          <div className="mb-8 flex flex-col items-center justify-center gap-3 py-10">
            <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-gold/20 border-t-gold" />
            <p className="text-[13px] text-ink-400">Loading your dashboard...</p>
          </div>

          {/* Stat card skeletons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[104px] animate-pulse rounded-key border border-ink-900/[0.06] bg-surface"
              />
            ))}
          </div>

          {/* Chart skeletons */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-5">
            <div className="h-[280px] animate-pulse rounded-key border border-ink-900/[0.06] bg-surface lg:col-span-3" />
            <div className="h-[280px] animate-pulse rounded-key border border-ink-900/[0.06] bg-surface lg:col-span-2" />
          </div>

          {/* List skeletons */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-5">
            <div className="h-[260px] animate-pulse rounded-key border border-ink-900/[0.06] bg-surface lg:col-span-3" />
            <div className="h-[260px] animate-pulse rounded-key border border-ink-900/[0.06] bg-surface lg:col-span-2" />
          </div>
        </main>
      </div>
    </div>
  );
}
