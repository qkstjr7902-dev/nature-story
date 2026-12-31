"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Sprout, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        {/* 브랜드 로고 */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-8 h-8 rounded-full bg-forest text-surface flex items-center justify-center transition-transform group-hover:scale-105">
            <Sprout className="w-4 h-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-forest">
              {siteConfig.name}
            </span>
            <span className="font-display text-[10px] tracking-[0.22em] text-ink-muted uppercase mt-0.5">
              {siteConfig.englishName}
            </span>
          </div>
        </Link>

        {/* 데스크톱 내비게이션 */}
        <nav className="hidden md:flex items-center gap-8" aria-label="주 메뉴">
          {siteConfig.nav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-tight transition-colors py-1 border-b-2 ${
                  isActive
                    ? "text-forest font-semibold border-forest"
                    : "text-ink-secondary hover:text-forest border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 데스크톱 외부 스토어 CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={siteConfig.store.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest text-surface px-4 py-2 text-xs font-medium tracking-wide hover:bg-forest-dark transition-colors"
          >
            <span>{siteConfig.store.shortLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 모바일 메뉴 버튼 */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg text-forest hover:bg-muted transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* 모바일 드롭다운 메뉴 */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-hairline px-4 py-4 space-y-1.5 shadow-sm">
          {siteConfig.nav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-3 rounded-xl text-base transition-colors ${
                  isActive
                    ? "bg-forest/8 text-forest font-semibold"
                    : "text-ink-secondary hover:bg-muted/60 hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-hairline">
            <a
              href={siteConfig.store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-forest text-surface px-5 py-3 text-sm font-medium hover:bg-forest-dark transition-colors"
            >
              <span>{siteConfig.store.label}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
