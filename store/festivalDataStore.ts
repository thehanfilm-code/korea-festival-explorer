import { create } from "zustand";
import { FESTIVALS } from "@/data/festivals";
import type { Festival } from "@/types/festival";

export type DataSource = "tour" | "mock" | "idle";

interface FestivalDataState {
  festivals: Festival[];
  loading: boolean;
  error: string | null;
  source: DataSource;
  fetchedAt: number | null;
  fetch: (opts?: { force?: boolean }) => Promise<void>;
}

const STALE_MS = 5 * 60 * 1000;

export const useFestivalDataStore = create<FestivalDataState>((set, get) => ({
  festivals: [],
  loading: false,
  error: null,
  source: "idle",
  fetchedAt: null,
  fetch: async ({ force = false } = {}) => {
    const { loading, fetchedAt } = get();
    if (loading) return;
    if (!force && fetchedAt && Date.now() - fetchedAt < STALE_MS) return;

    set({ loading: true, error: null });

    try {
      const res = await fetch("/api/festivals?maxPages=3&numOfRows=100", {
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? `HTTP ${res.status}`);
      }
      const list: Festival[] = Array.isArray(json.festivals)
        ? json.festivals
        : [];

      if (list.length === 0) {
        set({
          festivals: FESTIVALS,
          loading: false,
          source: "mock",
          error: "TourAPI가 빈 응답을 반환했습니다.",
          fetchedAt: Date.now(),
        });
        return;
      }

      set({
        festivals: list,
        loading: false,
        source: "tour",
        error: null,
        fetchedAt: Date.now(),
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      set({
        festivals: FESTIVALS,
        loading: false,
        source: "mock",
        error: message,
        fetchedAt: Date.now(),
      });
    }
  },
}));
