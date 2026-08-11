import { describe, expect, it } from "vitest";
import {
  formatMoney,
  formatPercent,
  formatSignedPercent,
  formatCompactMoney,
  formatCompactNumber,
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


describe("formatCompactMoney", () => {
  it("renders thousands compactly", () => {
    const res = formatCompactMoney(1500, "RON");
    expect(res).toContain("1,5");
    expect(res).toContain("K");
    expect(res).toContain("RON");
  });
  it("renders millions compactly", () => {
    const res = formatCompactMoney(1500000, "RON");
    expect(res).toContain("1,5");
    expect(res).toContain("mil.");
    expect(res).toContain("RON");
  });
  it("coerces a non-finite amount to zero", () => {
    expect(formatCompactMoney(Number.NaN, "RON")).toContain("0");
    expect(formatCompactMoney(Infinity, "RON")).toContain("0");
  });
});

describe("formatCompactNumber", () => {
  it("renders thousands compactly", () => {
    const res = formatCompactNumber(1500);
    expect(res).toContain("1,5");
    expect(res).toContain("K");
  });
  it("renders millions compactly", () => {
    const res = formatCompactNumber(1500000);
    expect(res).toContain("1,5");
    expect(res).toContain("mil.");
  });
  it("coerces a non-finite value to zero", () => {
    expect(formatCompactNumber(Number.NaN)).toContain("0");
    expect(formatCompactNumber(Infinity)).toContain("0");
  });
});
