export function LoadingSpinner({
  label = "TourAPI에서 축제 정보를 불러오는 중...",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-12 text-sm text-slate-500 ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      <span>{label}</span>
    </div>
  );
}
