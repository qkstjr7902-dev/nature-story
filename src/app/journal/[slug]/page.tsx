import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CloudSun, MapPin, User } from "lucide-react";
import {
  formatDate,
  getAllJournalPosts,
  getJournalPostBySlug,
} from "@/lib/content";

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

  const allPosts = await getAllJournalPosts();
  const otherPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Link
        href="/journal"
        className="inline-flex items-center gap-1.5 text-sm text-ink-secondary hover:text-forest transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>영농일지 목록으로 돌아가기</span>
      </Link>

      {/* 아티클 헤더 */}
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

        {/* 산지 메타데이터 바 */}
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

      {/* 커버 사진 */}
      <div className="my-10 rounded-3xl overflow-hidden border border-hairline bg-muted aspect-[16/9]">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 본문 */}
      <div
        className="editorial-prose max-w-3xl mx-auto"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* 태그 */}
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

      {/* 다른 영농일지 */}
      {otherPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-hairline">
          <h2 className="font-serif text-2xl font-semibold text-forest mb-6">
            다른 영농일지 이어서 읽기
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/journal/${other.slug}`}
                className="group rounded-2xl bg-surface border border-hairline overflow-hidden hover:border-forest/40 transition-colors"
              >
                <div className="aspect-[16/10] bg-muted overflow-hidden">
                  <img
                    src={other.coverImage}
                    alt={other.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
