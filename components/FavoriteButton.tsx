"use client";

import { useHydratedFavorites } from "@/hooks/useHydratedFavorites";

export function FavoriteButton({
  id,
  size = 22,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const { has, toggle, hydrated } = useHydratedFavorites();
  const active = has(id);

  return (
    <button
      type="button"
      aria-label={active ? "즐겨찾기 해제" : "즐겨찾기 추가"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      className={`inline-flex items-center justify-center rounded-full bg-white/90 backdrop-blur p-2 shadow-sm transition hover:scale-105 active:scale-95 ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={active && hydrated ? "#ef4444" : "none"}
        stroke={active && hydrated ? "#ef4444" : "#374151"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
