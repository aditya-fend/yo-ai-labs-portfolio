"use client";

import { useEffect, useRef } from "react";

// Adapted from GibbonJoyeux's "Ascii flower": three particles emitted per
// frame at 120-degree steps, radius R*sin(D*angle), and a char ramp that
// decays from @ to space. The bloom follows the pointer.
// ponytail: one <pre>, no DOM pool; raise PARTICLES for a denser flower.
export const RAMP = " .,-*:;!ioea#IOXHM8&@";
export const PARTICLES = 3;
export const FRAMES = 180;
export const R = 15;
export const D = 4;
export const RW = 1;
export const RH = 0.55;
const TWO_PI = Math.PI * 2;

type Particle = { col: number; row: number; c: number };

// Pure: same inputs always yield the same cell. No Math.random anywhere.
export function flowerPoint(frame: number, i: number) {
  const angle = ((frame / FRAMES) * TWO_PI + (i * TWO_PI) / PARTICLES) % TWO_PI;
  const radius = R * Math.sin(angle * D);
  return {
    dx: radius * RW * Math.cos(angle),
    dy: radius * RH * Math.sin(angle),
  };
}

export function CursorTrail() {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || motion.matches) return;

    const pre = preRef.current;
    if (!pre) return;

    let cols = 0;
    let rows = 0;
    let cellW = 8;
    let cellH = 16;
    let grid: string[][] = [];
    let particles: Particle[] = [];
    let frame = 0;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let last = 0;

    // Measure the real monospace advance so cells line up with the pointer.
    const resize = () => {
      const cs = getComputedStyle(pre);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.font = `${cs.fontSize} ${cs.fontFamily}`;
        cellW = ctx.measureText("M").width || 8;
      }
      cellH = parseFloat(cs.lineHeight) || 16;
      cols = Math.ceil(window.innerWidth / cellW);
      rows = Math.ceil(window.innerHeight / cellH);
      grid = Array.from({ length: rows }, () => Array<string>(cols).fill(" "));
      if (!last) {
        mx = tx = Math.floor(cols / 2);
        my = ty = Math.floor(rows / 2);
      }
    };
    resize();

    const onMove = (e: PointerEvent) => {
      tx = Math.floor(e.clientX / cellW);
      ty = Math.floor(e.clientY / cellH);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!last) last = now;
      if (now - last < 33) return;
      last = now;

      mx = Math.max(0, Math.min(cols - 1, tx));
      my = Math.max(0, Math.min(rows - 1, ty));

      for (const row of grid) row.fill(" ");

      for (let i = 0; i < PARTICLES; i++) {
        const { dx, dy } = flowerPoint(frame, i);
        const col = Math.round(mx + dx);
        const row = Math.round(my + dy);
        if (col >= 0 && col < cols && row >= 0 && row < rows) {
          particles.push({ col, row, c: RAMP.length - 1 });
        }
      }

      const alive: Particle[] = [];
      for (const p of particles) {
        p.c -= 1;
        if (p.c < 0) continue;
        alive.push(p);
        if (p.col >= 0 && p.col < cols && p.row >= 0 && p.row < rows) {
          grid[p.row][p.col] = RAMP[p.c];
        }
      }
      particles = alive;
      frame = (frame + 1) % FRAMES;

      if (pre) pre.textContent = grid.map((row) => row.join("")).join("\n");
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <pre
      ref={preRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] overflow-hidden font-mono text-[8px] leading-[16px] whitespace-pre text-signal/70 select-none"
    />
  );
}
