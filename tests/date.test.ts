import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { todayISO } from "../src/lib/date";

describe("todayISO", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("formats single-digit month and day correctly", () => {
    vi.setSystemTime(new Date("2024-05-04T12:00:00"));
    expect(todayISO()).toBe("2024-05-04");
  });

  it("formats double-digit month and day correctly", () => {
    vi.setSystemTime(new Date("2024-11-25T12:00:00"));
    expect(todayISO()).toBe("2024-11-25");
  });

  it("formats start of year correctly", () => {
    vi.setSystemTime(new Date("2024-01-01T12:00:00"));
    expect(todayISO()).toBe("2024-01-01");
  });

  it("formats end of year correctly", () => {
    vi.setSystemTime(new Date("2024-12-31T12:00:00"));
    expect(todayISO()).toBe("2024-12-31");
  });
});
