import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "문의·오시는 길",
  description: `${siteConfig.name} 고객센터 연락처, 운영시간, 스토어 안내 및 오시는 길입니다.`,
};

export default function ContactPage() {
  const { contact, store } = siteConfig;

  return (
    <div>
      <section className="border-b border-hairline bg-muted/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <p className="font-display text-xs tracking-[0.24em] text-earth uppercase mb-3">
            Contact &amp; Store
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
            문의 및 오시는 길
          </h1>
          <p className="mt-4 text-base text-ink-secondary max-w-2xl leading-relaxed break-keep">
            상품 주문, 배송 문의, 제철 농산물 입점·제휴에 대해 궁금한 점이 있으시면 언제든
            편하게 연락해 주세요.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16 space-y-10">
        {/* 주요 연락 채널 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-surface border border-hairline p-7 space-y-4">
            <span className="w-10 h-10 rounded-full bg-forest/10 text-forest flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs text-ink-muted mb-1">고객센터 전화</p>
              <p className="font-serif text-2xl font-semibold text-forest">
                {contact.phone}
              </p>
            </div>
            <p className="text-xs text-ink-secondary flex items-start gap-1.5">
              <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-sage" />
              <span>{contact.hours}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-surface border border-hairline p-7 space-y-4">
            <span className="w-10 h-10 rounded-full bg-forest/10 text-forest flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs text-ink-muted mb-1">이메일 문의</p>
              <a
                href={`mailto:${contact.email}`}
                className="font-serif text-xl font-semibold text-forest hover:underline break-all"
              >
                {contact.email}
              </a>
            </div>
            <p className="text-xs text-ink-secondary">
              생산자 입점 제안, 대량 주문, 협업 문의는 이메일로 보내주시면 빠르게 회신드립니다.
            </p>
          </div>

          <div className="rounded-2xl bg-forest text-canvas p-7 flex flex-col justify-between space-y-4">
            <span className="w-10 h-10 rounded-full bg-canvas/15 text-canvas flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs text-canvas/65 mb-1">공식 온라인 스토어</p>
              <p className="font-serif text-xl font-semibold">
                {store.label}
              </p>
            </div>
            <a
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-canvas border-b border-canvas/40 pb-1 w-fit hover:border-canvas transition-colors"
            >
              <span>스토어로 이동하기</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 오시는 길 & 사업자 정보 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 rounded-2xl bg-surface border border-hairline p-7 sm:p-9 space-y-5">
            <div className="flex items-center gap-2 text-earth text-xs font-medium uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Location</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              오시는 길
            </h2>
            <p className="text-base text-ink leading-relaxed break-keep">
              {contact.address}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed break-keep">
              방문 상담이나 산지 물류센터 견학을 원하실 경우, 원활한 안내를 위해 사전에 전화 또는
              이메일로 일정을 조율해 주세요.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={contact.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest text-surface px-5 py-2.5 text-sm font-medium hover:bg-forest-dark transition-colors"
              >
                <span>네이버 지도에서 보기</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={contact.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas text-forest px-5 py-2.5 text-sm font-medium hover:border-forest transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>카카오톡 채널 문의</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-muted/60 border border-hairline p-7 sm:p-9 space-y-5">
            <p className="font-display text-xs tracking-[0.22em] text-earth uppercase">
              Company Info
            </p>
            <h2 className="font-serif text-2xl font-semibold text-forest">
              사업자 정보
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 py-2 border-b border-hairline">
                <dt className="text-ink-muted">상호명</dt>
                <dd className="font-medium text-ink">{contact.companyName}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-hairline">
                <dt className="text-ink-muted">대표자</dt>
                <dd className="font-medium text-ink">{contact.ceo}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2 border-b border-hairline">
                <dt className="text-ink-muted">사업자등록번호</dt>
                <dd className="font-medium text-ink">{contact.businessNumber}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2">
                <dt className="text-ink-muted">통신판매업신고</dt>
                <dd className="font-medium text-ink">{contact.mailOrderNumber}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
