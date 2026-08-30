import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

/**
 * Hand-rolled compact formatting instead of Intl's `notation: "compact"` —
 * that option renders inconsistently between Node's ICU (server) and the
 * browser's (client), e.g. "£10K" vs "£10.0k", which breaks hydration.
 */
export function formatGBP(value: number, compact = false): string {
  if (!compact) return gbpFormatter.format(value);

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000) return `${sign}£${trimDecimal(abs / 1_000_000)}m`;
  if (abs >= 1_000) return `${sign}£${trimDecimal(abs / 1_000)}k`;
  return `${sign}£${abs}`;
}

function trimDecimal(value: number): string {
  return (Math.round(value * 10) / 10).toFixed(1).replace(/\.0$/, "");
}

export function formatGBPRange(min: number, max: number, compact = true): string {
  return `${formatGBP(min, compact)} – ${formatGBP(max, compact)}`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-GB").format(value);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function relativeTime(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return "today";
  if (days === 1) return "1 day ago";
  if (days < 30) return `${days} days ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} mo ago`;
  const years = Math.round(months / 12);
  return `${years} yr ago`;
}
