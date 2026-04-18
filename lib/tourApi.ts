import type { Category, Festival, Region } from "@/types/festival";

const BASE = "https://apis.data.go.kr/B551011/KorService2";
const ENDPOINT = "searchFestival2";

const AREA_CODE_TO_REGION: Record<string, Exclude<Region, "전체">> = {
  "1": "서울",
  "2": "인천",
  "3": "대전",
  "4": "대구",
  "5": "광주",
  "6": "부산",
  "7": "울산",
  "8": "세종",
  "31": "경기",
  "32": "강원",
  "33": "충북",
  "34": "충남",
  "35": "경북",
  "36": "경남",
  "37": "전북",
  "38": "전남",
  "39": "제주",
};

export const REGION_TO_AREA_CODE: Partial<
  Record<Exclude<Region, "전체">, string>
> = {
  서울: "1",
  인천: "2",
  대전: "3",
  대구: "4",
  광주: "5",
  부산: "6",
  울산: "7",
  세종: "8",
  경기: "31",
  강원: "32",
  충북: "33",
  충남: "34",
  경북: "35",
  경남: "36",
  전북: "37",
  전남: "38",
  제주: "39",
};

const ADDR_PREFIX_TO_REGION: Record<string, Exclude<Region, "전체">> = {
  서울특별시: "서울",
  부산광역시: "부산",
  대구광역시: "대구",
  인천광역시: "인천",
  광주광역시: "광주",
  대전광역시: "대전",
  울산광역시: "울산",
  세종특별자치시: "세종",
  경기도: "경기",
  강원도: "강원",
  강원특별자치도: "강원",
  충청북도: "충북",
  충청남도: "충남",
  전라북도: "전북",
  전북특별자치도: "전북",
  전라남도: "전남",
  경상북도: "경북",
  경상남도: "경남",
  제주특별자치도: "제주",
  제주도: "제주",
};

function regionFromAddress(addr?: string): Exclude<Region, "전체"> | null {
  if (!addr) return null;
  const first = addr.trim().split(/\s+/)[0];
  return ADDR_PREFIX_TO_REGION[first] ?? null;
}

interface TourFestivalItem {
  addr1?: string;
  addr2?: string;
  areacode?: string;
  contentid?: string;
  eventstartdate?: string;
  eventenddate?: string;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string;
  mapy?: string;
  title?: string;
  tel?: string;
  cat1?: string;
  cat2?: string;
  cat3?: string;
}

function yyyymmddToIso(v?: string): string {
  if (!v || v.length !== 8) return "";
  return `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6, 8)}`;
}

function mapCategory(item: TourFestivalItem): Category {
  const title = item.title ?? "";
  if (
    /음식|먹거리|커피|막걸리|비빔밥|쌀|김치|떡|와인|맥주|한우|치킨|빵|미식/.test(
      title,
    )
  )
    return "food";
  if (
    /재즈|락페|콘서트|뮤직|음악|밴드|오케스트라|가요|오페라|합창|힙합/.test(
      title,
    )
  )
    return "music";
  if (
    /전통|탈춤|유등|단오|한복|궁중|선비|민속|풍속|국악|세시/.test(title)
  )
    return "tradition";
  if (
    /꽃|벚꽃|장미|튤립|산|강|바다|숲|철쭉|단풍|반딧불|눈|얼음|머드|생태|자연|들불|코스모스/.test(
      title,
    )
  )
    return "nature";
  if (/영화|아트|미술|공연|연극|문화|도서|예술|비엔날레/.test(title))
    return "culture";
  return "etc";
}

export function tourItemToFestival(item: TourFestivalItem): Festival | null {
  if (!item.contentid || !item.title) return null;
  const region =
    AREA_CODE_TO_REGION[item.areacode ?? ""] ??
    regionFromAddress(item.addr1) ??
    "서울";
  const lat = Number.parseFloat(item.mapy ?? "");
  const lng = Number.parseFloat(item.mapx ?? "");
  const start = yyyymmddToIso(item.eventstartdate);
  const end = yyyymmddToIso(item.eventenddate);
  if (!start && !end) return null;

  return {
    id: `tour-${item.contentid}`,
    name: item.title.trim(),
    region,
    address:
      [item.addr1, item.addr2].filter(Boolean).join(" ").trim() || region,
    startDate: start || end,
    endDate: end || start,
    category: mapCategory(item),
    description: item.addr1
      ? `${item.addr1}에서 열리는 축제입니다. 자세한 프로그램은 주최측 안내를 참고하세요.`
      : "자세한 내용은 주최측 안내를 참고하세요.",
    image: (item.firstimage || item.firstimage2 || "").replace(/^http:\/\//, "https://"),
    fee: "주최측 안내 참고",
    lat: Number.isFinite(lat) ? lat : Number.NaN,
    lng: Number.isFinite(lng) ? lng : Number.NaN,
  };
}

export interface FetchParams {
  eventStartDate: string;
  eventEndDate?: string;
  areaCode?: string;
  pageNo?: number;
  numOfRows?: number;
  arrange?: "A" | "C" | "D" | "O" | "Q" | "R";
}

export async function fetchFestivalsFromTourPage(
  params: FetchParams,
  signal?: AbortSignal,
): Promise<{ items: Festival[]; totalCount: number }> {
  const key = process.env.NEXT_PUBLIC_TOUR_API_KEY;
  if (!key) throw new Error("Missing NEXT_PUBLIC_TOUR_API_KEY");

  const qs = new URLSearchParams({
    serviceKey: key,
    MobileOS: "ETC",
    MobileApp: "FestivalApp",
    _type: "json",
    arrange: params.arrange ?? "C",
    numOfRows: String(params.numOfRows ?? 100),
    pageNo: String(params.pageNo ?? 1),
    eventStartDate: params.eventStartDate,
  });
  if (params.eventEndDate) qs.set("eventEndDate", params.eventEndDate);
  if (params.areaCode) qs.set("areaCode", params.areaCode);

  const url = `${BASE}/${ENDPOINT}?${qs.toString()}`;
  const res = await fetch(url, { signal, cache: "no-store" });
  if (!res.ok) throw new Error(`TourAPI HTTP ${res.status}`);

  const text = await res.text();
  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(
      `TourAPI non-JSON response (key may be invalid): ${text.slice(0, 200)}`,
    );
  }

  const header = json?.response?.header;
  if (header?.resultCode !== "0000") {
    throw new Error(
      `TourAPI ${header?.resultCode ?? "?"}: ${header?.resultMsg ?? "unknown"}`,
    );
  }

  const raw = json?.response?.body?.items?.item;
  const arr: TourFestivalItem[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
  const totalCount = Number(json?.response?.body?.totalCount ?? arr.length);
  const items = arr
    .map(tourItemToFestival)
    .filter((f): f is Festival => f !== null);
  return { items, totalCount };
}

export async function fetchAllFestivalsFromTour(
  baseParams: Omit<FetchParams, "pageNo">,
  maxPages = 3,
  signal?: AbortSignal,
): Promise<Festival[]> {
  const perPage = baseParams.numOfRows ?? 100;
  const all: Festival[] = [];
  const seen = new Set<string>();
  for (let page = 1; page <= maxPages; page++) {
    const { items, totalCount } = await fetchFestivalsFromTourPage(
      { ...baseParams, pageNo: page, numOfRows: perPage },
      signal,
    );
    for (const it of items) {
      if (seen.has(it.id)) continue;
      seen.add(it.id);
      all.push(it);
    }
    if (page * perPage >= totalCount) break;
    if (items.length === 0) break;
  }
  return all;
}
