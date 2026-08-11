import { describe, expect, it } from "vitest";
import { upsertPoint, historyValues } from "../src/lib/history";
import type { ValuePoint } from "../src/lib/types";

describe("upsertPoint", () => {
  it("inserts a point into an empty history", () => {
    const history: ValuePoint[] = [];
    const point = { date: "2023-01-01", value: 100 };
    const result = upsertPoint(history, point);
    expect(result).toEqual([{ date: "2023-01-01", value: 100 }]);
  });

  it("appends a newer point keeping it sorted", () => {
    const history: ValuePoint[] = [{ date: "2023-01-01", value: 100 }];
    const point = { date: "2023-01-02", value: 200 };
    const result = upsertPoint(history, point);
    expect(result).toEqual([
      { date: "2023-01-01", value: 100 },
      { date: "2023-01-02", value: 200 },
    ]);
  });

  it("inserts an older point and sorts correctly", () => {
    const history: ValuePoint[] = [{ date: "2023-01-02", value: 200 }];
    const point = { date: "2023-01-01", value: 100 };
    const result = upsertPoint(history, point);
    expect(result).toEqual([
      { date: "2023-01-01", value: 100 },
      { date: "2023-01-02", value: 200 },
    ]);
  });

  it("replaces an existing point with the same date", () => {
    const history: ValuePoint[] = [
      { date: "2023-01-01", value: 100 },
      { date: "2023-01-02", value: 200 },
    ];
    const point = { date: "2023-01-01", value: 150 };
    const result = upsertPoint(history, point);
    expect(result).toEqual([
      { date: "2023-01-01", value: 150 },
      { date: "2023-01-02", value: 200 },
    ]);
  });

  it("does not mutate the original array directly (returns new array with same or replaced objects)", () => {
    const history: ValuePoint[] = [{ date: "2023-01-01", value: 100 }];
    const point = { date: "2023-01-02", value: 200 };
    const result = upsertPoint(history, point);
    expect(result).not.toBe(history);
    expect(history.length).toBe(1); // Original is unmodified in length
  });
});

describe("historyValues", () => {
  it("handles undefined history and returns an empty array", () => {
    expect(historyValues(undefined)).toEqual([]);
  });

  it("maps a history array to an array of values", () => {
    const history: ValuePoint[] = [
      { date: "2023-01-01", value: 100 },
      { date: "2023-01-02", value: 200 },
      { date: "2023-01-03", value: 300 },
    ];
    expect(historyValues(history)).toEqual([100, 200, 300]);
  });

  it("handles an empty history array", () => {
    expect(historyValues([])).toEqual([]);
  });
});
