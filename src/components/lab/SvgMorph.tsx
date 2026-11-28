"use client";

import { useEffect, useRef, useState } from "react";

type Shape = "orbit" | "star" | "bloom";

const SAMPLES = 96;
const BASE_RADIUS = 62;

const shapeLabels: Record<Shape, string> = {
  orbit: "Orbit",
  star: "Star",
  bloom: "Bloom",
};

const INITIAL_PATH = toPath(radiiFor("orbit"));

function radiiFor(shape: Shape): number[] {
  return Array.from({ length: SAMPLES }, (_, index) => {
    const theta = (index / SAMPLES) * Math.PI * 2 - Math.PI / 2;
    if (shape === "star") {
      return 0.6 + 0.4 * Math.cos(5 * theta);
    }
    if (shape === "bloom") {
      return 0.62 + 0.3 * Math.cos(8 * theta) + 0.08 * Math.sin(3 * theta);
    }
    return 1 + 0.07 * Math.cos(3 * theta + 0.4);
  });
}

function toPath(radii: number[]): string {
  const points = radii.map((radius, index) => {
    const theta = (index / SAMPLES) * Math.PI * 2 - Math.PI / 2;
    const r = radius * BASE_RADIUS;
    return { x: 100 + Math.cos(theta) * r, y: 100 + Math.sin(theta) * r };
  });

  const at = (index: number) => points[(index + points.length) % points.length];
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let i = 0; i < points.length; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  return `${d} Z`;
}

export function SvgMorph() {
  const [shape, setShape] = useState<Shape>("orbit");
  const pathRef = useRef<SVGPathElement>(null);
  const currentRef = useRef<number[]>(radiiFor("orbit"));
  const frameRef = useRef(0);

  useEffect(() => {
    const target = radiiFor(shape);
    const start = currentRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.cancelAnimationFrame(frameRef.current);

    if (reduced) {
      currentRef.current = target;
      pathRef.current?.setAttribute("d", toPath(target));
      return;
    }

    const startedAt = performance.now();
    const duration = 700;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start.map((value, index) => value + (target[index] - value) * eased);
      currentRef.current = next;
      pathRef.current?.setAttribute("d", toPath(next));
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    frameRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameRef.current);
  }, [shape]);

  return (
    <div>
      <div className="group relative grid h-[280px] place-items-center overflow-hidden sm:h-[330px]">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-auto max-w-full"
          role="img"
          aria-label={`Generative SVG shape: ${shapeLabels[shape].toLowerCase()}. Generated from ${SAMPLES} polar samples with smoothed cubic curves.`}
        >
          <defs>
            <linearGradient id="morph-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.5" />
              <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#d9ff4a" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id="morph-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d9ff4a" />
              <stop offset="60%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#7c5cff" />
            </linearGradient>
            <pattern id="morph-dots" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.6" fill="rgba(242,239,230,0.18)" />
            </pattern>
            <filter id="morph-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="200" height="200" fill="url(#morph-dots)" />
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="none"
            stroke="rgba(242,239,230,0.14)"
            strokeWidth="0.5"
            strokeDasharray="1 6"
            className="spin-slow origin-center"
          />
          <g className="origin-center transition-transform duration-700 ease-out group-hover:scale-[1.035]">
            <path
              ref={pathRef}
              d={INITIAL_PATH}
              fill="url(#morph-fill)"
              stroke="url(#morph-stroke)"
              strokeWidth="1.4"
              strokeLinejoin="round"
              filter="url(#morph-glow)"
              className="transition-[stroke-width] duration-500 group-hover:[stroke-width:2]"
            />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
          <span>{shapeLabels[shape]} · {SAMPLES} pts</span>
          <span>cubic smoothed</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 sm:px-5">
        <div className="seg" role="group" aria-label="Morph target shape">
          {(Object.keys(shapeLabels) as Shape[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={shape === key}
              onClick={() => setShape(key)}
            >
              {shapeLabels[key]}
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
          hover to lift
        </span>
      </div>
    </div>
  );
}
