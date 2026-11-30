"use client";

import { useEffect, useRef } from "react";

// Pure-math 3D torus. No three.js, no ASCII library: all eight surveyed
// packages render banners or sample images, none shade a rotating solid.
// ponytail: 80x42 grid tuned for the hero's lg column; re-measure K1/CELL_ASPECT
// if the font or column width changes.
export const COLS = 80;
export const ROWS = 42;
const R = 1;
const r = 0.42;
const K2 = 5;
const K1 = 105.63;
const CELL_ASPECT = 0.55;
const RAMP = " .:-=+*#%@";
const BASE_YAW = (Math.PI * 2) / 8000;
const BASE_PITCH = (Math.PI * 2) / 16000;
const STILL = { yaw: 0.6, pitch: 0.4 };

function rotate(x: number, y: number, z: number, yaw: number, pitch: number) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp] as const;
}

export function frame(yaw: number, pitch: number): string {
  const depth = new Float32Array(COLS * ROWS);
  const glyph = new Uint8Array(COLS * ROWS);
  depth.fill(Infinity);

  const cx = (COLS - 1) / 2;
  const cy = (ROWS - 1) / 2;

  for (let a = 0; a < Math.PI * 2; a += 0.15) {
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const q = R + r * ca;
    for (let b = 0; b < Math.PI * 2; b += 0.06) {
      const cb = Math.cos(b);
      const sb = Math.sin(b);
      const [px, py, pz] = rotate(q * cb, q * sb, r * sa, yaw, pitch);
      const [nx, ny, nz] = rotate(ca * cb, ca * sb, sa, yaw, pitch);

      const d = K2 - pz;
      const sx = Math.round(cx + (K1 * px) / d);
      const sy = Math.round(cy + (K1 * CELL_ASPECT * py) / d);
      if (sx < 0 || sx >= COLS || sy < 0 || sy >= ROWS) continue;

      const i = sy * COLS + sx;
      if (d >= depth[i]) continue;

      const lum = nx * 0 + ny * (1 / Math.SQRT2) + nz * (1 / Math.SQRT2);
      const idx = Math.max(0, Math.min(RAMP.length - 1, Math.round((lum * 0.5 + 0.5) * (RAMP.length - 1))));
      depth[i] = d;
      glyph[i] = idx;
    }
  }

  const out: string[] = [];
  for (let row = 0; row < ROWS; row++) {
    let line = "";
    for (let col = 0; col < COLS; col++) line += RAMP[glyph[row * COLS + col]];
    out.push(line);
  }
  return out.join("\n");
}

const INITIAL = frame(STILL.yaw, STILL.pitch);

export function AsciiDonut() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const pose = useRef({ yaw: STILL.yaw, pitch: STILL.pitch, vy: 0, vp: 0 });
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const pre = preRef.current;
    if (!wrap || !pre) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let visible = false;

    const draw = () => {
      const p = pose.current;
      pre.textContent = frame(p.yaw, p.pitch);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!last) last = now;
      const dt = now - last;
      last = now;
      elapsed += dt;
      if (elapsed < 33) return;
      elapsed %= 33;
      const p = pose.current;
      p.yaw += p.vy * 33;
      p.pitch += p.vp * 33;
      const speed = hovering.value ? 2 : 1;
      p.vy = p.vy * 0.94 + BASE_YAW * speed * (1 - 0.94);
      p.vp = p.vp * 0.94 + BASE_PITCH * speed * (1 - 0.94);
      p.pitch = Math.max(-1.2, Math.min(1.2, p.pitch));
      draw();
    };

    const sync = () => {
      const shouldRun = visible && !motion.matches;
      if (shouldRun && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!shouldRun && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        draw();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "100px" },
    );
    observer.observe(wrap);

    const onMotion = () => sync();
    motion.addEventListener("change", onMotion);

    const hovering = { value: false };
    const onEnter = () => {
      hovering.value = true;
      pre.style.color = "var(--signal)";
      pre.style.textShadow = "0 0 12px rgba(217,255,74,0.35)";
    };
    const onLeave = () => {
      hovering.value = false;
      pre.style.color = "";
      pre.style.textShadow = "";
    };
    pre.addEventListener("pointerenter", onEnter);
    pre.addEventListener("pointerleave", onLeave);

    const onDown = (e: PointerEvent) => {
      if (pointer.current) return;
      pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
      pre.setPointerCapture(e.pointerId);
      pre.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      const p = pointer.current;
      if (!p || p.id !== e.pointerId) return;
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      const poseRef = pose.current;
      poseRef.yaw += -dx * 0.012;
      poseRef.pitch = Math.max(-1.2, Math.min(1.2, poseRef.pitch + dy * 0.008));
      poseRef.vy = -dx * 0.0004;
      poseRef.vp = dy * 0.0003;
      draw();
    };
    const onUp = (e: PointerEvent) => {
      if (pointer.current?.id !== e.pointerId) return;
      pointer.current = null;
      pre.style.cursor = "";
    };
    pre.addEventListener("pointerdown", onDown);
    pre.addEventListener("pointermove", onMove);
    pre.addEventListener("pointerup", onUp);
    pre.addEventListener("pointercancel", onUp);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      pre.removeEventListener("pointerenter", onEnter);
      pre.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
      pre.removeEventListener("pointerdown", onDown);
      pre.removeEventListener("pointermove", onMove);
      pre.removeEventListener("pointerup", onUp);
      pre.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [-0.35, 0],
      ArrowRight: [0.35, 0],
      ArrowUp: [0, -0.25],
      ArrowDown: [0, 0.25],
    };
    const delta = step[e.key];
    if (!delta) return;
    e.preventDefault();
    const p = pose.current;
    p.yaw += delta[0];
    p.pitch = Math.max(-1.2, Math.min(1.2, p.pitch + delta[1]));
    if (preRef.current) preRef.current.textContent = frame(p.yaw, p.pitch);
  };

  return (
    <div
      ref={wrapRef}
      tabIndex={0}
      aria-label="Rotating ASCII torus. Drag or use arrow keys to rotate it."
      onKeyDown={onKeyDown}
      className="relative outline-none focus-visible:outline-none"
    >
      <pre
        ref={preRef}
        aria-hidden="true"
        className="w-fit font-mono text-[clamp(0.42rem,0.58vw,0.7rem)] leading-none tracking-normal text-ink/80 select-none whitespace-pre cursor-grab touch-none"
      >
        {INITIAL}
      </pre>
    </div>
  );
}
