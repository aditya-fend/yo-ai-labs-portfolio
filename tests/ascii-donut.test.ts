import { describe, expect, it } from "vitest";
import { COLS, ROWS, frame } from "@/components/site/AsciiDonut";

describe("AsciiDonut", () => {
  it("renders a byte-stable grid at the still pose", () => {
    const a = frame(0.6, 0.4);
    expect(a).toBe(frame(0.6, 0.4));
    const lines = a.split("\n");
    expect(lines).toHaveLength(ROWS);
    for (const line of lines) expect(line).toHaveLength(COLS);
  });

  it("renders a recognizable torus, not blank noise", () => {
    const filled = frame(0.6, 0.4).replace(/[^.:=+*#%@]/g, "").length;
    expect(filled).toBeGreaterThan(400);
  });
});
