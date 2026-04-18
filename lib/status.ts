import type { Festival } from "@/types/festival";

export type FestivalStatus = "ongoing" | "upcoming" | "past";

export function todayIso(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayYmd(d: Date = new Date()): string {
  return todayIso(d).replace(/-/g, "");
}

export function getFestivalStatus(
  f: Festival,
  today: string = todayIso(),
): FestivalStatus {
  const start = f.startDate || f.endDate;
  const end = f.endDate || f.startDate;
  if (!start || !end) return "upcoming";
  if (start <= today && today <= end) return "ongoing";
  if (start > today) return "upcoming";
  return "past";
}

export function groupByYearMonth(
  festivals: Festival[],
): Array<{ key: string; label: string; items: Festival[] }> {
  const map = new Map<string, Festival[]>();
  for (const f of festivals) {
    const d = f.endDate || f.startDate;
    if (!d) continue;
    const ym = d.slice(0, 7);
    if (!map.has(ym)) map.set(ym, []);
    map.get(ym)!.push(f);
  }
  return Array.from(map.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, items]) => {
      const [y, m] = key.split("-");
      return {
        key,
        label: `${y}년 ${Number(m)}월`,
        items: items.sort((a, b) => b.startDate.localeCompare(a.startDate)),
      };
    });
}

export function splitByStatus(festivals: Festival[], today: string = todayIso()) {
  const groups: Record<FestivalStatus, Festival[]> = {
    ongoing: [],
    upcoming: [],
    past: [],
  };
  for (const f of festivals) groups[getFestivalStatus(f, today)].push(f);
  groups.ongoing.sort((a, b) => a.endDate.localeCompare(b.endDate));
  groups.upcoming.sort((a, b) => a.startDate.localeCompare(b.startDate));
  groups.past.sort((a, b) => b.endDate.localeCompare(a.endDate));
  return groups;
}
