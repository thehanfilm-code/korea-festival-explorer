import type { NearbyPlace } from "@/types/festival";

const TYPE_META: Record<
  NearbyPlace["type"],
  { label: string; emoji: string; tone: string }
> = {
  stay: { label: "숙박", emoji: "🏨", tone: "bg-sky-50 text-sky-700" },
  attraction: {
    label: "관광",
    emoji: "📍",
    tone: "bg-violet-50 text-violet-700",
  },
  food: { label: "맛집", emoji: "🍽️", tone: "bg-amber-50 text-amber-700" },
};

export function NearbySection({
  title,
  type,
  places,
}: {
  title: string;
  type: NearbyPlace["type"];
  places: NearbyPlace[];
}) {
  const meta = TYPE_META[type];
  const items = places.filter((p) => p.type === type);

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          <span className="mr-1">{meta.emoji}</span>
          {title}
        </h3>
        <button className="text-xs text-slate-400 hover:text-slate-600">
          더보기
        </button>
      </div>
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
        {items.map((p) => (
          <article
            key={p.id}
            className="w-56 shrink-0 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-100"
          >
            <div className="mb-2 aspect-[4/3] w-full rounded-lg bg-gradient-to-br from-slate-100 to-slate-200" />
            <span
              className={`mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-medium ${meta.tone}`}
            >
              {meta.label}
            </span>
            <h4 className="line-clamp-1 text-sm font-semibold text-slate-900">
              {p.name}
            </h4>
            <p className="line-clamp-2 text-xs text-slate-500">
              {p.description}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              축제장에서 {p.distanceKm}km
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
