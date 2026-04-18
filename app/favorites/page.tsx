"use client";

import Link from "next/link";
import { FESTIVALS } from "@/data/festivals";
import { FestivalCard } from "@/components/FestivalCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useFestivals } from "@/hooks/useFestivals";
import { useHydratedFavorites } from "@/hooks/useHydratedFavorites";

export default function FavoritesPage() {
  const { ids, hydrated } = useHydratedFavorites();
  const { festivals, loading } = useFestivals();

  const pool = festivals.length > 0 ? festivals : FESTIVALS;
  const mockMap = new Map(FESTIVALS.map((f) => [f.id, f]));
  const poolMap = new Map(pool.map((f) => [f.id, f]));
  const saved = ids
    .map((id) => poolMap.get(id) ?? mockMap.get(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div className="space-y-5">
      <header className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <span>❤️</span> 내 즐겨찾기
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          마음에 드는 축제를 저장해 두었다가 일정을 세워보세요.
        </p>
      </header>

      {!hydrated || loading ? (
        <LoadingSpinner label="즐겨찾기 불러오는 중..." />
      ) : saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-white py-16 text-center ring-1 ring-slate-100">
          <span className="text-4xl">💝</span>
          <p className="font-semibold text-slate-800">
            아직 저장한 축제가 없어요
          </p>
          <p className="text-sm text-slate-500">
            축제 카드의 하트 버튼을 눌러 저장해 보세요.
          </p>
          <Link
            href="/"
            className="mt-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
          >
            축제 탐색하기
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((f) => (
            <FestivalCard key={f.id} festival={f} />
          ))}
        </div>
      )}
    </div>
  );
}
