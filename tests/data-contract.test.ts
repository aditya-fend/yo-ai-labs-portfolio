import { describe, expect, it } from "vitest";
import { projects, contributions, skillGroups, profile } from "@/data/portfolio";

const HEX = /^#[0-9a-f]{6}$/i;

describe("portfolio data contract", () => {
  it("every project has a valid live URL and accent hex", () => {
    for (const project of projects) {
      expect(project.live, `${project.slug} live`).toMatch(/^https:\/\//);
      expect(() => new URL(project.live!)).not.toThrow();
      expect(project.accent, `${project.slug} accent`).toMatch(HEX);
      expect(project.repo, `${project.slug} repo`).toMatch(/^https:\/\/github\.com\//);
      expect(project.highlights.length).toBeGreaterThan(0);
    }
  });

  it("every contribution links to GitHub and skills are non-empty", () => {
    for (const item of contributions) expect(item.repo).toMatch(/^https:\/\/github\.com\//);
    for (const group of skillGroups) expect(group.items.length).toBeGreaterThan(0);
    expect(profile.role).toBe("Frontend / UI Engineer");
  });
});
