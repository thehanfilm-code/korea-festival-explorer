export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <div className="aspect-[4/3] skeleton-bg" />
      <div className="space-y-2 p-4">
        <div className="h-4 w-3/4 skeleton-bg rounded" />
        <div className="h-3 w-1/2 skeleton-bg rounded" />
        <div className="h-3 w-2/3 skeleton-bg rounded" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
