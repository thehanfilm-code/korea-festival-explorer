"use client";

import { useMemo } from "react";
import { FESTIVALS } from "@/data/festivals";
import { useFilterStore } from "@/store/filterStore";
import type { Festival } from "@/types/festival";

function overlaps(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string,
): boolean {
  return !(aEnd < bStart || aStart > bEnd);
}

export function useFilteredFestivals(source: Festival[] = FESTIVALS) {
  const { query, region, categories, startDate, endDate } = useFilterStore();

  return useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((f) => {
      if (region !== "전체" && f.region !== region) return false;
      if (categories.length > 0 && !categories.includes(f.category))
        return false;
      if (startDate && endDate) {
        if (!overlaps(f.startDate, f.endDate, startDate, endDate)) return false;
      } else if (startDate && f.endDate < startDate) {
        return false;
      } else if (endDate && f.startDate > endDate) {
        return false;
      }
      if (q) {
        const hay =
          `${f.name} ${f.region} ${f.address} ${f.description} ${(f.tags ?? []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [source, query, region, categories, startDate, endDate]);
}
