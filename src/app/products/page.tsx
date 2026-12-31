import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllProductSummaries } from "@/lib/content";
import { ProductCatalog } from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "상품 소개",
  description: `${siteConfig.name}가 엄선한 친환경·유기농·무농약 제철 농산물과 식자재를 소개합니다.`,
};

export default function ProductsPage() {
  const products = getAllProductSummaries();

  return (
    <div>
      <section className="border-b border-hairline bg-muted/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-3">
            Seasonal Catalog
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            제철 친환경 상품 소개
          </h1>
          <p className="mt-4 text-base text-ink-secondary max-w-2xl leading-relaxed break-keep">
            전국 친환경 인증 농가에서 건강하게 자란 농산물을 선별해 소개합니다. 각 상품 페이지에서
            재배 이야기와 보관법을 확인하고 스토어에서 바로 구매하실 수 있습니다.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <ProductCatalog products={products} />
      </section>
    </div>
  );
}
