"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { ProductSummary } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/config/site";

interface ProductCatalogProps {
  products: ProductSummary[];
}

export function ProductCatalog({ products }: ProductCatalogProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["전체", ...unique];
  }, [products]);

  const [selectedCategory, setSelectedCategory] = useState("전체");

  const filtered = useMemo(() => {
    if (selectedCategory === "전체") return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div>
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap mb-8 sm:mb-10">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm transition-colors border ${
                active
                  ? "bg-forest text-surface border-forest font-medium"
                  : "bg-surface text-ink-secondary border-hairline hover:border-forest/50 hover:text-forest"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-hairline bg-surface p-12 text-center text-ink-secondary">
          해당 카테고리에 등록된 상품이 아직 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => {
            const storeLink = product.buyUrl || siteConfig.store.url;
            return (
              <article
                key={product.slug}
                className="group flex flex-col bg-surface rounded-2xl border border-hairline overflow-hidden transition-all hover:border-forest/40 hover:shadow-sm"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-muted block"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface/92 text-forest backdrop-blur-sm border border-hairline/70">
                      {product.certification}
                    </span>
                    {!product.inStock && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-ink/80 text-surface">
                        수확 준비중
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                    <span className="text-earth font-medium">{product.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {product.origin}
                    </span>
                  </div>

                  <Link href={`/products/${product.slug}`} className="group/title">
                    <h2 className="font-serif text-xl font-semibold text-ink group-hover/title:text-forest transition-colors break-keep">
                      {product.title}
                    </h2>
                  </Link>

                  <p className="text-sm text-ink-secondary mt-2 line-clamp-2 break-keep flex-1">
                    {product.summary || product.subtitle}
                  </p>

                  <div className="mt-5 pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div className="flex items-baseline sm:block justify-between">
                      <p className="font-serif text-lg font-semibold text-forest">
                        {formatPrice(product.price)}
                      </p>
                      <p className="text-xs text-ink-muted">{product.unit}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:flex items-center gap-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center justify-center px-3 py-2 sm:py-1.5 rounded-full text-xs font-medium border border-hairline text-ink-secondary hover:border-forest hover:text-forest transition-colors"
                      >
                        자세히
                      </Link>
                      <a
                        href={storeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium bg-forest text-surface hover:bg-forest-dark transition-colors"
                      >
                        <span>구매하기</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
