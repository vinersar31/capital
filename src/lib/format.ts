import type { Currency } from "./types";

const moneyCache = new Map<string, Intl.NumberFormat>();

/** Format a money amount in the given currency using the Romanian locale. */
export function formatMoney(
  amount: number,
  currency: Currency,
  opts: { maximumFractionDigits?: number; minimumFractionDigits?: number } = {},
): string {
  const value = Number.isFinite(amount) ? amount : 0;

  const min = opts.minimumFractionDigits ?? 0;
  const max = opts.maximumFractionDigits ?? 0;
  const cacheKey = `${currency}-${min}-${max}`;

  let formatter = moneyCache.get(cacheKey);
  if (!formatter) {
    formatter = new Intl.NumberFormat("ro-RO", {
      style: "currency",
      currency,
      minimumFractionDigits: min,
      maximumFractionDigits: max,
    });
    moneyCache.set(cacheKey, formatter);
  }

  return formatter.format(value);
}

const compactMoneyCache = new Map<Currency, Intl.NumberFormat>();

/** Compact money for tight spaces, e.g. "1,2 mil. RON". */
export function formatCompactMoney(amount: number, currency: Currency): string {
  const value = Number.isFinite(amount) ? amount : 0;

  let formatter = compactMoneyCache.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat("ro-RO", {
      style: "currency",
      currency,
      notation: "compact",
      maximumFractionDigits: 1,
    });
    compactMoneyCache.set(currency, formatter);
  }
  return formatter.format(value);
}

const compactNumberFormatter = new Intl.NumberFormat("ro-RO", {
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Plain compact number, e.g. "12,3K". */
export function formatCompactNumber(value: number): string {
  return compactNumberFormatter.format(Number.isFinite(value) ? value : 0);
}

const percentCache = new Map<number, Intl.NumberFormat>();

export function formatPercent(fraction: number, digits = 1): string {
  const value = Number.isFinite(fraction) ? fraction : 0;

  let formatter = percentCache.get(digits);
  if (!formatter) {
    formatter = new Intl.NumberFormat("ro-RO", {
      style: "percent",
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    percentCache.set(digits, formatter);
  }

  return formatter.format(value);
}

/** Signed percent with explicit + / − sign, e.g. "+3,4%". */
export function formatSignedPercent(fraction: number, digits = 1): string {
  const sign = fraction > 0 ? "+" : fraction < 0 ? "−" : "";
  return sign + formatPercent(Math.abs(fraction), digits);
}

const dateFormatter = new Intl.DateTimeFormat("ro-RO", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export function formatDate(date: string | number | Date): string {
  return dateFormatter.format(new Date(date));
}

const monthFormatter = new Intl.DateTimeFormat("ro-RO", {
  month: "short",
  year: "2-digit",
});

export function formatMonth(date: string | number | Date): string {
  return monthFormatter.format(new Date(date));
}

const dateTimeFormatter = new Intl.DateTimeFormat("ro-RO", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** Full date + time, e.g. "28 iun. 2026, 14:30". */
export function formatDateTime(date: string | number | Date): string {
  return dateTimeFormatter.format(new Date(date));
}

/** Human-friendly relative time, e.g. "just now", "5m ago", "3d ago". */
export function formatRelativeTime(date: number | Date): string {
  const then = date instanceof Date ? date.getTime() : date;
  const diff = Date.now() - then;
  if (!Number.isFinite(diff)) return "—";
  const sec = Math.round(diff / 1000);
  if (sec < 45) return "just now";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.round(hr / 24);
  if (day < 30) return `${day}d ago`;
  return formatDate(then);
}
