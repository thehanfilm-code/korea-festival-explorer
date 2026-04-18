"use client";

import type { FestivalStatus } from "@/lib/status";

const TABS: { value: FestivalStatus; label: string; emoji: string }[] = [
  { value: "ongoing", label: "진행중", emoji: "🔥" },
  { value: "upcoming", label: "예정", emoji: "⏳" },
  { value: "past", label: "지난 축제", emoji: "📚" },
];

export function StatusTabs({
  value,
  onChange,
  counts,
}: {
  value: FestivalStatus;
  onChange: (v: FestivalStatus) => void;
  counts?: Record<FestivalStatus, number>;
}) {
  return (
    <div className="flex gap-1 rounded-2xl bg-slate-100 p-1">
      {TABS.map((t) => {
        const on = value === t.value;
        return (
          <button
            key={t.value}
            type="button"
            onClick={() => onChange(t.value)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition ${
              on
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span aria-hidden>{t.emoji}</span>
            <span>{t.label}</span>
            {counts && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  on
                    ? "bg-brand-100 text-brand-700"
                    : "bg-slate-200 text-slate-600"
                }`}
              >
                {counts[t.value]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
