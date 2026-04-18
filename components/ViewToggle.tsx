"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ViewToggle() {
  const pathname = usePathname();
  const onMap = pathname?.startsWith("/map");

  return (
    <div className="inline-flex rounded-full bg-slate-100 p-1 text-sm">
      <Link
        href="/"
        className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
          !onMap ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
        }`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
        목록
      </Link>
      <Link
        href="/map"
        className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 transition ${
          onMap ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
        }`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
        지도
      </Link>
    </div>
  );
}
