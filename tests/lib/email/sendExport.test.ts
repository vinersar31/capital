import { describe, it, expect } from "vitest";
import { maskEmail } from "../../../src/lib/email/sendExport";

describe("maskEmail", () => {
  it("masks a standard email address correctly", () => {
    expect(maskEmail("hello@example.com")).toBe("h••••@example.com");
  });

  it("masks a single-character username correctly", () => {
    expect(maskEmail("a@example.com")).toBe("a•@example.com");
  });

  it("handles missing domain correctly", () => {
    expect(maskEmail("invalid-email")).toBe("•••");
  });

  it("handles empty username correctly", () => {
    expect(maskEmail("@example.com")).toBe("•@example.com");
  });
});
