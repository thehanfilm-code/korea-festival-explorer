import type { Festival, NearbyPlace } from "@/types/festival";

export const FESTIVALS: Festival[] = [
  {
    id: "jinju-lantern",
    name: "진주남강유등축제",
    region: "경남",
    address: "경상남도 진주시 남강로 626",
    startDate: "2026-10-01",
    endDate: "2026-10-15",
    category: "tradition",
    description:
      "임진왜란 진주성 전투에서 유래한 유등(流燈)을 남강에 띄우는 대한민국 대표 야간 축제. 화려한 등불과 불꽃놀이가 어우러진다.",
    image:
      "https://images.unsplash.com/photo-1528164344705-47542687000d?w=1200&q=80",
    fee: "성인 10,000원 / 청소년 5,000원",
    lat: 35.1905,
    lng: 128.0775,
    tags: ["야간", "가족"],
  },
  {
    id: "boryeong-mud",
    name: "보령머드축제",
    region: "충남",
    address: "충청남도 보령시 신흑동 대천해수욕장",
    startDate: "2026-07-17",
    endDate: "2026-07-26",
    category: "culture",
    description:
      "대천해수욕장에서 펼쳐지는 세계적인 머드 체험 축제. 머드슬라이드, 머드풀, 콘서트 등 다채로운 프로그램이 준비된다.",
    image:
      "https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?w=1200&q=80",
    fee: "입장료 무료 (체험존 유료)",
    lat: 36.3179,
    lng: 126.5178,
    tags: ["여름", "체험", "글로벌"],
  },
  {
    id: "hwacheon-sancheoneo",
    name: "화천산천어축제",
    region: "강원",
    address: "강원도 화천군 화천읍 화천천 일원",
    startDate: "2027-01-09",
    endDate: "2027-01-31",
    category: "nature",
    description:
      "꽁꽁 언 화천천 위에서 산천어를 잡는 겨울 축제. 얼음낚시, 맨손잡기, 눈썰매 등 온 가족이 즐기는 대한민국 대표 겨울 축제.",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=1200&q=80",
    fee: "낚시터 입장권 15,000원",
    lat: 38.1062,
    lng: 127.7081,
    tags: ["겨울", "얼음낚시"],
  },
  {
    id: "jeonju-bibimbap",
    name: "전주비빔밥축제",
    region: "전북",
    address: "전라북도 전주시 완산구 한옥마을 일원",
    startDate: "2026-10-08",
    endDate: "2026-10-11",
    category: "food",
    description:
      "전주의 대표 향토 음식 비빔밥을 주제로 한 미식 축제. 셰프의 비빔밥 쇼, 1004인 대형 비빔밥 퍼포먼스 등이 열린다.",
    image:
      "https://images.unsplash.com/photo-1580651315530-69c8e0903883?w=1200&q=80",
    fee: "무료 (체험 프로그램 유료)",
    lat: 35.8142,
    lng: 127.153,
    tags: ["미식", "한옥마을"],
  },
  {
    id: "andong-maskdance",
    name: "안동국제탈춤페스티벌",
    region: "경북",
    address: "경상북도 안동시 육사로 239 탈춤공원",
    startDate: "2026-09-25",
    endDate: "2026-10-04",
    category: "tradition",
    description:
      "유네스코 세계유산 하회탈춤의 도시 안동에서 열리는 국제 탈춤 축제. 세계 각국의 전통 탈춤 공연과 퍼레이드를 볼 수 있다.",
    image:
      "https://images.unsplash.com/photo-1526218626217-dc65a29bb444?w=1200&q=80",
    fee: "무료",
    lat: 36.5684,
    lng: 128.7294,
    tags: ["유네스코", "공연"],
  },
  {
    id: "jeju-fire",
    name: "제주들불축제",
    region: "제주",
    address: "제주특별자치도 제주시 애월읍 새별오름",
    startDate: "2026-03-06",
    endDate: "2026-03-08",
    category: "tradition",
    description:
      "옛 목축문화에서 유래한 제주의 대표 봄 축제. 새별오름 전체를 태우는 오름불놓기가 장관을 이룬다.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    fee: "무료",
    lat: 33.3617,
    lng: 126.355,
    tags: ["봄", "오름"],
  },
  {
    id: "busan-intl-film",
    name: "부산국제영화제",
    region: "부산",
    address: "부산광역시 해운대구 수영강변대로 120 영화의전당",
    startDate: "2026-10-01",
    endDate: "2026-10-10",
    category: "culture",
    description:
      "아시아 최대의 영화 축제. 세계 각국의 신작과 거장 감독들의 작품이 상영되며, 배우·감독과의 만남도 진행된다.",
    image:
      "https://images.unsplash.com/photo-1489599735071-5b2b4e7f9c8f?w=1200&q=80",
    fee: "상영작별 6,000~20,000원",
    lat: 35.1535,
    lng: 129.1185,
    tags: ["영화", "국제"],
  },
  {
    id: "damyang-bamboo",
    name: "담양대나무축제",
    region: "전남",
    address: "전라남도 담양군 담양읍 죽녹원로 119",
    startDate: "2026-05-01",
    endDate: "2026-05-06",
    category: "nature",
    description:
      "대나무의 고장 담양에서 열리는 친환경 축제. 죽녹원 산책, 대나무 공예 체험, 대통밥 시식이 인기.",
    image:
      "https://images.unsplash.com/photo-1528826007177-f38517ce9a35?w=1200&q=80",
    fee: "죽녹원 입장 3,000원",
    lat: 35.3214,
    lng: 126.988,
    tags: ["힐링", "체험"],
  },
  {
    id: "jarasum-jazz",
    name: "자라섬재즈페스티벌",
    region: "경기",
    address: "경기도 가평군 가평읍 자라섬",
    startDate: "2026-10-02",
    endDate: "2026-10-04",
    category: "music",
    description:
      "청평호반의 자라섬에서 열리는 아시아 대표 재즈 페스티벌. 세계적인 재즈 뮤지션들의 라이브 무대가 펼쳐진다.",
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&q=80",
    fee: "1일권 99,000원",
    lat: 37.8274,
    lng: 127.5158,
    tags: ["재즈", "캠핑"],
  },
  {
    id: "gangneung-coffee",
    name: "강릉커피축제",
    region: "강원",
    address: "강원도 강릉시 창해로 307 강릉녹색도시체험센터",
    startDate: "2026-10-22",
    endDate: "2026-10-25",
    category: "food",
    description:
      "커피 도시 강릉에서 열리는 국내 최대 커피 축제. 로스터리 투어, 바리스타 챔피언십, 핸드드립 체험이 함께한다.",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80",
    fee: "무료 (시음권 10,000원)",
    lat: 37.7749,
    lng: 128.9475,
    tags: ["커피", "바다"],
  },
  {
    id: "muju-firefly",
    name: "무주반딧불축제",
    region: "전북",
    address: "전라북도 무주군 무주읍 예체문화회관로 22",
    startDate: "2026-08-29",
    endDate: "2026-09-06",
    category: "nature",
    description:
      "천연기념물 반딧불이를 만날 수 있는 청정 자연 축제. 야간 탐사 프로그램과 반디별천문과학관 체험이 인기.",
    image:
      "https://images.unsplash.com/photo-1532978879514-6cb7d46d734c?w=1200&q=80",
    fee: "무료 (탐사 프로그램 유료)",
    lat: 36.0069,
    lng: 127.6606,
    tags: ["청정", "야간"],
  },
  {
    id: "seoul-lantern",
    name: "서울빛초롱축제",
    region: "서울",
    address: "서울특별시 중구 청계천로 청계광장~수표교",
    startDate: "2026-12-18",
    endDate: "2027-01-03",
    category: "culture",
    description:
      "청계천 일대에서 펼쳐지는 겨울밤의 등(燈) 축제. 역사·문화·판타지 테마의 화려한 등이 도심을 수놓는다.",
    image:
      "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=1200&q=80",
    fee: "무료",
    lat: 37.5693,
    lng: 126.9784,
    tags: ["도심", "야간"],
  },
];

