/**
 * ============================================================================
 * 자연이야기 (Nature Story) 사이트 전역 설정 파일
 * ============================================================================
 * 회사명, 슬로건, 연락처, 스마트스토어 링크, 주소, 브랜드 철학 등
 * 홈페이지에 노출되는 기본 정보를 이 파일 한 곳에서 간편하게 수정할 수 있습니다.
 */

export const siteConfig = {
  // 배포 도메인 (Vercel 배포 후 실제 도메인을 연결하면 NEXT_PUBLIC_SITE_URL 환경변수나 아래 값을 변경하세요)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nature-story.vercel.app",

  // 기본 브랜드 정보
  name: "자연이야기",
  englishName: "NATURE STORY",
  tagline: "흙의 시간을 기다려, 식탁까지 정직하게",
  description:
    "농약과 화학비료 대신 건강한 흙과 제철의 리듬으로 키운 친환경 농산물과 바른 식자재를 산지에서 식탁까지 정직하게 전하는 친환경 유통 브랜드, 자연이야기입니다.",

  // 대표 외부 스토어 링크 (상품 개별 링크가 없을 때 기본으로 사용됩니다)
  store: {
    label: "네이버 스마트스토어 바로가기",
    shortLabel: "스토어 바로가기",
    url: "https://smartstore.naver.com/", // TODO: 실제 스마트스토어 URL로 교체하세요
  },

  // 히어로(메인 첫 화면) 설정
  hero: {
    eyebrow: "ECO-FRIENDLY AGRICULTURAL DISTRIBUTION",
    titleLine1: "흙의 시간을 기다려,",
    titleLine2: "가장 정직한 계절을 전합니다.",
    subtitle:
      "자연이야기는 전국 친환경 인증 농가와 함께 건강한 토양에서 자란 제철 농산물을 선별해, 수확의 온기가 식기 전에 고객의 식탁으로 연결합니다.",
    image: "/images/hero-farm.jpg",
    imageAlt: "이른 아침 안개가 드리운 자연이야기 친환경 농장 전경",
    primaryCta: {
      label: "제철 상품 보기",
      href: "/products",
    },
    secondaryCta: {
      label: "매거진 · 영농일지",
      href: "/journal",
    },
  },

  // 메인 핵심 수치/신뢰 지표 (실제 운영 수치로 자유롭게 수정하세요)
  metrics: [
    { value: "100%", label: "친환경·무농약 인증 농가 직거래" },
    { value: "24시간", label: "산지 수확 후 당일·익일 신선 출고" },
    { value: "38+", label: "전국 협력 친환경 생산자 네트워크" },
    { value: "0%", label: "불필요한 비닐·스티로폼 최소화 포장" },
  ],

  // 브랜드 철학 3가지 (홈 & 브랜드 스토리 페이지에서 공통 사용)
  values: [
    {
      number: "01",
      title: "땅을 살리는 재배만 고집합니다",
      description:
        "단기 수확량을 늘리기 위한 화학비료와 제초제 대신, 미생물이 살아 숨 쉬는 건강한 토양에서 자란 농산물만을 취급합니다.",
    },
    {
      number: "02",
      title: "산지의 오늘을 투명하게 기록합니다",
      description:
        "누가, 어디서, 어떤 날씨 속에서 키웠는지 숨기지 않습니다. 매주 영농일지를 통해 파종부터 수확까지의 과정을 그대로 공유합니다.",
    },
    {
      number: "03",
      title: "제철의 맛을 가장 짧은 동선으로",
      description:
        "복잡한 중간 도매 단계를 줄여 농가에는 정당한 수익을, 소비자에게는 가장 신선하고 합리적인 가격의 제철 식재료를 전합니다.",
    },
  ],

  // 브랜드 스토리 페이지 전용 콘텐츠
  about: {
    heroTitle: "자연의 속도에 맞춘\n정직한 유통의 기록",
    heroDescription:
      "좋은 먹거리는 화려한 가공이 아니라, 건강한 땅과 농부의 성실한 하루에서 시작된다고 믿습니다.",
    storyImage: "/images/about-harvest.jpg",
    storyImageAlt: "갓 수확한 친환경 채소와 토마토를 바구니에 담은 농부의 손",
    storyHeading: "왜 '자연이야기'인가요?",
    storyParagraphs: [
      "대형 유통망 속에서 농산물은 크기와 색깔로만 평가받기 쉽습니다. 조금 못생겼거나 크기가 들쭉날쭉하다는 이유로 버려지는 건강한 친환경 작물들을 보며, 자연이야기는 '진짜 맛과 안전함'을 기준으로 다시 선별하기로 했습니다.",
      "우리는 전국 각지의 친환경·유기농·무농약 인증 농가를 직접 방문해 흙의 상태와 재배 방식을 확인합니다. 그리고 그곳에서 벌어지는 계절의 변화와 농부의 고민을 영농일지에 담아 소비자와 나눕니다.",
      "식탁 위 토마토 한 알, 채소 한 줌이 어디에서 왔는지 알 때 식사는 더 따뜻해집니다. 자연이야기는 생산자와 소비자 사이의 가장 믿음직한 다리가 되겠습니다.",
    ],
    milestones: [
      {
        year: "2024",
        title: "자연이야기 브랜드 출범",
        description: "지역 친환경 농가 10곳과 직거래 협약을 맺고 제철 농산물 산지 직송을 시작했습니다.",
      },
      {
        year: "2025",
        title: "친환경 저온 유통 및 에코 패키징 도입",
        description: "종이 완충재와 물 아이스팩을 도입해 플라스틱 포장재를 80% 이상 감축했습니다.",
      },
      {
        year: "2026",
        title: "영농일지 아카이브 & 제철 큐레이션 확대",
        description: "전국 38개 이상의 친환경 농가와 함께 매주 산지 소식과 제철 식자재를 소개하고 있습니다.",
      },
    ],
  },

  // 고객센터 / 연락처 / 회사 정보 (푸터 & 문의 페이지에서 공통 사용)
  contact: {
    companyName: "자연이야기",
    ceo: "대표자명 (수정 필요)",
    businessNumber: "000-00-00000",
    mailOrderNumber: "제2026-지역-0000호",
    phone: "010-0000-0000",
    email: "hello@naturestory.kr",
    address: "경기도 양평군 친환경로 123, 자연이야기 물류센터 (수정 필요)",
    hours: "평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00 / 주말·공휴일 휴무)",
    kakaoChannelUrl: "https://pf.kakao.com/", // TODO: 카카오톡 채널 URL로 교체
    instagramUrl: "https://instagram.com/", // TODO: 인스타그램 URL로 교체
    naverMapUrl: "https://map.naver.com/", // TODO: 네이버 지도 공유 링크로 교체
  },

  // 상단 내비게이션 메뉴
  nav: [
    { label: "브랜드 스토리", href: "/about" },
    { label: "상품 소개", href: "/products" },
    { label: "매거진", href: "/journal" },
    { label: "문의·오시는 길", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
