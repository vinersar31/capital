import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  formatDate,
  formatDateTime,
  formatMoney,
  formatMonth,
  formatPercent,
  formatRelativeTime,
  formatSignedPercent,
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
  it("formats string inputs correctly", () => {
    expect(formatDate("2024-05-15T12:00:00")).toMatch(/15 mai 2024/i);
  });
  it("formats number inputs correctly", () => {
    const timestamp = new Date("2024-05-15T12:00:00").getTime();
    expect(formatDate(timestamp)).toMatch(/15 mai 2024/i);
  });
  it("formats Date objects correctly", () => {
    expect(formatDate(new Date("2024-05-15T12:00:00"))).toMatch(/15 mai 2024/i);
  });
});

describe("formatMonth", () => {
  it("formats string inputs correctly", () => {
    expect(formatMonth("2024-05-15T12:00:00")).toMatch(/mai 24/i);
  });
  it("formats number inputs correctly", () => {
    const timestamp = new Date("2024-05-15T12:00:00").getTime();
    expect(formatMonth(timestamp)).toMatch(/mai 24/i);
  });
  it("formats Date objects correctly", () => {
    expect(formatMonth(new Date("2024-05-15T12:00:00"))).toMatch(/mai 24/i);
  });
});

describe("formatDateTime", () => {
  it("formats string inputs correctly", () => {
    expect(formatDateTime("2024-05-15T14:30:00")).toMatch(/15 mai 2024, 14:30/i);
  });
  it("formats number inputs correctly", () => {
    const timestamp = new Date("2024-05-15T14:30:00").getTime();
    expect(formatDateTime(timestamp)).toMatch(/15 mai 2024, 14:30/i);
  });
  it("formats Date objects correctly", () => {
    expect(formatDateTime(new Date("2024-05-15T14:30:00"))).toMatch(/15 mai 2024, 14:30/i);
  });
});

describe("formatRelativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-05-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns '—' for invalid/non-finite diffs", () => {
    expect(formatRelativeTime(Number.NaN)).toBe("—");
  });

  it("returns 'just now' for times less than 45 seconds ago", () => {
    const time = new Date("2024-05-15T11:59:30Z").getTime(); // 30 seconds ago
    expect(formatRelativeTime(time)).toBe("just now");
  });

  it("returns minutes ago for times between 45 seconds and 60 minutes", () => {
    const time = new Date("2024-05-15T11:55:00Z").getTime(); // 5 minutes ago
    expect(formatRelativeTime(time)).toBe("5m ago");
    const time2 = new Date("2024-05-15T11:01:00Z").getTime(); // 59 minutes ago
    expect(formatRelativeTime(time2)).toBe("59m ago");
  });

  it("returns hours ago for times between 60 minutes and 24 hours", () => {
    const time = new Date("2024-05-15T09:00:00Z").getTime(); // 3 hours ago
    expect(formatRelativeTime(time)).toBe("3h ago");
    const time2 = new Date("2024-05-14T13:00:00Z").getTime(); // 23 hours ago
    expect(formatRelativeTime(time2)).toBe("23h ago");
  });

  it("returns days ago for times between 24 hours and 30 days", () => {
    const time = new Date("2024-05-10T12:00:00Z").getTime(); // 5 days ago
    expect(formatRelativeTime(time)).toBe("5d ago");
    const time2 = new Date("2024-04-16T12:00:00Z").getTime(); // 29 days ago
    expect(formatRelativeTime(time2)).toBe("29d ago");
  });

  it("returns formatted date for times older than 30 days", () => {
    const time = new Date("2024-03-15T12:00:00Z").getTime(); // 2 months ago
    expect(formatRelativeTime(time)).toMatch(/15 mar\.? 2024/i);
  });

  it("works with Date objects as input", () => {
    const time = new Date("2024-05-15T09:00:00Z"); // 3 hours ago
    expect(formatRelativeTime(time)).toBe("3h ago");
  });
});
