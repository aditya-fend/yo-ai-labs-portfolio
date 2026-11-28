import { describe, expect, it, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { MAX_PARTICLES, ParticleField, particleCount } from "@/components/lab/ParticleField";

describe("ParticleField", () => {
  it("caps particle count at MAX_PARTICLES regardless of canvas size", () => {
    expect(particleCount(3840, 2160)).toBeLessThanOrEqual(MAX_PARTICLES);
    expect(particleCount(120, 80)).toBe(2);
    expect(MAX_PARTICLES).toBeLessThanOrEqual(120);
  });

  it("removes rAF and listeners on unmount", () => {
    const cancel = vi.spyOn(window, "cancelAnimationFrame");
    const remove = vi.spyOn(HTMLCanvasElement.prototype, "removeEventListener");
    const { unmount } = render(<ParticleField />);
    unmount();
    expect(cancel).toHaveBeenCalled();
    expect(remove).toHaveBeenCalledWith("pointermove", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("pointerleave", expect.any(Function));
    expect(remove).toHaveBeenCalledWith("pointerdown", expect.any(Function));
    cleanup();
    cancel.mockRestore();
    remove.mockRestore();
  });
});
