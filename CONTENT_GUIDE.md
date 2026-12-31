# 자연이야기 홈페이지 콘텐츠 수정 가이드

이 홈페이지는 **코드를 몰라도 텍스트·사진·상품·영농일지를 쉽게 수정하고 추가**할 수 있도록 설계되어 있습니다.

---

## 1. 회사 기본 정보 · 스마트스토어 링크 수정

[`src/config/site.ts`](src/config/site.ts) 파일 한 곳에서 아래 항목을 모두 수정할 수 있습니다.

- 회사명, 슬로건, 소개 문구
- 대표 네이버 스마트스토어 URL (`store.url`)
- 전화번호, 이메일, 주소, 사업자번호, 운영시간 (`contact`)
- 브랜드 철학, 연혁 (`values`, `about`)

---

## 2. 사진 교체 및 추가 방법

1. `public/images/` 폴더에 사진 파일을 넣습니다. (권장: `.jpg` 또는 `.webp`, 가로형 1600px 내외)
2. 기존 샘플 사진을 교체할 때는 **같은 파일명으로 덮어쓰기**만 하면 바로 반영됩니다.
   - 메인 히어로: `public/images/hero-farm.jpg`
   - 브랜드 스토리: `public/images/about-harvest.jpg`
   - 상품 사진: `public/images/product-tomato.jpg`, `product-greens.jpg`, `product-eggs.jpg`
   - 영농일지 사진: `public/images/journal-sprouts.jpg`

---

## 3. 새 상품 추가하기

`content/products/` 폴더에 새 `.md` 파일(예: `organic-apple.md`)을 만들고 아래 형식으로 작성하면 상품 목록과 상세 페이지가 자동으로 생성됩니다.

```markdown
---
title: "유기농 부사 사과"
subtitle: "아삭한 식감과 꿀이 찬 제철 사과"
category: "과일류"
price: 29000
unit: "3kg / 선물박스"
origin: "경북 영주시 친환경 농가"
certification: "유기농 인증"
season: "가을 · 겨울"
image: "/images/product-apple.jpg"
buyUrl: "https://smartstore.naver.com/내스토어/products/상품번호"
featured: true
inStock: true
order: 4
summary: "카드에 노출되는 짧은 한 줄 설명입니다."
---

## 상품 상세 이야기

여기에 마크다운으로 상세 설명, 보관법, 재배 특징을 자유롭게 작성하세요.
```

> **팁**: `featured: true`로 설정하면 메인 페이지의 '제철 추천 상품' 영역에 자동 노출됩니다.

---

## 4. 매거진 · 영농일지 올리기

`content/journal/` 폴더에 새 `.md` 파일(예: `2026-07-summer-rain.md`)을 추가하면 매거진 목록에 날짜 최신순으로 자동 정렬되어 올라갑니다.

- 추천 `category` 값: `영농일지`, `보관·레시피`, `농부 인터뷰`, `친환경 상식`
- `relatedProduct`에 상품 파일명(예: `"heirloom-cherry-tomato"`)을 넣으면 글 하단에 **관련 상품 카드 + 스마트스토어 구매 버튼**이 자동으로 표시됩니다.

```markdown
---
title: "장맛비 지나간 뒤, 밭 배수로 정비 기록"
date: "2026-07-15"
author: "자연이야기 산지기록팀"
farmLocation: "경기도 양평군"
weather: "비 온 뒤 맑음 · 24°C"
category: "영농일지"
tags: ["영농일지", "장마철", "배수관리"]
coverImage: "/images/journal-summer.jpg"
relatedProduct: "seasonal-greens-box"
excerpt: "목록 카드에 표시될 짧은 요약 문장입니다."
---

본문 내용을 자유롭게 작성하세요.

본문 중간에 사진을 넣고 싶다면 아래처럼 적으면 됩니다:

![배수로 정비 사진](/images/journal-summer-2.jpg)
```

---

## 5. 제철 수확 캘린더 수정

[`src/config/seasonal-calendar.ts`](src/config/seasonal-calendar.ts) 파일에서 월별 출하 작물(`months`), 가장 맛있는 절정기(`peakMonths`), 연결할 상품(`productSlug`)을 자유롭게 추가·수정할 수 있습니다.

---

## 6. 검색엔진(SEO) · 도메인 설정

실제 도메인을 연결해 배포할 때는 [`src/config/site.ts`](src/config/site.ts)의 `siteUrl`을 수정하거나, Vercel 환경변수에 `NEXT_PUBLIC_SITE_URL=https://내도메인.kr`을 추가하면 `sitemap.xml`, `robots.txt`, 카카오톡 공유 썸네일(OG 이미지)이 자동으로 반영됩니다.

---

## 7. 로컬 실행 및 배포

```bash
npm run dev      # 로컬 미리보기 (http://localhost:3000)
npm run build    # 프로덕션 빌드 확인
```

GitHub에 올린 뒤 **Vercel**에 연결하면, `.md` 파일이나 사진을 추가하고 푸시할 때마다 홈페이지가 자동으로 업데이트됩니다.
