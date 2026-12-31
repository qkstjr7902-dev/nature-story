/**
 * ============================================================================
 * 자연이야기 월별 제철 수확 캘린더 데이터
 * ============================================================================
 * 각 작물의 출하 월(months)과 가장 맛있는 절정기(peakMonths)를 자유롭게 수정하세요.
 * productSlug에 content/products/ 파일명(확장자 제외)을 넣으면 상품 상세 페이지로 바로 연결됩니다.
 */

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface SeasonalCrop {
  id: string;
  name: string;
  category: string;
  origin: string;
  months: Month[]; // 출하 가능 월 (1~12)
  peakMonths: Month[]; // 가장 맛있는 절정기 월 (1~12)
  note: string;
  productSlug?: string; // 연결할 상품 slug (선택)
}

export const seasonalCrops: SeasonalCrop[] = [
  {
    id: "heirloom-tomato",
    name: "유기농 완숙 대추방울토마토",
    category: "과채류",
    origin: "충남 부여",
    months: [4, 5, 6, 7],
    peakMonths: [5, 6],
    note: "줄기에서 끝까지 붉게 익혀 수확하는 고당도 유기농 토마토",
    productSlug: "heirloom-cherry-tomato",
  },
  {
    id: "seasonal-greens",
    name: "제철 무농약 잎채소 꾸러미",
    category: "잎채소",
    origin: "경기 양평",
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    peakMonths: [4, 5, 9, 10],
    note: "매주 밭 컨디션에 맞춰 새벽 수확하는 5~6종 쌈·샐러드 채소",
    productSlug: "seasonal-greens-box",
  },
  {
    id: "free-range-eggs",
    name: "자연방사 무항생제 유정란",
    category: "축산·계란",
    origin: "강원 횡성",
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    peakMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    note: "NON-GMO 곡물과 청초를 먹고 자란 자유방목 닭의 신선한 유정란",
    productSlug: "free-range-eggs",
  },
  {
    id: "organic-strawberry",
    name: "무농약 설향 딸기",
    category: "과일류",
    origin: "충남 논산",
    months: [12, 1, 2, 3, 4],
    peakMonths: [1, 2, 3],
    note: "겨울 햇살과 큰 일교차 속에서 천천히 익어 향이 진한 제철 딸기",
  },
  {
    id: "new-potato",
    name: "무농약 수미 햇감자",
    category: "뿌리채소",
    origin: "강원 평창",
    months: [6, 7, 8],
    peakMonths: [6, 7],
    note: "포슬포슬한 식감과 구수한 단맛이 살아있는 초여름 노지 햇감자",
  },
  {
    id: "mini-pumpkin",
    name: "유기농 보우짱 미니 단호박",
    category: "과채류",
    origin: "전남 해남",
    months: [7, 8, 9],
    peakMonths: [7, 8],
    note: "해풍을 맞고 자라 밤처럼 달고 포슬포슬한 친환경 미니 단호박",
  },
  {
    id: "eco-apple",
    name: "저탄소·무농약 부사 사과",
    category: "과일류",
    origin: "경북 영주",
    months: [10, 11, 12, 1],
    peakMonths: [10, 11],
    note: "서리 맞고 당도가 차오른 아삭하고 꿀이 찬 가을 산지 사과",
  },
  {
    id: "winter-spinach",
    name: "노지 섬초 · 겨울 시금치",
    category: "잎채소",
    origin: "전남 신안",
    months: [11, 12, 1, 2],
    peakMonths: [12, 1],
    note: "겨울 바닷바람을 견디며 잎이 두툼하고 달큰해진 노지 시금치",
  },
];
