import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { todayISO } from "../src/lib/date";

describe("todayISO", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("formats a standard date correctly (YYYY-MM-DD)", () => {
    // January is 0, so month 0 is Jan
    vi.setSystemTime(new Date(2024, 0, 5, 12, 0, 0));
    expect(todayISO()).toBe("2024-01-05");
  });

  it("pads single-digit months and days with leading zeros", () => {
    vi.setSystemTime(new Date(2024, 2, 9, 12, 0, 0)); // March 9, 2024
    expect(todayISO()).toBe("2024-03-09");
  });

  it("does not pad double-digit months and days", () => {
    vi.setSystemTime(new Date(2024, 10, 15, 12, 0, 0)); // November 15, 2024
    expect(todayISO()).toBe("2024-11-15");
  });

  it("handles end of year correctly", () => {
    vi.setSystemTime(new Date(2024, 11, 31, 23, 59, 59)); // Dec 31, 2024
    expect(todayISO()).toBe("2024-12-31");
  });
});
