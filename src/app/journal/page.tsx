import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllJournalPosts } from "@/lib/content";
import { JournalCatalog } from "@/components/JournalCatalog";

export const metadata: Metadata = {
  title: "매거진 · 영농일지",
  description: `${siteConfig.name}의 산지 영농일지, 제철 보관·레시피, 농부 인터뷰, 친환경 상식 가이드 아카이브입니다.`,
};

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <div>
      <section className="border-b border-hairline bg-muted/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-3">
            Nature Story Magazine
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            자연이야기 매거진
          </h1>
          <p className="mt-4 text-base text-ink-secondary max-w-2xl leading-relaxed break-keep">
            산지의 생생한 영농일지부터 제철 채소 보관·레시피, 생산자 인터뷰, 친환경 상식까지.
            식탁을 더 건강하고 풍요롭게 만드는 이야기를 기록합니다.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <JournalCatalog posts={posts} />
      </section>
    </div>
  );
}
