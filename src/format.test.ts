import { describe, expect, it } from "vitest";
import { daysUntil } from "./format";

describe("daysUntil", () => {
  const today = new Date(2026, 10, 16);

  it("returns zero for today", () => {
    expect(daysUntil("2026-11-16", today)).toBe(0);
  });

  it("counts days into the future", () => {
    expect(daysUntil("2026-11-20", today)).toBe(4);
  });

  it("returns a negative number for a past date", () => {
    expect(daysUntil("2026-11-15", today)).toBe(-1);
  });

  it("counts across a month boundary", () => {
    expect(daysUntil("2026-12-01", today)).toBe(15);
  });

  it("ignores the time of day", () => {
    expect(daysUntil("2026-11-17", new Date(2026, 10, 16, 23, 59))).toBe(1);
  });
});
