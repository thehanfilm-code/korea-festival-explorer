import { create } from "zustand";
import type { Category, Region } from "@/types/festival";

interface FilterState {
  query: string;
  region: Region;
  categories: Category[];
  startDate: string;
  endDate: string;
  setQuery: (q: string) => void;
  setRegion: (r: Region) => void;
  toggleCategory: (c: Category) => void;
  setDateRange: (start: string, end: string) => void;
  reset: () => void;
}

const initial = {
  query: "",
  region: "전체" as Region,
  categories: [] as Category[],
  startDate: "",
  endDate: "",
};

export const useFilterStore = create<FilterState>((set) => ({
  ...initial,
  setQuery: (query) => set({ query }),
  setRegion: (region) => set({ region }),
  toggleCategory: (c) =>
    set((s) => ({
      categories: s.categories.includes(c)
        ? s.categories.filter((x) => x !== c)
        : [...s.categories, c],
    })),
  setDateRange: (startDate, endDate) => set({ startDate, endDate }),
  reset: () => set(initial),
}));
