import { describe, expect, it } from "vitest";
import { DEMO_ACTIVITY_INTERVAL_MS, DEMO_ACTIVITY_VISIBLE_COUNT } from "@/lib/demo-activity";

describe("educational activity pace", () => {
  it("adds an illustrative entry every 1.2 seconds", () => {
    expect(DEMO_ACTIVITY_INTERVAL_MS).toBe(1200);
  });

  it("keeps twelve entries visible", () => {
    expect(DEMO_ACTIVITY_VISIBLE_COUNT).toBe(12);
  });
});