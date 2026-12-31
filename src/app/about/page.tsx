import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "브랜드 스토리",
  description: `${siteConfig.name}가 건강한 흙과 친환경 농가와 함께 걸어온 이야기를 소개합니다.`,
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-hairline bg-muted/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-3">
            Brand Story
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-forest leading-tight whitespace-pre-line break-keep">
            {siteConfig.about.heroTitle}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed break-keep">
            {siteConfig.about.heroDescription}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-hairline bg-muted aspect-[4/3]">
              <Image
                src={siteConfig.about.storyImage}
                alt={siteConfig.about.storyImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              {siteConfig.about.storyHeading}
            </h2>
            <div className="space-y-4 text-base text-ink-secondary leading-relaxed break-keep">
              {siteConfig.about.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/journal"
                className="inline-flex items-center gap-2 rounded-full bg-forest text-surface px-5 py-2.5 text-sm font-medium hover:bg-forest-dark transition-colors"
              >
                <span>매거진 · 영농일지 보기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface text-forest px-5 py-2.5 text-sm font-medium hover:border-forest transition-colors"
              >
                <span>{siteConfig.store.shortLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/60 border-y border-hairline py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-12 space-y-2">
            <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
              Core Values
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              자연이야기의 유통 기준
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.values.map((val) => (
              <div
                key={val.number}
                className="rounded-2xl bg-surface border border-hairline p-7 space-y-3"
              >
                <span className="font-display text-3xl text-earth/80 italic block">
                  {val.number}
                </span>
                <h3 className="font-serif text-xl font-semibold text-forest break-keep">
                  {val.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed break-keep">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="mb-12 space-y-2">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
            History
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
            자연이야기가 걸어온 길
          </h2>
        </div>

        <div className="space-y-6">
          {siteConfig.about.milestones.map((item) => (
            <div
              key={item.year}
              className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 p-6 sm:p-8 rounded-2xl bg-surface border border-hairline items-start"
            >
              <div className="sm:col-span-3">
                <span className="font-display text-3xl font-semibold text-forest">
                  {item.year}
                </span>
              </div>
              <div className="sm:col-span-9 space-y-2">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed break-keep">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
