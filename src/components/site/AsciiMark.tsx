"use client";

import { useEffect, useRef } from "react";

// One shared 20fps clock for every section mark. Each mark is a 28×12
// generative grid, not a second 3D engine.
// ponytail: decorative only, no pointer drag. Promote one mark to AsciiDonut
// if a section needs a grabbable solid.
export const COLS = 28;
export const ROWS = 12;
export const MARKS = [
  "about",
  "skills",
  "work",
  "lab",
  "debug",
  "design",
  "spec",
  "study",
  "task",
  "flow",
  "contact",
] as const;

export type MarkKind = (typeof MARKS)[number];

const RAMP = " .:-=+*#%@";
const listeners = new Set<(time: number) => void>();
let raf = 0;
let last = 0;
let acc = 0;

function tick(now: number) {
  raf = requestAnimationFrame(tick);
  if (!last) last = now;
  acc += now - last;
  last = now;
  if (acc < 50) return;
  acc %= 50;
  listeners.forEach((fn) => fn(now));
}

function subscribe(fn: (time: number) => void) {
  listeners.add(fn);
  if (listeners.size === 1) raf = requestAnimationFrame(tick);
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0 && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
  };
}

function grid() {
  return Array.from({ length: ROWS }, () => Array<string>(COLS).fill(" "));
}

function plot(g: string[][], x: number, y: number, ch: string) {
  const col = Math.round(x);
  const row = Math.round(y);
  if (col < 0 || row < 0 || col >= COLS || row >= ROWS) return;
  g[row][col] = ch;
}

function join(g: string[][]) {
  return g.map((row) => row.join("")).join("\n");
}

function rotate(x: number, y: number, z: number, yaw: number, pitch: number) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp] as const;
}

function torus(t: number) {
  const g = grid();
  const yaw = t * 0.0008;
  const pitch = 0.5 + t * 0.0004;
  for (let a = 0; a < Math.PI * 2; a += 0.45) {
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const q = 1 + 0.42 * ca;
    for (let b = 0; b < Math.PI * 2; b += 0.28) {
      const [px, py, pz] = rotate(q * Math.cos(b), q * Math.sin(b), 0.42 * sa, yaw, pitch);
      const d = 5 - pz;
      const lum = Math.max(0, Math.min(1, (py + pz) * 0.35 + 0.5));
      plot(g, 13.5 + (34 * px) / d, 5.5 + (18 * py) / d, RAMP[Math.round(lum * 9)]);
    }
  }
  return join(g);
}

function bars(t: number) {
  const g = grid();
  for (let x = 0; x < COLS; x++) {
    const h = Math.round((Math.sin(x * 0.45 + t * 0.003) * 0.5 + 0.5) * (ROWS - 1));
    for (let y = 0; y <= h; y++) g[ROWS - 1 - y][x] = RAMP[Math.min(9, 2 + y)];
  }
  return join(g);
}

function cube(t: number) {
  const g = grid();
  const yaw = t * 0.0007;
  const pitch = t * 0.00045;
  const verts = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const [x, y, z] = rotate((i & 1 ? 1 : -1), (i & 2 ? 1 : -1), (i & 4 ? 1 : -1), yaw, pitch);
    const d = 4.2 - z;
    return [13.5 + (22 * x) / d, 5.5 + (12 * y) / d] as const;
  });
  for (let a = 0; a < 8; a++) {
    for (let bit = 1; bit <= 4; bit <<= 1) {
      const b = a | bit;
      if (b === a) continue;
      for (let s = 0; s <= 6; s++) {
        const u = s / 6;
        plot(g, verts[a][0] + (verts[b][0] - verts[a][0]) * u, verts[a][1] + (verts[b][1] - verts[a][1]) * u, s % 2 ? "+" : "*");
      }
    }
  }
  return join(g);
}

function orbit(t: number) {
  const g = grid();
  for (let i = 0; i < 4; i++) {
    const a = t * 0.0015 + (i * Math.PI) / 2;
    const rad = 3.2 + (i % 2);
    plot(g, 13.5 + Math.cos(a) * rad * 1.8, 5.5 + Math.sin(a) * rad, RAMP[6 + (i % 4)]);
  }
  plot(g, 13.5, 5.5, "@");
  return join(g);
}

function scan(t: number) {
  const g = grid();
  const head = Math.floor(((t * 0.02) % (COLS + 8)) - 4);
  for (let y = 1; y < ROWS - 1; y++) {
    for (let i = 0; i < 6; i++) {
      const x = head - i;
      if (x >= 0 && x < COLS) g[y][x] = RAMP[8 - i];
    }
  }
  return join(g);
}

