import type { Month } from "@/config/seasonal-calendar";

export function formatPrice(price: number): string {
  const safePrice = Number.isFinite(price) ? price : 0;
  return new Intl.NumberFormat("ko-KR").format(safePrice) + "원";
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function getCurrentKstMonth(): Month {
  const monthText = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    month: "numeric",
  }).format(new Date());
  const parsed = Number(monthText);
  if (parsed >= 1 && parsed <= 12) {
    return parsed as Month;
  }
  return 1;
}
