"use client";

import type { Festival } from "@/types/festival";
import { groupByYearMonth } from "@/lib/status";
import { FestivalCard } from "./FestivalCard";

export function PastFestivalGroups({ festivals }: { festivals: Festival[] }) {
  const groups = groupByYearMonth(festivals);

  if (groups.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white py-16 text-center ring-1 ring-slate-100">
        <span className="text-4xl">🗓️</span>
        <p className="font-semibold text-slate-800">지난 축제가 없어요</p>
        <p className="text-sm text-slate-500">필터 조건을 조정해 보세요</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <section key={g.key}>
          <header className="mb-3 flex items-baseline justify-between border-b border-slate-100 pb-2">
            <h2 className="text-base font-semibold text-slate-900">
              {g.label}
            </h2>
            <span className="text-xs text-slate-500">{g.items.length}개</span>
          </header>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((f) => (
              <FestivalCard key={f.id} festival={f} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
