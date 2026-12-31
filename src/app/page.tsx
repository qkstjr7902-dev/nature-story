import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, Leaf, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllJournalPosts, getAllProducts } from "@/lib/content";
import { formatDate, formatPrice, getCurrentKstMonth } from "@/lib/format";
import { SeasonalCalendar } from "@/components/SeasonalCalendar";

export default async function HomePage() {
  const [products, journalPosts] = await Promise.all([
    getAllProducts(),
    getAllJournalPosts(),
  ]);

  const currentMonth = getCurrentKstMonth();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3);

  const [latestPost, ...secondaryPosts] = journalPosts.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <p className="font-display text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] text-earth uppercase font-medium">
                {siteConfig.hero.eyebrow}
              </p>

              <h1 className="font-serif text-[1.85rem] sm:text-4xl lg:text-[2.85rem] font-semibold text-forest leading-[1.3] tracking-tight break-keep">
                {siteConfig.hero.titleLine1}
                <br />
                {siteConfig.hero.titleLine2}
              </h1>

              <p className="text-[15px] sm:text-lg text-ink-secondary leading-relaxed max-w-xl break-keep">
                {siteConfig.hero.subtitle}
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
                <Link
                  href={siteConfig.hero.primaryCta.href}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-forest text-surface px-4 sm:px-6 py-3.5 text-sm font-medium hover:bg-forest-dark transition-colors"
                >
                  <span>{siteConfig.hero.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  href={siteConfig.hero.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface text-forest border border-hairline px-4 sm:px-6 py-3.5 text-sm font-medium hover:border-forest transition-colors"
                >
                  <span>{siteConfig.hero.secondaryCta.label}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-hairline bg-muted shadow-sm aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src={siteConfig.hero.image}
                  alt={siteConfig.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-3 rounded-xl sm:rounded-2xl bg-surface/92 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3 border border-hairline/80">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-forest/10 text-forest flex items-center justify-center shrink-0">
                      <Leaf className="w-4 h-4" />
                    </span>
                    <div className="text-xs leading-snug min-w-0">
                      <p className="font-semibold text-forest truncate">산지 직송 제철 큐레이션</p>
                      <p className="text-ink-muted truncate">친환경·무농약 인증 농가와 함께합니다</p>
                    </div>
                  </div>
                  <a
                    href={siteConfig.store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline shrink-0"
                  >
                    <span>스토어</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/70 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {siteConfig.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary break-keep">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
              Seasonal Selection
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
              지금 가장 맛있는 제철 먹거리
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:gap-2.5 transition-all"
          >
            <span>전체 상품 보기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayProducts.map((product) => {
            const buyUrl = product.buyUrl || siteConfig.store.url;
            return (
              <article
                key={product.slug}
                className="group flex flex-col bg-surface rounded-2xl border border-hairline overflow-hidden hover:border-forest/40 transition-all"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-muted block"
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-surface/92 text-forest backdrop-blur-sm border border-hairline/70">
                    {product.certification}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                    <span className="text-earth font-medium">{product.category}</span>
                    <span>{product.origin}</span>
                  </div>
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-serif text-xl font-semibold text-ink group-hover:text-forest transition-colors break-keep">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-ink-secondary line-clamp-2 break-keep flex-1">
                    {product.summary || product.subtitle}
                  </p>

                  <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between">
                    <div>
                      <p className="font-serif text-lg font-semibold text-forest">
                        {formatPrice(product.price)}
                      </p>
                      <p className="text-xs text-ink-muted">{product.unit}</p>
                    </div>
                    <a
                      href={buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-forest text-surface px-3.5 py-1.5 text-xs font-medium hover:bg-forest-dark transition-colors"
                    >
                      <span>구매하기</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="seasonal-calendar"
        className="border-t border-hairline bg-surface/60 py-20 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
                Harvest Calendar
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                자연이야기 제철 수확 캘린더
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary break-keep">
                월을 선택해 지금 가장 맛있는 제철 농산물과 다음 달 출하 예정 작물을 확인해 보세요.
              </p>
            </div>
          </div>

          <SeasonalCalendar initialMonth={currentMonth} />
        </div>
      </section>

      <section className="bg-muted/60 border-y border-hairline py-20 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
                Nature Story Magazine
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                자연이야기 매거진 · 영농일지
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:gap-2.5 transition-all"
            >
              <span>매거진 전체보기</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {latestPost && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <article className="lg:col-span-7 group bg-surface rounded-2xl border border-hairline overflow-hidden flex flex-col hover:border-forest/40 transition-colors">
                <Link
                  href={`/journal/${latestPost.slug}`}
                  className="relative aspect-[16/10] overflow-hidden bg-muted block"
                >
                  <Image
                    src={latestPost.coverImage}
                    alt={latestPost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-muted text-earth font-medium">
                        {latestPost.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(latestPost.date)}
                      </span>
                    </div>
                    <Link href={`/journal/${latestPost.slug}`}>
                      <h3 className="font-serif text-2xl font-semibold text-ink group-hover:text-forest transition-colors leading-snug break-keep">
                        {latestPost.title}
                      </h3>
                    </Link>
                    <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed break-keep">
                      {latestPost.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-hairline flex items-center justify-between text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-sage" />
                      {latestPost.farmLocation}
                    </span>
                    <Link
                      href={`/journal/${latestPost.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-forest"
                    >
                      <span>읽어보기</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>

              <div className="lg:col-span-5 flex flex-col gap-6">
                {secondaryPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="group bg-surface rounded-2xl border border-hairline overflow-hidden flex-1 flex flex-col justify-between hover:border-forest/40 transition-colors"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
                      <Link
                        href={`/journal/${post.slug}`}
                        className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[150px] overflow-hidden bg-muted block"
                      >
                        <Image
                          src={post.coverImage}
                          alt={post.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 22vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                      <div className="sm:col-span-7 p-5 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] text-earth font-medium mb-1.5">
                            {post.category} · {formatDate(post.date)}
                          </p>
                          <Link href={`/journal/${post.slug}`}>
                            <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-forest transition-colors leading-snug line-clamp-2 break-keep">
                              {post.title}
                            </h3>
                          </Link>
                          <p className="mt-2 text-xs sm:text-sm text-ink-secondary line-clamp-2 break-keep">
                            {post.excerpt}
                          </p>
                        </div>
                        <p className="mt-3 text-[11px] text-ink-muted inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-sage" />
                          {post.farmLocation}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl mb-14 space-y-3">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase">
            Our Philosophy
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest break-keep">
            자연이야기가 지키는 세 가지 약속
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.values.map((val) => (
            <div
              key={val.number}
              className="rounded-2xl bg-surface border border-hairline p-7 sm:p-8 space-y-4"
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
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-forest text-canvas px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="font-display text-xs tracking-[0.24em] text-canvas/65 uppercase">
              Direct From Farm
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug break-keep">
              오늘 수확한 제철 친환경 농산물을
              <br />
              스토어에서 바로 만나보세요.
            </h2>
            <p className="text-sm text-canvas/75 break-keep">
              산지 직송으로 신선하게 포장해 문 앞까지 안전하게 보내드립니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={siteConfig.store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-canvas text-forest px-6 py-3.5 text-sm font-semibold hover:bg-muted transition-colors"
            >
              <span>{siteConfig.store.label}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-canvas/30 text-canvas px-6 py-3.5 text-sm font-medium hover:bg-canvas/10 transition-colors"
            >
              <span>브랜드 스토리</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
