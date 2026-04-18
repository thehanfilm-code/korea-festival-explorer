"use client";

import { useState } from "react";
import {
  CATEGORY_EMOJI,
  CATEGORY_LABEL,
  REGIONS,
  type Category,
} from "@/types/festival";
import { useFilterStore } from "@/store/filterStore";

const CATEGORIES: Category[] = [
  "food",
  "culture",
  "nature",
  "tradition",
  "music",
  "etc",
];

export function FilterPanel() {
  const {
    region,
    categories,
    startDate,
    endDate,
    setRegion,
    toggleCategory,
    setDateRange,
    reset,
  } = useFilterStore();
  const [open, setOpen] = useState(false);

  const active =
    region !== "전체" ||
    categories.length > 0 ||
    Boolean(startDate) ||
    Boolean(endDate);

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-800"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
          필터
          {active && (
            <span className="rounded-full bg-brand-500 px-2 py-0.5 text-xs font-semibold text-white">
              ON
            </span>
          )}
          <svg
            className={`transition ${open ? "rotate-180" : ""}`}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={!active}
          className="rounded-full px-3 py-1 text-xs text-slate-500 transition hover:bg-slate-100 disabled:opacity-40"
        >
          초기화
        </button>
      </div>

      {open && (
        <div className="mt-4 space-y-5 animate-fade-in">
          <section>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              지역
            </h4>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => {
                const on = region === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`rounded-full border px-3 py-1 text-sm transition ${
                      on
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-brand-300"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              카테고리
            </h4>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const on = categories.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCategory(c)}
                    className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition ${
                      on
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-brand-300"
                    }`}
                  >
                    <span>{CATEGORY_EMOJI[c]}</span>
                    <span>{CATEGORY_LABEL[c]}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              날짜
            </h4>
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setDateRange(e.target.value, endDate)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
              <span className="text-slate-400">~</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setDateRange(startDate, e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
