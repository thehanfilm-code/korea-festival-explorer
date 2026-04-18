"use client";

import { useFavoritesStore } from "@/store/favoritesStore";

export function useHydratedFavorites() {
  const ids = useFavoritesStore((s) => s.ids);
  const hydrated = useFavoritesStore((s) => s.hydrated);
  const toggle = useFavoritesStore((s) => s.toggle);
  return {
    ids: hydrated ? ids : [],
    hydrated,
    toggle,
    has: (id: string) => hydrated && ids.includes(id),
  };
}
