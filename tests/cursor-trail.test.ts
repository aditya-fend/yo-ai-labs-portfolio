import { describe, expect, it } from "vitest";
import { D, FRAMES, PARTICLES, RAMP, flowerPoint } from "@/components/site/CursorTrail";

describe("CursorTrail flower", () => {
  it("emits the same three points for a given frame", () => {
    for (const f of [0, 45, 90, 179]) {
      const a = Array.from({ length: PARTICLES }, (_, i) => flowerPoint(f, i));
      expect(a).toEqual(Array.from({ length: PARTICLES }, (_, i) => flowerPoint(f, i)));
    }
  });

  it("closes the loop after FRAMES", () => {
    for (let i = 0; i < PARTICLES; i++) {
      const a = flowerPoint(0, i);
      const b = flowerPoint(FRAMES, i);
      expect(b.dx).toBeCloseTo(a.dx, 6);
      expect(b.dy).toBeCloseTo(a.dy, 6);
    }
  });

  it("uses a dark-to-light ramp ending on @", () => {
    expect(RAMP.endsWith("@")).toBe(true);
    expect(D).toBe(4);
  });
});
