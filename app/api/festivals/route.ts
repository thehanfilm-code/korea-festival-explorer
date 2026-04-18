import { NextRequest, NextResponse } from "next/server";
import { fetchAllFestivalsFromTour } from "@/lib/tourApi";
import { todayYmd } from "@/lib/status";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;

  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  const eventStartDate = sp.get("eventStartDate") ?? todayYmd(oneYearAgo);
  const eventEndDate = sp.get("eventEndDate") ?? undefined;
  const areaCode = sp.get("areaCode") ?? undefined;
  const numOfRows = Number(sp.get("numOfRows") ?? "100");
  const maxPages = Number(sp.get("maxPages") ?? "3");

  try {
    const festivals = await fetchAllFestivalsFromTour(
      { eventStartDate, eventEndDate, areaCode, numOfRows, arrange: "C" },
      Number.isFinite(maxPages) ? maxPages : 3,
    );
    return NextResponse.json(
      { ok: true, festivals, count: festivals.length },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { ok: false, error: message, festivals: [] },
      { status: 502 },
    );
  }
}
