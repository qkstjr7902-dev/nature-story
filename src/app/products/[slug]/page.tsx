import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Calendar,
  MapPin,
  Package,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllProducts, getProductBySlug } from "@/lib/content";
import { formatPrice } from "@/lib/format";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "상품을 찾을 수 없습니다" };
  }
  const description = product.summary || product.subtitle;
  return {
    title: product.title,
    description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.title} | ${siteConfig.name}`,
      description,
      type: "website",
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.image,
          width: 1200,
          height: 900,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.title} | ${siteConfig.name}`,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const relatedProducts = allProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 2);

  const buyUrl = product.buyUrl || siteConfig.store.url;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 pb-24 sm:py-16">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-forest transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>상품 목록으로 돌아가기</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-14 border-b border-hairline">
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden border border-hairline bg-muted aspect-[4/3]">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-forest text-surface">
              {product.certification}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-earth">
              {product.category}
            </span>
            {!product.inStock && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-ink text-surface">
                수확 준비중
              </span>
            )}
          </div>

          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest leading-tight break-keep">
              {product.title}
            </h1>
            {product.subtitle && (
              <p className="mt-2.5 text-base text-ink-secondary break-keep">
                {product.subtitle}
              </p>
            )}
          </div>

          <div className="pt-2 pb-4 border-y border-hairline flex items-baseline justify-between">
            <span className="font-serif text-3xl font-semibold text-forest">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-ink-muted">{product.unit}</span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-hairline">
              <MapPin className="w-4 h-4 text-sage mt-0.5 shrink-0" />
              <div>
                <dt className="text-xs text-ink-muted">산지</dt>
                <dd className="font-medium text-ink">{product.origin}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-hairline">
              <Award className="w-4 h-4 text-sage mt-0.5 shrink-0" />
              <div>
                <dt className="text-xs text-ink-muted">친환경 인증</dt>
                <dd className="font-medium text-ink">{product.certification}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-hairline">
              <Calendar className="w-4 h-4 text-sage mt-0.5 shrink-0" />
              <div>
                <dt className="text-xs text-ink-muted">제철 시기</dt>
                <dd className="font-medium text-ink">{product.season}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-hairline">
              <Package className="w-4 h-4 text-sage mt-0.5 shrink-0" />
              <div>
                <dt className="text-xs text-ink-muted">규격 / 포장</dt>
                <dd className="font-medium text-ink">{product.unit}</dd>
              </div>
            </div>
          </dl>

          <div className="pt-2 space-y-2.5">
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest text-surface px-6 py-4 text-base font-medium hover:bg-forest-dark transition-colors"
            >
              <span>네이버 스마트스토어에서 구매하기</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <p className="text-xs text-center text-ink-muted">
              외부 스토어로 이동하여 안전하게 주문·결제하실 수 있습니다.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 max-w-3xl">
        <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-2">
          Product Story
        </p>
        <div
          className="editorial-prose"
          dangerouslySetInnerHTML={{ __html: product.contentHtml }}
        />
      </section>

      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-hairline">
          <h2 className="font-serif text-2xl font-semibold text-forest mb-6">
            함께 보기 좋은 제철 상품
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedProducts.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="group flex items-center gap-5 p-4 rounded-2xl bg-surface border border-hairline hover:border-forest/40 transition-colors"
              >
                <div className="relative w-24 h-20 sm:w-28 sm:h-24 rounded-xl overflow-hidden bg-muted shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-earth font-medium">{item.category}</p>
                  <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-forest transition-colors truncate">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-forest mt-1">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-surface/95 backdrop-blur-md border-t border-hairline px-4 py-3 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-serif text-lg font-semibold text-forest leading-tight">
              {formatPrice(product.price)}
            </p>
            <p className="text-[11px] text-ink-muted truncate">{product.unit}</p>
          </div>
          <a
            href={buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-forest text-surface px-5 py-3 text-sm font-medium hover:bg-forest-dark transition-colors shrink-0"
          >
            <span>스마트스토어 구매</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
