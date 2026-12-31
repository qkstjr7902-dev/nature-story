import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CloudSun,
  MapPin,
  User,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getAllJournalPosts,
  getJournalPostBySlug,
  getProductBySlug,
} from "@/lib/content";
import { formatDate, formatPrice } from "@/lib/format";

interface JournalDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getAllJournalPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: JournalDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);
  if (!post) {
    return { title: "영농일지를 찾을 수 없습니다" };
  }
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/journal/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | 자연이야기 영농일지`,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `/journal/${post.slug}`,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | 자연이야기 영농일지`,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function JournalDetailPage({
  params,
}: JournalDetailPageProps) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [allPosts, relatedProduct] = await Promise.all([
    getAllJournalPosts(),
    post.relatedProduct
      ? getProductBySlug(post.relatedProduct)
      : Promise.resolve(null),
  ]);
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Link
        href="/journal"
        className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-forest transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>매거진 목록으로 돌아가기</span>
      </Link>

      <header className="space-y-5 pb-8 border-b border-hairline">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="px-3 py-1 rounded-full bg-muted text-earth font-medium">
            {post.category}
          </span>
          <span className="text-ink-muted">{post.readingTime}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-forest leading-snug break-keep">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed break-keep">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-sage" />
            {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-sage" />
            {post.farmLocation}
          </span>
          {post.weather && (
            <span className="inline-flex items-center gap-1.5">
              <CloudSun className="w-4 h-4 text-sage" />
              {post.weather}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <User className="w-4 h-4 text-sage" />
            {post.author}
          </span>
        </div>
      </header>

      <div className="relative my-10 rounded-3xl overflow-hidden border border-hairline bg-muted aspect-[16/9]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
      </div>

      <div
        className="editorial-prose max-w-3xl mx-auto"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {post.tags.length > 0 && (
        <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-hairline flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs bg-surface border border-hairline text-ink-secondary"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {relatedProduct && (
        <section className="max-w-3xl mx-auto mt-12">
          <div className="rounded-2xl bg-surface border border-hairline p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <Link
              href={`/products/${relatedProduct.slug}`}
              className="relative w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-muted shrink-0 block"
            >
              <Image
                src={relatedProduct.image}
                alt={relatedProduct.title}
                fill
                sizes="(max-width: 640px) 100vw, 128px"
                className="object-cover"
              />
            </Link>
            <div className="flex-1 min-w-0 space-y-1.5">
              <p className="text-xs font-medium text-earth">
                이 글에서 소개한 제철 상품
              </p>
              <Link href={`/products/${relatedProduct.slug}`}>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest hover:underline break-keep">
                  {relatedProduct.title}
                </h3>
              </Link>
              <p className="text-xs sm:text-sm text-ink-secondary line-clamp-2 break-keep">
                {relatedProduct.summary || relatedProduct.subtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="font-serif text-base font-semibold text-forest">
                  {formatPrice(relatedProduct.price)}{" "}
                  <span className="font-sans text-xs font-normal text-ink-muted">
                    / {relatedProduct.unit}
                  </span>
                </span>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/products/${relatedProduct.slug}`}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-hairline text-ink-secondary hover:border-forest hover:text-forest transition-colors"
                  >
                    상품 상세
                  </Link>
                  <a
                    href={relatedProduct.buyUrl || siteConfig.store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-medium bg-forest text-surface hover:bg-forest-dark transition-colors"
                  >
                    <span>스토어 구매</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {otherPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-hairline">
          <h2 className="font-serif text-2xl font-semibold text-forest mb-6">
            다른 이야기 이어서 읽기
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/journal/${other.slug}`}
                className="group rounded-2xl bg-surface border border-hairline overflow-hidden hover:border-forest/40 transition-colors"
              >
                <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                  <Image
                    src={other.coverImage}
                    alt={other.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-earth font-medium">
                    {other.category} · {formatDate(other.date)}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-forest transition-colors line-clamp-2 break-keep">
                    {other.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
