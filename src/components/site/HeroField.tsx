"use client";

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number };

/**
 * Warped dot field: a static grid displaced by a slow sine field and the
 * pointer. Dots warm from bone to signal near the cursor.
 */
export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    const running = true;
    let visible = true;
    const pointer = { x: -9999, y: -9999, strength: 0 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 640 ? 26 : 34;
      dots = [];
      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          dots.push({ x, y });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const dot of dots) {
        const waveX =
          Math.sin(dot.x * 0.011 + time * 0.9) * 4 +
          Math.cos(dot.y * 0.018 - time * 0.55) * 3;
        const waveY = Math.cos(dot.y * 0.014 + time * 0.7) * 4;

        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const pull = Math.max(0, 1 - dist / 190) * pointer.strength;
        const push = pull * 26;

        const x = dot.x + waveX + (dist > 0.01 ? (dx / dist) * push : 0);
        const y = dot.y + waveY + (dist > 0.01 ? (dy / dist) * push : 0);

        if (pull > 0.02) {
          ctx.fillStyle = `rgba(217, 255, 74, ${0.14 + pull * 0.62})`;
        } else {
          ctx.fillStyle = "rgba(242, 239, 230, 0.14)";
        }
        ctx.fillRect(x, y, 1.5, 1.5);
      }

      // A slow horizontal sweep keeps the field feeling alive.
      const sweepY = (Math.sin(time * 0.16) * 0.5 + 0.5) * height;
      const gradient = ctx.createLinearGradient(0, sweepY - 80, 0, sweepY + 80);
      gradient.addColorStop(0, "rgba(217, 255, 74, 0)");
      gradient.addColorStop(0.5, "rgba(217, 255, 74, 0.035)");
      gradient.addColorStop(1, "rgba(217, 255, 74, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, sweepY - 80, width, 160);
    };

    const tick = () => {
      if (!running) return;
      time += 0.008;
      pointer.strength += (1 - pointer.strength) * 0.06;
      draw();
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced || frame) return;
      frame = window.requestAnimationFrame(tick);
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

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.strength = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw();
    });

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    const onVisibility = () => sync();

    build();
    draw();
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    sync();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-80"
    />
  );
}
