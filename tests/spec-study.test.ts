import { describe, expect, it } from "vitest";
import { SPEC_CRITERIA } from "@/components/site/SpecStudy";

describe("SpecStudy acceptance criteria", () => {
  it("uses the documented geometry tokens", () => {
    expect(SPEC_CRITERIA.padding).toBe(20);
    expect(SPEC_CRITERIA.radius).toBe(14);
    expect(SPEC_CRITERIA.grid).toBe(8);
  });

  it("requires WCAG AA contrast and a bounded state change", () => {
    expect(SPEC_CRITERIA.minContrastRatio).toBeGreaterThanOrEqual(4.5);
    expect(SPEC_CRITERIA.stateDurationMs).toBeLessThanOrEqual(300);
  });
});
