"use client";

import { useEffect, useRef, useState } from "react";

type Particle = { x: number; y: number; vx: number; vy: number };

export const MAX_PARTICLES = 90;

/** Invariant used by the spec: particles are always capped. */
export function particleCount(width: number, height: number): number {
  return Math.min(MAX_PARTICLES, Math.round((width * height) / 4800));
}

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scatterRef = useRef<() => void>(() => {});
  const rangeRef = useRef(120);
  const [range, setRange] = useState(120);

  useEffect(() => {
    rangeRef.current = range;
  }, [range]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };

    const seed = () => {
      particles = Array.from({ length: particleCount(width, height) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkRange = rangeRef.current;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkRange) {
            ctx.strokeStyle = `rgba(217, 255, 74, ${(1 - dist / linkRange) * 0.3})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(242, 239, 230, 0.85)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pointer halo.
      if (pointer.x > -1000) {
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 110);
        halo.addColorStop(0, "rgba(217, 255, 74, 0.09)");
        halo.addColorStop(1, "rgba(217, 255, 74, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(pointer.x - 110, pointer.y - 110, 220, 220);
      }
    };

    const step = () => {
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0.01) {
          const force = (1 - dist / 120) * 0.5;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        p.vx *= 0.995;
        p.vy *= 0.995;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
          p.x = Math.max(0, Math.min(width, p.x));
        }
        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
          p.y = Math.max(0, Math.min(height, p.y));
        }
      }
      draw();
    };

    const loop = () => {
      step();
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || frame || !visible || document.hidden) return;
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const sync = () => {
      if (reduced || !visible || document.hidden) {
        stop();
        draw();
      } else {
        start();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    };

    scatterRef.current = () => {
      for (const p of particles) {
        p.vx = (Math.random() - 0.5) * 2.6;
        p.vy = (Math.random() - 0.5) * 2.6;
      }
      if (reduced) draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onPointerDown = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      for (const p of particles) {
        const dx = p.x - x;
        const dy = p.y - y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 1 - dist / 240) * 3.2;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }
      if (reduced) draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("visibilitychange", sync);
    resize();
    sync();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", sync);
      scatterRef.current = () => {};
    };
  }, []);

  return (
    <div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="block h-[280px] w-full cursor-crosshair sm:h-[330px]"
          aria-hidden="true"
        />
        <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-faint">
          Move · click to disturb
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-3.5 sm:px-5">
        <label className="lab-control flex-1" htmlFor="particle-range">
          Link range
          <input
            id="particle-range"
            type="range"
            min={40}
            max={180}
            step={5}
            value={range}
            onChange={(event) => setRange(Number(event.target.value))}
            className="max-w-[9rem]"
          />
          <span className="w-8 text-right tabular-nums text-ink">{range}</span>
        </label>
        <button
          type="button"
          onClick={() => scatterRef.current()}
          className="border border-line px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-signal hover:text-signal"
        >
          Scatter
        </button>
      </div>
    </div>
  );
}
