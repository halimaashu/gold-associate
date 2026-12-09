export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 md:py-10"
    >
      <span className="sr-only">Loading...</span>

      {/* Brand + spinner */}
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-6 w-6 animate-spin rounded-full border-[3px] border-[#e32026]/20 border-t-[#e32026]"
        />
        <p className="font-[family-name:var(--font-nunito)] text-lg font-extrabold text-gray-900">
          <span className="text-[#e32026]">GOLD</span> Associate
        </p>
      </div>

      {/* Header skeleton */}
      <div className="h-32 animate-pulse rounded-3xl bg-[#fff6f6]" />

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-gray-100" />
        ))}
      </div>

      {/* Charts skeleton */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="h-72 animate-pulse rounded-2xl bg-gray-100 lg:col-span-3" />
        <div className="h-72 animate-pulse rounded-2xl bg-gray-100 lg:col-span-2" />
      </div>
    </main>
  );
}