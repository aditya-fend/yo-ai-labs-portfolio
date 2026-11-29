import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { task, maxScore } from "@/data/task";
import { SparklineCard } from "@/components/lab/SparklineCard";
import { sparklinePath, describeRange, sparklinePoints } from "@/components/lab/sparkline";

const parseY = (path: string): number[] =>
  [...path.matchAll(/[ML]\s*[-\d.]+\s+([-\d.]+)/g)].map((m) => Number(m[1]));

const card = { label: "Series", value: "30", delta: 1.2 };

describe("public task — reference implementation graded by the published criteria", () => {
  it("empty data has no svg and shows a real empty state [empty-state]", () => {
    const { container, getByText } = render(<SparklineCard {...card} data={[]} />);
    expect(container.querySelector("svg")).toBeNull();
    expect(getByText("No data")).toBeTruthy();
    cleanup();
  });

  it("flat series: all points at the vertical middle, no NaN [flat-series]", () => {
    const ys = parseY(sparklinePath([5, 5, 5], 280, 56));
    expect(ys).toHaveLength(3);
    expect(ys.every((y) => y === 28)).toBe(true);
    expect(sparklinePath([5, 5, 5], 280, 56)).not.toMatch(/NaN/);
  });

  it("point count equals data length [point-count]", () => {
    expect(sparklinePoints([1, 2, 3, 4], 280, 56)).toHaveLength(4);
    const { container } = render(<SparklineCard {...card} data={[1, 2, 3, 4]} />);
    expect(container.querySelectorAll("svg circle[tabindex='0']")).toHaveLength(4);
    cleanup();
  });

  it("single value is a valid M command [single-point]", () => {
    const path = sparklinePath([42], 280, 56);
    expect(path).toMatch(/^M\s/);
    expect(path).not.toMatch(/NaN/);
  });

  it("svg is labelled for assistive tech [accessible-svg]", () => {
    const { container } = render(<SparklineCard {...card} data={[10, 20, 30]} />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("role")).toBe("img");
    expect(svg.getAttribute("aria-label")).toMatch(/Series: 3 points, range 10 to 30/);
    cleanup();
  });

  it("focusing a point reveals its raw value [keyboard-points]", () => {
    const { container } = render(<SparklineCard {...card} data={[10, 20, 30]} />);
    const point = container.querySelectorAll("svg circle[tabindex='0']")[1];
    fireEvent.focus(point);
    expect(container.textContent).toContain("20");
    cleanup();
  });

  it("transitions are gated behind reduced-motion [reduced-motion]", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/components/lab/SparklineCard.tsx"),
      "utf8",
    );
    const raw = source.match(/transition-opacity/g) ?? [];
    const gated = source.match(/motion-safe:transition-opacity/g) ?? [];
    expect(raw.length).toBeGreaterThan(0);
    expect(raw.length).toBe(gated.length);
  });

  it("range labels use 2 significant digits [range-labels]", () => {
    expect(describeRange([1.234, 9.876])).toEqual({ min: "1.2", max: "9.9" });
  });

  it("published criteria are self-consistent and the pass mark is reachable", () => {
    expect(task.criteria.length).toBeGreaterThanOrEqual(6);
    expect(new Set(task.criteria.map((c) => c.id)).size).toBe(task.criteria.length);
    expect(maxScore).toBe(task.criteria.reduce((s, c) => s + c.weight, 0));
    expect(task.passMark).toBeLessThanOrEqual(maxScore);
    expect(task.passMark).toBeGreaterThan(0);
  });
});
