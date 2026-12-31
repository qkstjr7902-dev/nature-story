import Link from "next/link";
import { ArrowUpRight, Sprout } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-forest text-canvas/90 mt-16 sm:mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-canvas/15">
          {/* 브랜드 소개 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-canvas/15 text-canvas flex items-center justify-center">
                <Sprout className="w-4 h-4" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-canvas">
                  {siteConfig.name}
                </p>
                <p className="font-display text-[10px] tracking-[0.22em] text-canvas/60 uppercase">
                  {siteConfig.englishName}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-canvas/75 max-w-sm break-keep">
              {siteConfig.description}
            </p>
            <div className="pt-2">
              <a
                href={siteConfig.store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-canvas border-b border-canvas/40 pb-0.5 hover:border-canvas transition-colors"
              >
                <span>{siteConfig.store.label}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 메뉴 */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-display text-xs tracking-[0.2em] text-canvas/55 uppercase">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-canvas/80 hover:text-canvas transition-colors">
                  홈
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-canvas/80 hover:text-canvas transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 고객센터 및 사업자 정보 */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-display text-xs tracking-[0.2em] text-canvas/55 uppercase">
              Contact
            </p>
            <div className="space-y-1.5 text-sm text-canvas/80">
              <p className="text-lg font-serif text-canvas">{siteConfig.contact.phone}</p>
              <p className="text-xs text-canvas/65">{siteConfig.contact.hours}</p>
              <p className="pt-2">{siteConfig.contact.email}</p>
              <p className="break-keep">{siteConfig.contact.address}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-canvas/55">
          <div className="space-y-1">
            <p>
              상호명: {siteConfig.contact.companyName} | 대표: {siteConfig.contact.ceo} | 사업자등록번호:{" "}
              {siteConfig.contact.businessNumber}
            </p>
            <p>통신판매업신고: {siteConfig.contact.mailOrderNumber}</p>
          </div>
          <p className="shrink-0">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
