import { describe, expect, it } from "vitest";
import { visualStudy } from "@/data/visual-study";

describe("visual study data contract", () => {
  it("points at the captured screenshot", () => {
    expect(visualStudy.source.image).toMatch(/^\/study\//);
  });

  it("has enough observed values and criteria", () => {
    expect(visualStudy.observed.length).toBeGreaterThanOrEqual(8);
    expect(visualStudy.criteria.length).toBeGreaterThanOrEqual(5);
  });

  it("has a complete, connected flow", () => {
    const { steps, branches } = visualStudy.flow;
    expect(steps.length).toBeGreaterThanOrEqual(6);
    const ids = new Set(steps.map((step) => step.id));
    for (const step of steps) {
      expect(step.id.trim(), "step id").not.toBe("");
      expect(step.title.trim(), `title for ${step.id}`).not.toBe("");
      expect(step.detail.trim(), `detail for ${step.id}`).not.toBe("");
    }
    for (const branch of branches) {
      expect(ids.has(branch.from), `branch from ${branch.from}`).toBe(true);
      expect(ids.has(branch.to), `branch to ${branch.to}`).toBe(true);
    }
  });
});
