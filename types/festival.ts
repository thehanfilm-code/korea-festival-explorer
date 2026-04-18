export type Category =
  | "food"
  | "culture"
  | "nature"
  | "tradition"
  | "music"
  | "etc";

export const CATEGORY_LABEL: Record<Category, string> = {
  food: "음식",
  culture: "문화",
  nature: "자연",
  tradition: "전통",
  music: "음악",
  etc: "기타",
};

export const CATEGORY_EMOJI: Record<Category, string> = {
  food: "🍜",
  culture: "🎭",
  nature: "🌿",
  tradition: "🏮",
  music: "🎵",
  etc: "✨",
};

export const REGIONS = [
  "전체",
  "서울",
  "부산",
  "대구",
  "인천",
  "광주",
  "대전",
  "울산",
  "세종",
  "경기",
  "강원",
  "충북",
  "충남",
  "전북",
  "전남",
  "경북",
  "경남",
  "제주",
] as const;

export type Region = (typeof REGIONS)[number];

export interface Festival {
  id: string;
  name: string;
  region: Exclude<Region, "전체">;
  address: string;
  startDate: string;
  endDate: string;
  category: Category;
  description: string;
  image: string;
  fee: string;
  lat: number;
  lng: number;
  tags?: string[];
}

export interface NearbyPlace {
  id: string;
  name: string;
  type: "stay" | "attraction" | "food";
  description: string;
  distanceKm: number;
}
