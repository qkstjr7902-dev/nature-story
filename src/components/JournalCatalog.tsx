"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import type { JournalPost } from "@/lib/content";

interface JournalCatalogProps {
  posts: JournalPost[];
}

function formatKoreanDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function JournalCatalog({ posts }: JournalCatalogProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["전체", ...unique];
  }, [posts]);

  const [selectedCategory, setSelectedCategory] = useState("전체");

  const filtered = useMemo(() => {
    if (selectedCategory === "전체") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const [leadPost, ...restPosts] = filtered;

  return (
    <div>
      {/* 카테고리 필터 (모바일 가로 스와이프 지원) */}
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

      {!leadPost ? (
        <div className="rounded-2xl border border-hairline bg-surface p-12 text-center text-ink-secondary">
          아직 등록된 영농일지가 없습니다.
        </div>
      ) : (
        <div className="space-y-10">
          {/* 최신 대표 영농일지 (매거진 가로형 피처 카드) */}
          <article className="group grid grid-cols-1 lg:grid-cols-12 bg-surface rounded-2xl border border-hairline overflow-hidden hover:border-forest/40 transition-colors">
            <Link
              href={`/journal/${leadPost.slug}`}
              className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-muted block"
            >
              <img
                src={leadPost.coverImage}
                alt={leadPost.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-muted text-earth font-medium">
                    {leadPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatKoreanDate(leadPost.date)}
                  </span>
                </div>

                <Link href={`/journal/${leadPost.slug}`}>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink group-hover:text-forest transition-colors leading-snug break-keep">
                    {leadPost.title}
                  </h2>
                </Link>

                <p className="mt-4 text-sm sm:text-base text-ink-secondary leading-relaxed break-keep">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-hairline flex items-center justify-between text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-sage" />
                  {leadPost.farmLocation}
                </span>
                <Link
                  href={`/journal/${leadPost.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:gap-2 transition-all"
                >
                  <span>읽어보기</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* 나머지 영농일지 목록 */}
          {restPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {restPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col bg-surface rounded-2xl border border-hairline overflow-hidden hover:border-forest/40 transition-colors"
                >
                  <Link
                    href={`/journal/${post.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-muted block"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted mb-3">
                      <span className="text-earth font-medium">{post.category}</span>
                      <span>·</span>
                      <span>{formatKoreanDate(post.date)}</span>
                      <span>·</span>
                      <span>{post.readingTime}</span>
                    </div>

                    <Link href={`/journal/${post.slug}`}>
                      <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-forest transition-colors leading-snug break-keep">
                        {post.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-sm text-ink-secondary leading-relaxed line-clamp-2 break-keep flex-1">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-sage" />
                        {post.farmLocation}
                      </span>
                      <Link
                        href={`/journal/${post.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-forest hover:gap-1.5 transition-all"
                      >
                        <span>자세히 보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
