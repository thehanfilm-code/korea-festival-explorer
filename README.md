# 한국축제 탐색 (Korea Festival Explorer)

전국의 축제를 목록/지도에서 탐색하고, 지역·날짜·카테고리로 필터링하며, 즐겨찾기에 저장할 수 있는 Next.js 기반 웹앱.

## 스택

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS**
- **Zustand** (필터 상태 + persist 기반 즐겨찾기)
- **카카오맵 JS SDK** (지도/마커)

## 시작하기

```bash
npm install
cp .env.local.example .env.local   # NEXT_PUBLIC_KAKAO_MAP_KEY 값 채우기
npm run dev
```

카카오맵 JavaScript 키는 [Kakao Developers](https://developers.kakao.com/) 에서 발급 후 `.env.local` 에 넣어주세요. 키가 없어도 앱은 동작하며, 지도 영역에는 안내용 폴백 UI가 표시됩니다.

## 폴더 구조

```
app/                    # App Router 페이지
  page.tsx              # 목록(홈)
  map/page.tsx          # 지도 보기
  favorites/page.tsx    # 즐겨찾기
  festivals/[id]/       # 상세 페이지
components/             # UI 컴포넌트
hooks/                  # 커스텀 훅
store/                  # Zustand 스토어
types/                  # 타입 정의
data/                   # mock 축제 데이터
lib/                    # 유틸(날짜 등)
```

## 주요 기능

- 홈 히어로 + 목록/지도 탭 전환, 카드 무한스크롤
- 검색바 + 지역/카테고리/날짜 필터 + 초기화
- 카카오맵 마커 + 말풍선(축제 간략 정보, 상세 링크)
- 상세 페이지: 기본 정보, 소개, 단일 지도, 근처 숙박/관광/맛집(mock)
- 하트 토글 즐겨찾기, `localStorage` 퍼시스트
- 모바일 하단 탭, 반응형 레이아웃, 스켈레톤 로딩 UI
