"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CalendarDays, MapPin, Sparkles } from "lucide-react";
import { seasonalCrops, type Month } from "@/config/seasonal-calendar";

const MONTHS: readonly Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

interface SeasonalCalendarProps {
  initialMonth: Month;
}

function getSeasonLabel(month: Month): string {
  if (month >= 3 && month <= 5) return "봄 제철";
  if (month >= 6 && month <= 8) return "여름 제철";
  if (month >= 9 && month <= 11) return "가을 제철";
  return "겨울 제철";
}

function getNextMonth(month: Month): Month {
  return month === 12 ? 1 : ((month + 1) as Month);
}

export function SeasonalCalendar({ initialMonth }: SeasonalCalendarProps) {
  const [selectedMonth, setSelectedMonth] = useState<Month>(initialMonth);
  const [showYearMatrix, setShowYearMatrix] = useState(false);

  const nextMonth = getNextMonth(selectedMonth);

  const { inSeason, upcoming } = useMemo(() => {
    const active = seasonalCrops
      .filter((crop) => crop.months.includes(selectedMonth))
      .sort((a, b) => {
        const aPeak = a.peakMonths.includes(selectedMonth) ? 0 : 1;
        const bPeak = b.peakMonths.includes(selectedMonth) ? 0 : 1;
        if (aPeak !== bPeak) return aPeak - bPeak;
        return (b.productSlug ? 1 : 0) - (a.productSlug ? 1 : 0);
      });

    const comingSoon = seasonalCrops.filter(
      (crop) =>
        !crop.months.includes(selectedMonth) && crop.months.includes(nextMonth)
    );

    return { inSeason: active, upcoming: comingSoon };
  }, [selectedMonth, nextMonth]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2 flex-1"
          role="tablist"
          aria-label="월별 제철 작물 선택"
        >
          {MONTHS.map((month) => {
            const isSelected = selectedMonth === month;
            const isCurrent = initialMonth === month;
            return (
              <button
                key={month}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedMonth(month)}
                className={`relative py-2.5 px-1 rounded-xl text-sm font-medium transition-all border ${
                  isSelected
                    ? "bg-forest text-surface border-forest shadow-xs"
                    : "bg-surface text-ink-secondary border-hairline hover:border-forest/50 hover:text-forest"
                }`}
              >
                <span>{month}월</span>
                {isCurrent && (
                  <span
                    className={`block w-1.5 h-1.5 rounded-full mx-auto mt-1 ${
                      isSelected ? "bg-canvas" : "bg-earth"
                    }`}
                    title="이번 달"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowYearMatrix((prev) => !prev)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline bg-surface text-xs font-medium text-forest hover:border-forest transition-colors shrink-0"
        >
          <CalendarDays className="w-4 h-4" />
          <span>{showYearMatrix ? "월별 카드로 보기" : "연간 수확표 보기"}</span>
        </button>
      </div>

      {showYearMatrix ? (
        <div className="space-y-2">
          <p className="md:hidden text-xs text-ink-muted text-right">
            ← 좌우로 밀어 전체 월 보기 →
          </p>
          <div className="rounded-2xl bg-surface border border-hairline overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="border-b border-hairline bg-muted/60 text-xs text-ink-muted">
                  <th className="sticky left-0 z-10 bg-muted py-3.5 px-4 sm:px-5 text-left font-semibold text-forest">
                    작물명
                  </th>
                  {MONTHS.map((m) => (
                    <th
                      key={m}
                      className={`py-3.5 px-2 text-center font-medium ${
                        m === initialMonth ? "text-earth font-bold" : ""
                      }`}
                    >
                      {m}월
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {seasonalCrops.map((crop) => (
                  <tr
                    key={crop.id}
                    className="border-b border-hairline last:border-b-0 hover:bg-canvas/60 transition-colors"
                  >
                    <td className="sticky left-0 z-10 bg-surface py-3.5 px-4 sm:px-5 border-r border-hairline/60 sm:border-r-0">
                      {crop.productSlug ? (
                        <Link
                          href={`/products/${crop.productSlug}`}
                          className="font-medium text-forest hover:underline block whitespace-nowrap"
                        >
                          {crop.name}
                        </Link>
                      ) : (
                        <span className="font-medium text-ink block whitespace-nowrap">
                          {crop.name}
                        </span>
                      )}
                      <span className="block text-xs text-ink-muted whitespace-nowrap">
                        {crop.origin} · {crop.category}
                      </span>
                    </td>
                    {MONTHS.map((m) => {
                      const isPeak = crop.peakMonths.includes(m);
                      const isAvailable = crop.months.includes(m);
                      return (
                        <td key={m} className="py-3.5 px-1.5 text-center">
                          {isPeak ? (
                            <span
                              className="inline-block w-5 h-5 rounded-full bg-forest"
                              title={`${m}월 절정기`}
                            />
                          ) : isAvailable ? (
                            <span
                              className="inline-block w-5 h-5 rounded-full bg-sage/35"
                              title={`${m}월 출하`}
                            />
                          ) : (
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-hairline" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3 bg-muted/40 border-t border-hairline flex flex-wrap items-center gap-4 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-forest inline-block" />
                가장 맛있는 절정기
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-sage/35 inline-block" />
                수확·출하 가능
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-forest text-surface text-xs font-medium">
                {selectedMonth}월 · {getSeasonLabel(selectedMonth)}
              </span>
              {selectedMonth === initialMonth && (
                <span className="text-xs font-medium text-earth">
                  현재 수확 시즌
                </span>
              )}
            </div>
            <p className="text-xs text-ink-muted">
              총 {inSeason.length}개 제철 작물 출하
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {inSeason.map((crop) => {
              const isPeak = crop.peakMonths.includes(selectedMonth);
              return (
                <div
                  key={crop.id}
                  className="rounded-2xl bg-surface border border-hairline p-6 flex flex-col justify-between gap-4 hover:border-forest/40 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-earth font-medium">
                        {crop.category}
                      </span>
                      {isPeak ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-forest/10 text-forest">
                          <Sparkles className="w-3 h-3" />
                          절정기
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-muted text-ink-secondary">
                          수확 중
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-ink break-keep">
                      {crop.name}
                    </h3>

                    <p className="text-sm text-ink-secondary leading-relaxed break-keep">
                      {crop.note}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="w-3.5 h-3.5 text-sage" />
                      {crop.origin}
                    </span>

                    {crop.productSlug ? (
                      <Link
                        href={`/products/${crop.productSlug}`}
                        className="inline-flex items-center gap-1 font-medium text-forest hover:gap-1.5 transition-all"
                      >
                        <span>상품 보기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <span className="text-ink-muted">산지 직송 예정</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {upcoming.length > 0 && (
            <div className="rounded-2xl bg-muted/60 border border-hairline px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium text-forest">
                  {nextMonth}월 출하 예정:
                </span>
                {upcoming.map((crop) => (
                  <span
                    key={crop.id}
                    className="px-3 py-1 rounded-full bg-surface border border-hairline text-xs text-ink-secondary"
                  >
                    {crop.name} ({crop.origin})
                  </span>
                ))}
              </div>
              <Link
                href="/journal"
                className="text-xs font-medium text-forest hover:underline shrink-0"
              >
                영농일지에서 생육 현황 보기 →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
