import { describe, expect, it } from "vitest";
import { COLS, MARKS, ROWS, frame } from "@/components/site/AsciiMark";

describe("AsciiMark", () => {
  it("renders a fixed grid for every section at a given time", () => {
    for (const kind of MARKS) {
      const a = frame(kind, 1000);
      expect(a).toBe(frame(kind, 1000));
      const lines = a.split("\n");
      expect(lines).toHaveLength(ROWS);
      for (const line of lines) expect(line).toHaveLength(COLS);
    }
  });

  it("changes shape between time samples", () => {
    const moved = MARKS.filter((kind) => frame(kind, 0) !== frame(kind, 4000));
    expect(moved.length).toBeGreaterThanOrEqual(MARKS.length - 1);
  });
});