export const NEARBY_MOCK: Record<string, NearbyPlace[]> = {
  default: [
    {
      id: "n1",
      name: "호텔 여행자",
      type: "stay",
      description: "축제장 도보 10분 거리의 부티크 호텔",
      distanceKm: 0.8,
    },
    {
      id: "n2",
      name: "로컬 게스트하우스",
      type: "stay",
      description: "감성적인 분위기의 소규모 숙소",
      distanceKm: 1.2,
    },
    {
      id: "n3",
      name: "전망대 공원",
      type: "attraction",
      description: "축제장이 한눈에 내려다보이는 포토 스팟",
      distanceKm: 1.5,
    },
    {
      id: "n4",
      name: "역사문화거리",
      type: "attraction",
      description: "지역 특색이 살아있는 산책 코스",
      distanceKm: 2.1,
    },
    {
      id: "n5",
      name: "향토 맛집",
      type: "food",
      description: "축제 기간 한정 메뉴를 선보이는 맛집",
      distanceKm: 0.5,
    },
    {
      id: "n6",
      name: "디저트 카페",
      type: "food",
      description: "수제 디저트와 스페셜티 커피",
      distanceKm: 0.9,
    },
  ],
};

export function getFestivalById(id: string): Festival | undefined {
  return FESTIVALS.find((f) => f.id === id);
}

export function getNearby(id: string): NearbyPlace[] {
  return NEARBY_MOCK[id] ?? NEARBY_MOCK.default;
}