function diamond(t: number) {
  const g = grid();
  const rad = 2 + (Math.sin(t * 0.002) * 0.5 + 0.5) * 4;
  for (let y = 0; y < ROWS; y++) {
    const span = Math.round((rad - Math.abs(y - 5.5)) * 1.8);
    for (let x = -span; x <= span; x++) plot(g, 13.5 + x, y, x === -span || x === span ? "+" : ":");
  }
  return join(g);
}

function pulse(t: number) {
  const g = grid();
  const phase = (t * 0.002) % 4;
  for (let ring = 1; ring <= 4; ring++) {
    const age = (phase + ring) % 4;
    const ch = RAMP[Math.max(1, 8 - Math.round(age * 2))];
    const rx = ring * 2.4;
    const ry = ring * 1.2;
    for (let a = 0; a < Math.PI * 2; a += 0.35) {
      plot(g, 13.5 + Math.cos(a) * rx * 1.6, 5.5 + Math.sin(a) * ry, ch);
    }
  }
  return join(g);
}

function spiral(t: number) {
  const g = grid();
  for (let i = 0; i < 48; i++) {
    const a = i * 0.45 + t * 0.001;
    const rad = i * 0.11;
    plot(g, 13.5 + Math.cos(a) * rad * 1.8, 5.5 + Math.sin(a) * rad, RAMP[1 + (i % 8)]);
  }
  return join(g);
}

function blocks(t: number) {
  const g = grid();
  const n = Math.floor(((t * 0.01) % (COLS + 1)));
  for (let y = 3; y <= 8; y += 2) {
    for (let x = 2; x < 2 + n && x < COLS - 2; x++) g[y][x] = RAMP[4 + ((x + y) % 5)];
  }
  return join(g);
}

function wave(t: number) {
  const g = grid();
  for (let x = 0; x < COLS; x++) {
    const y = Math.round(5.5 + Math.sin(x * 0.45 + t * 0.004) * 4);
    plot(g, x, y, "~");
    plot(g, x, y - Math.sin(x * 0.3 + t * 0.003) * 1.5, ":");
  }
  return join(g);
}

function ring(t: number) {
  const g = grid();
  const rad = 3 + Math.sin(t * 0.003) * 1.4;
  for (let a = 0; a < Math.PI * 2; a += 0.28) {
    plot(g, 13.5 + Math.cos(a) * rad * 1.8, 5.5 + Math.sin(a) * rad, a < Math.PI ? "@" : "+");
  }
  return join(g);
}

const DRAW: Record<MarkKind, (t: number) => string> = {
  about: torus,
  skills: bars,
  work: cube,
  lab: orbit,
  debug: scan,
  design: diamond,
  spec: pulse,
  study: spiral,
  task: blocks,
  flow: wave,
  contact: ring,
};

export // Seven deterministic drifting embers, seeded by index — no Math.random.
function particles(g: string[][], t: number) {
  for (let i = 0; i < 7; i++) {
    const x = (i * 7 + Math.floor(t * 0.006 + i * 3)) % COLS;
    const y = (i * 5 + Math.floor(t * 0.003 + i)) % ROWS;
    const ch = i % 3 === 0 ? "*" : i % 3 === 1 ? "." : ":";
    if (!g[y][x].trim()) g[y][x] = ch;
  }
}

export function frame(kind: MarkKind, time: number) {
  const g = DRAW[kind](time).split("\n").map((line) => line.split(""));
  particles(g, time);
  return g.map((row) => row.join("")).join("\n");
}

export function AsciiMark({ kind }: { kind: MarkKind }) {
  const ref = useRef<HTMLPreElement>(null);
  const seen = useRef(false);
  const hover = useRef(false);
  const clock = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
    });
    observer.observe(el);
    let prev = 0;
    const stop = subscribe((now) => {
      const step = prev ? now - prev : 50;
      prev = now;
      // Hover doubles animation speed; shared clock stays single-rAF.
      clock.current += seen.current ? step * (hover.current ? 2 : 1) : 0;
      if (seen.current && ref.current) ref.current.textContent = frame(kind, clock.current);
    });
    const onEnter = () => {
      hover.current = true;
      el.style.color = "var(--signal)";
      el.style.textShadow = "0 0 8px rgba(217,255,74,0.45)";
    };
    const onLeave = () => {
      hover.current = false;
      el.style.color = "";
      el.style.textShadow = "";
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      observer.disconnect();
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      stop();
    };
  }, [kind]);

  return (
    <pre
      ref={ref}
      aria-hidden="true"
      className="font-mono text-[0.5rem] leading-none whitespace-pre text-ink/50 select-none transition-colors duration-300"
    >
      {frame(kind, 0)}
    </pre>
  );
}
