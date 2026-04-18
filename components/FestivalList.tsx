"use client";

import type { Festival } from "@/types/festival";
import { FestivalCard } from "./FestivalCard";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";

export function FestivalList({ festivals }: { festivals: Festival[] }) {
  const { visible, sentinelRef, hasMore } = useInfiniteScroll({
    pageSize: 9,
    total: festivals.length,
  });

  if (festivals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white py-16 text-center ring-1 ring-slate-100">
        <span className="text-4xl">🗺️</span>
        <p className="font-semibold text-slate-800">일치하는 축제가 없어요</p>
        <p className="text-sm text-slate-500">
          필터를 조정하거나 검색어를 바꿔보세요
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
        {festivals.slice(0, visible).map((f) => (
          <FestivalCard key={f.id} festival={f} />
        ))}
      </div>
      {hasMore && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-8 text-sm text-slate-400"
        >
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            더 불러오는 중...
          </span>
        </div>
      )}
    </>
  );
}
