"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { FESTIVALS, getNearby } from "@/data/festivals";
import { CategoryTag } from "@/components/CategoryTag";
import { FavoriteButton } from "@/components/FavoriteButton";
import { FestivalImage } from "@/components/FestivalImage";
import { KakaoMap } from "@/components/KakaoMap";
import { NearbySection } from "@/components/NearbySection";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useFestivals } from "@/hooks/useFestivals";
import { formatDateRange } from "@/lib/date";
import { getFestivalStatus } from "@/lib/status";

const STATUS_META = {
  ongoing: { label: "진행중", tone: "bg-emerald-100 text-emerald-700" },
  upcoming: { label: "예정", tone: "bg-sky-100 text-sky-700" },
  past: { label: "종료", tone: "bg-slate-200 text-slate-600" },
} as const;

export default function FestivalDetailPage() {
  const params = useParams<{ id: string }>();
  const { festivals, loading } = useFestivals();

  const festival =
    festivals.find((f) => f.id === params.id) ??
    FESTIVALS.find((f) => f.id === params.id);

  if (loading && !festival) {
    return <LoadingSpinner label="축제 정보 불러오는 중..." />;
  }
  if (!festival) return notFound();

  const nearby = getNearby(festival.id);
  const status = getFestivalStatus(festival);
  const statusMeta = STATUS_META[status];
  const hasCoords =
    Number.isFinite(festival.lat) && Number.isFinite(festival.lng);

  return (
    <article className="space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        목록으로
      </Link>

      <div className="relative overflow-hidden rounded-2xl bg-slate-100">
        <div className="relative aspect-[16/9] w-full">
          <FestivalImage
            src={festival.image}
            alt={festival.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="absolute right-3 top-3">
          <FavoriteButton id={festival.id} size={24} />
        </div>
        <div className="absolute left-3 top-3 flex gap-2">
          <CategoryTag category={festival.category} size="md" />
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${statusMeta.tone}`}
          >
            {statusMeta.label}
          </span>
        </div>
      </div>

      <header className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {festival.name}
        </h1>
        {festival.tags && festival.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {festival.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
      </header>

      <dl className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:grid-cols-2">
        <InfoRow
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>}
          label="기간"
          value={formatDateRange(festival.startDate, festival.endDate)}
        />
        <InfoRow
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>}
          label="장소"
          value={festival.address}
        />
        <InfoRow
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>}
          label="지역"
          value={festival.region}
        />
        <InfoRow
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>}
          label="입장료"
          value={festival.fee}
        />
      </dl>

      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <h2 className="mb-2 text-base font-semibold text-slate-900">소개</h2>
        <p className="leading-relaxed text-slate-600">{festival.description}</p>
      </section>

      {hasCoords && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              📍 지도에서 위치 보기
            </h2>
            <Link
              href="/map"
              className="text-xs text-brand-600 hover:text-brand-700"
            >
              전체지도 →
            </Link>
          </div>
          <div className="h-72 overflow-hidden rounded-2xl ring-1 ring-slate-100">
            <KakaoMap
              festivals={[festival]}
              center={{ lat: festival.lat, lng: festival.lng }}
              single
            />
          </div>
        </section>
      )}

      <NearbySection title="근처 숙박" type="stay" places={nearby} />
      <NearbySection title="근처 관광지" type="attraction" places={nearby} />
      <NearbySection title="근처 맛집" type="food" places={nearby} />
    </article>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-medium text-slate-500">{label}</dt>
        <dd className="text-sm text-slate-800">{value}</dd>
      </div>
    </div>
  );
}
