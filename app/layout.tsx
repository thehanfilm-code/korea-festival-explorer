import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "한국축제 — 전국 축제 탐색",
  description:
    "전국의 축제를 한눈에. 지역·날짜·카테고리로 필터링하고 지도에서 바로 확인하세요.",
};

export const viewport: Viewport = {
  themeColor: "#fb6213",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen font-sans">
        <Header />
        <main className="mx-auto max-w-5xl px-4 pb-24 pt-4 sm:pb-8">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
