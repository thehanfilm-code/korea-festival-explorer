import Link from "next/link";
import type { Festival } from "@/types/festival";
import { CategoryTag } from "./CategoryTag";
import { FavoriteButton } from "./FavoriteButton";
import { FestivalImage } from "./FestivalImage";
import { formatDateRange } from "@/lib/date";

export function FestivalCard({ festival }: { festival: Festival }) {
  const subAddress = festival.address.split(" ").slice(1, 3).join(" ") || festival.region;

  return (
    <Link
      href={`/festivals/${festival.id}`}
      className="group relative block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <FestivalImage
          src={festival.image}
          alt={festival.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute right-2 top-2">
          <FavoriteButton id={festival.id} />
        </div>
        <div className="absolute left-2 top-2">
          <CategoryTag category={festival.category} />
        </div>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-slate-900">
          {festival.name}
        </h3>
        <p className="flex items-center gap-1 text-sm text-slate-500">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span className="line-clamp-1">{festival.region} · {subAddress}</span>
        </p>
        <p className="flex items-center gap-1 text-sm text-slate-500">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          {formatDateRange(festival.startDate, festival.endDate)}
        </p>
        {festival.tags && festival.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {festival.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-slate-50 px-2 py-0.5 text-xs text-slate-600"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
