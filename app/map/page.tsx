"use client";

import { useMemo } from "react";
import { FilterPanel } from "@/components/FilterPanel";
import { KakaoMap } from "@/components/KakaoMap";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { ViewToggle } from "@/components/ViewToggle";
import { useFestivals } from "@/hooks/useFestivals";
import { useFilteredFestivals } from "@/hooks/useFilteredFestivals";
import { splitByStatus } from "@/lib/status";

export default function MapPage() {
  const { festivals, loading, error, source } = useFestivals();
  const current = useMemo(() => {
    const grouped = splitByStatus(festivals);
    return [...grouped.ongoing, ...grouped.upcoming];
  }, [festivals]);

  const filtered = useFilteredFestivals(current);
  const mappable = filtered.filter(
    (f) => Number.isFinite(f.lat) && Number.isFinite(f.lng),
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <ViewToggle />
        <span className="text-sm text-slate-500">
          지도에 <b className="text-slate-800">{mappable.length}</b>개 표시
          {filtered.length !== mappable.length && (
            <span className="ml-1 text-xs text-slate-400">
              (좌표 없음 {filtered.length - mappable.length}개 제외)
            </span>
          )}
        </span>
      </div>

      <DataSourceBanner source={source} error={error} />

      <FilterPanel />

      {loading ? (
        <LoadingSpinner label="TourAPI 지도 데이터 불러오는 중..." />
      ) : (
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-slate-100">
          <div className="h-[70vh] min-h-[420px] w-full">
            <KakaoMap festivals={mappable} />
          </div>
        </div>
      )}

      <p className="text-xs text-slate-500">
        마커를 클릭하면 축제 정보를 볼 수 있어요. 현재 진행중/예정 축제만 표시됩니다.
      </p>
    </div>
  );
}
