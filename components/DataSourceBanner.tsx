import type { DataSource } from "@/store/festivalDataStore";

export function DataSourceBanner({
  source,
  error,
}: {
  source: DataSource;
  error: string | null;
}) {
  if (source === "tour") {
    return (
      <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700 ring-1 ring-emerald-100">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span className="font-medium">한국관광공사 TourAPI 실시간 데이터</span>
      </div>
    );
  }
  if (source === "mock") {
    return (
      <div className="flex items-start gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800 ring-1 ring-amber-100">
        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
        <div>
          <div className="font-medium">샘플 데이터로 표시 중</div>
          {error && (
            <div className="mt-0.5 line-clamp-2 text-amber-700/80">
              TourAPI 호출 실패: {error}
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
}
