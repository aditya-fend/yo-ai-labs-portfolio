import { describe, expect, it } from "vitest";
import { projects, skillGroups, profile } from "@/data/portfolio";

const HEX = /^#[0-9a-f]{6}$/i;

describe("portfolio data contract", () => {
  it("every project has an accent, a repo, highlights, and verifiable steps", () => {
    for (const project of projects) {
      expect(project.accent, `${project.slug} accent`).toMatch(HEX);
      expect(project.repo, `${project.slug} repo`).toMatch(/^https:\/\/github\.com\//);
      expect(project.highlights.length, `${project.slug} highlights`).toBeGreaterThan(0);
      expect(project.verify.steps.length, `${project.slug} verify steps`).toBeGreaterThan(0);
      expect(project.verify.expected.length).toBeGreaterThan(0);
      expect(project.verify.result).toMatch(/^Pass/);
    }
  });

  it("live URLs are optional but must be valid when present", () => {
    for (const project of projects) {
      if (!project.live) continue;
      expect(project.live, `${project.slug} live`).toMatch(/^https:\/\//);
      expect(() => new URL(project.live!)).not.toThrow();
    }
  });

  it("skills are non-empty and the contact email is real, not a placeholder", () => {
    for (const group of skillGroups) expect(group.items.length).toBeGreaterThan(0);
    expect(profile.role).toBe("Frontend / UI Engineer");
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(profile.email).not.toMatch(/example\.(com|dev)|hello@|placeholder/i);
  });
});
