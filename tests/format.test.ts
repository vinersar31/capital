import { describe, expect, it, vi, beforeAll, afterAll } from "vitest";
import {
  formatMoney,
  formatPercent,
  formatSignedPercent,
  formatDate,
  formatMonth,
  formatDateTime,
  formatRelativeTime,
} from "../src/lib/format";

describe("formatSignedPercent", () => {
  it("prefixes a plus sign for positive values", () => {
    expect(formatSignedPercent(0.05).startsWith("+")).toBe(true);
  });
  it("prefixes a minus sign (U+2212) for negative values", () => {
    expect(formatSignedPercent(-0.05).startsWith("\u2212")).toBe(true);
  });
  it("has no sign for zero", () => {
    const out = formatSignedPercent(0);
    expect(out.startsWith("+")).toBe(false);
    expect(out.startsWith("\u2212")).toBe(false);
  });
});

describe("formatPercent", () => {
  it("renders a percent string", () => {
    expect(formatPercent(0)).toContain("0");
    expect(formatPercent(0.5)).toContain("%");
  });
});

describe("formatMoney", () => {
  it("renders the amount", () => {
    expect(formatMoney(1000, "RON")).toMatch(/1/);
  });
  it("coerces a non-finite amount to zero", () => {
    expect(formatMoney(Number.NaN, "RON")).toContain("0");
  });
});

describe("formatDate", () => {
  it("formats date in Romanian locale", () => {
    const date = new Date(2023, 0, 15); // Jan 15, 2023
    expect(formatDate(date)).toContain("15 ian. 2023");
  });
});

describe("formatMonth", () => {
  it("formats month in Romanian locale", () => {
    const date = new Date(2023, 0, 15); // Jan 15, 2023
    expect(formatMonth(date)).toContain("ian. 23");
  });
});

describe("formatDateTime", () => {
  it("formats date and time in Romanian locale", () => {
    const date = new Date(2023, 0, 15, 14, 30); // Jan 15, 2023, 14:30
    expect(formatDateTime(date)).toContain("15 ian. 2023, 14:30");
  });
});

describe("formatRelativeTime", () => {
  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2023, 5, 15, 12, 0, 0)); // June 15, 2023, 12:00:00
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it("returns '—' for non-finite dates", () => {
    expect(formatRelativeTime(Number.NaN)).toBe("—");
  });

  it("returns 'just now' for times less than 45 seconds ago", () => {
    const time = new Date(2023, 5, 15, 11, 59, 20).getTime(); // 40 seconds ago
    expect(formatRelativeTime(time)).toBe("just now");
  });

  it("returns minutes ago for times less than 60 minutes ago", () => {
    const time = new Date(2023, 5, 15, 11, 45, 0).getTime(); // 15 minutes ago
    expect(formatRelativeTime(time)).toBe("15m ago");
    const time2 = new Date(2023, 5, 15, 11, 59, 0).getTime(); // 1 minute ago
    expect(formatRelativeTime(time2)).toBe("1m ago");
  });

  it("returns hours ago for times less than 24 hours ago", () => {
    const time = new Date(2023, 5, 15, 9, 0, 0).getTime(); // 3 hours ago
    expect(formatRelativeTime(time)).toBe("3h ago");
  });

  it("returns days ago for times less than 30 days ago", () => {
    const time = new Date(2023, 5, 10, 12, 0, 0).getTime(); // 5 days ago
    expect(formatRelativeTime(time)).toBe("5d ago");
  });

  it("returns full date for times more than 30 days ago", () => {
    const time = new Date(2023, 0, 15, 12, 0, 0); // Jan 15, 2023, 5 months ago
    expect(formatRelativeTime(time)).toContain("15 ian. 2023");
  });
});
