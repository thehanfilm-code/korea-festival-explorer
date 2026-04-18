"use client";

import { useMemo, useState } from "react";
import { FilterPanel } from "@/components/FilterPanel";
import { FestivalList } from "@/components/FestivalList";
import { PastFestivalGroups } from "@/components/PastFestivalGroups";
import { StatusTabs } from "@/components/StatusTabs";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { ViewToggle } from "@/components/ViewToggle";
import { useFestivals } from "@/hooks/useFestivals";
import { useFilteredFestivals } from "@/hooks/useFilteredFestivals";
import { splitByStatus, type FestivalStatus } from "@/lib/status";

export default function HomePage() {
  const { festivals, loading, error, source } = useFestivals();
  const [status, setStatus] = useState<FestivalStatus>("ongoing");

  const grouped = useMemo(() => splitByStatus(festivals), [festivals]);
  const counts = {
    ongoing: grouped.ongoing.length,
    upcoming: grouped.upcoming.length,
    past: grouped.past.length,
  };

  const filtered = useFilteredFestivals(grouped[status]);

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 p-6 text-white shadow-sm">
        <p className="text-sm opacity-90">KOREA FESTIVAL EXPLORER</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
          전국의 축제를 한눈에
        </h1>
        <p className="mt-2 text-sm opacity-90 sm:text-base">
          한국관광공사 TourAPI 기반 · 지역·날짜·카테고리로 찾고 지도에서 확인
        </p>
      </section>

      <DataSourceBanner source={source} error={error} />

      <div className="flex items-center justify-between gap-3">
        <ViewToggle />
        <span className="text-sm text-slate-500">
          총 <b className="text-slate-800">{festivals.length}</b>개 수집 · 표시{" "}
          <b className="text-slate-800">{filtered.length}</b>
        </span>
      </div>

      <StatusTabs value={status} onChange={setStatus} counts={counts} />

      <FilterPanel />

      {loading ? (
        <LoadingSpinner />
      ) : status === "past" ? (
        <PastFestivalGroups festivals={filtered} />
      ) : (
        <FestivalList festivals={filtered} />
      )}
    </div>
  );
}
