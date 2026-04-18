"use client";

import { useEffect, useRef, useState } from "react";

interface Options {
  pageSize?: number;
  total: number;
}

export function useInfiniteScroll({ pageSize = 6, total }: Options) {
  const [visible, setVisible] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisible(pageSize);
  }, [total, pageSize]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible((v) => Math.min(v + pageSize, total));
          }
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pageSize, total]);

  return {
    visible,
    sentinelRef,
    hasMore: visible < total,
  };
}
