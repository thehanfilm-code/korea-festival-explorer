"use client";

import { useEffect } from "react";
import { useFestivalDataStore } from "@/store/festivalDataStore";

export function useFestivals() {
  const festivals = useFestivalDataStore((s) => s.festivals);
  const loading = useFestivalDataStore((s) => s.loading);
  const error = useFestivalDataStore((s) => s.error);
  const source = useFestivalDataStore((s) => s.source);
  const fetch = useFestivalDataStore((s) => s.fetch);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { festivals, loading, error, source };
}
