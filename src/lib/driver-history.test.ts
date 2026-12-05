import { describe, expect, it } from "vitest";
import { driverHistoryStart } from "./driver-history";

describe("driver call history", () => {
  it("keeps 180 days rather than hiding clients after seven days", () => {
    const now = Date.parse("2026-12-03T17:37:00Z");
    const start = Date.parse(driverHistoryStart(now));
    expect(now - start).toBe(180 * 86_400_000);
    expect(Date.parse("2026-10-01T20:07:00Z")).toBeGreaterThan(start);
    expect(Date.parse("2026-01-01T00:00:00Z")).toBeLessThan(start);
  });
});