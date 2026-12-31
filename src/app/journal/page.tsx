import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllJournalPosts } from "@/lib/content";
import { JournalCatalog } from "@/components/JournalCatalog";

export const metadata: Metadata = {
  title: "영농일지",
  description: `${siteConfig.name} 협력 농가의 파종, 토양 관리, 수확의 기록을 담은 영농일지 아카이브입니다.`,
};

export default async function JournalPage() {
  const posts = await getAllJournalPosts();

  return (
    <div>
      <section className="border-b border-hairline bg-muted/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-3">
            Farming Journal
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            산지의 기록, 영농일지
          </h1>
          <p className="mt-4 text-base text-ink-secondary max-w-2xl leading-relaxed break-keep">
            계절마다 달라지는 밭의 날씨, 건강한 흙을 만드는 과정, 그리고 새벽 수확의 순간까지.
            자연이야기의 먹거리가 자라는 현장을 있는 그대로 기록합니다.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <JournalCatalog posts={posts} />
      </section>
    </div>
  );
}
