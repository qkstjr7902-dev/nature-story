import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} | ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1F3A2E",
          padding: "56px",
          color: "#F7F4EE",
          fontFamily: "sans-serif",
        }}
      >
        {/* 상단 브랜드 뱃지 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "999px",
                backgroundColor: "#9A6342",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                letterSpacing: "0.24em",
                color: "#DDD6C8",
                textTransform: "uppercase",
              }}
            >
              {siteConfig.englishName}
            </span>
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#DDD6C8",
              border: "1px solid rgba(247, 244, 238, 0.28)",
              borderRadius: "999px",
              padding: "8px 20px",
            }}
          >
            친환경 농산물 · 산지 직송
          </span>
        </div>

        {/* 중앙 메인 카피 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "#FDFBF7",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#EFEAE0",
              lineHeight: 1.45,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        {/* 하단 장식 바 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 244, 238, 0.2)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#DDD6C8",
          }}
        >
          <span>제철 친환경 상품 카탈로그 · 산지 영농일지</span>
          <span style={{ color: "#FDFBF7" }}>
            {siteConfig.siteUrl.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
