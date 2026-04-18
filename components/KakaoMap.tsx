"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import type { Festival } from "@/types/festival";
import { CATEGORY_EMOJI, CATEGORY_LABEL } from "@/types/festival";
import { formatDateRange } from "@/lib/date";

declare global {
  interface Window {
    kakao: any;
  }
}

interface Props {
  festivals: Festival[];
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
  single?: boolean;
}

const KAKAO_KEY =
  process.env.NEXT_PUBLIC_KAKAO_MAP_KEY ?? "YOUR_KAKAO_KEY";

export function KakaoMap({
  festivals,
  center,
  zoom = 7,
  height = "100%",
  single = false,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [scriptReady, setScriptReady] = useState(false);
  const [selected, setSelected] = useState<Festival | null>(
    single ? festivals[0] ?? null : null,
  );

  useEffect(() => {
    if (!scriptReady) return;
    if (!window.kakao || !window.kakao.maps) return;

    window.kakao.maps.load(() => {
      if (!containerRef.current) return;

      const centerLatLng = new window.kakao.maps.LatLng(
        center?.lat ?? 36.5,
        center?.lng ?? 127.8,
      );

      if (!mapRef.current) {
        mapRef.current = new window.kakao.maps.Map(containerRef.current, {
          center: centerLatLng,
          level: single ? 5 : zoom,
        });
      } else {
        mapRef.current.setCenter(centerLatLng);
      }

      markersRef.current.forEach((m) => m.setMap(null));
      markersRef.current = [];

      festivals.forEach((f) => {
        const pos = new window.kakao.maps.LatLng(f.lat, f.lng);
        const marker = new window.kakao.maps.Marker({
          position: pos,
          title: f.name,
        });
        marker.setMap(mapRef.current);
        window.kakao.maps.event.addListener(marker, "click", () => {
          setSelected(f);
          mapRef.current.panTo(pos);
        });
        markersRef.current.push(marker);
      });

      if (festivals.length > 1 && !single && !center) {
        const bounds = new window.kakao.maps.LatLngBounds();
        festivals.forEach((f) =>
          bounds.extend(new window.kakao.maps.LatLng(f.lat, f.lng)),
        );
        mapRef.current.setBounds(bounds);
      }
    });
  }, [scriptReady, festivals, center, zoom, single]);

  const hasKey = KAKAO_KEY && KAKAO_KEY !== "YOUR_KAKAO_KEY";

  return (
    <div className="relative h-full w-full" style={{ height }}>
      {hasKey && (
        <Script
          src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_KEY}&autoload=false`}
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
          onLoad={() => setScriptReady(true)}
        />
      )}
      <div ref={containerRef} className="h-full w-full rounded-xl bg-slate-100" />
      {!hasKey && <MapFallback festivals={festivals} single={single} />}

      {selected && (
        <div className="pointer-events-auto absolute inset-x-3 bottom-3 z-10 animate-fade-in">
          <div className="flex items-start gap-3 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-slate-200">
            <div
              className="h-16 w-16 shrink-0 rounded-lg bg-slate-200 bg-cover bg-center"
              style={{ backgroundImage: `url(${selected.image})` }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <span>{CATEGORY_EMOJI[selected.category]}</span>
                <span>{CATEGORY_LABEL[selected.category]}</span>
                <span>·</span>
                <span>{selected.region}</span>
              </div>
              <h4 className="line-clamp-1 text-sm font-semibold text-slate-900">
                {selected.name}
              </h4>
              <p className="line-clamp-1 text-xs text-slate-500">
                {formatDateRange(selected.startDate, selected.endDate)}
              </p>
              <Link
                href={`/festivals/${selected.id}`}
                className="mt-1 inline-block text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                상세보기 →
              </Link>
            </div>
            {!single && (
              <button
                onClick={() => setSelected(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
                aria-label="닫기"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function MapFallback({
  festivals,
  single,
}: {
  festivals: Festival[];
  single: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-sky-50 p-6 text-center">
      <span className="text-4xl">🗺️</span>
      <p className="mt-2 font-semibold text-slate-800">
        카카오맵 키를 설정해 주세요
      </p>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        <code className="rounded bg-white px-1 py-0.5 font-mono">.env.local</code>
        에 <code className="rounded bg-white px-1 py-0.5 font-mono">NEXT_PUBLIC_KAKAO_MAP_KEY</code>
        값을 지정하면 지도가 활성화됩니다.
      </p>
      <div className="mt-4 w-full max-w-md rounded-lg bg-white/70 p-3 text-left text-xs text-slate-600">
        <p className="mb-1 font-semibold text-slate-700">
          표시될 마커 ({festivals.length}개{single ? " · 단일" : ""})
        </p>
        <ul className="max-h-32 space-y-0.5 overflow-y-auto">
          {festivals.slice(0, 8).map((f) => (
            <li key={f.id}>
              · {f.name} ({f.lat.toFixed(2)}, {f.lng.toFixed(2)})
            </li>
          ))}
          {festivals.length > 8 && <li>· 외 {festivals.length - 8}개</li>}
        </ul>
      </div>
    </div>
  );
}
