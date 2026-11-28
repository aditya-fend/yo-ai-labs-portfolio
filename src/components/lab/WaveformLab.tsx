"use client";

import { useEffect, useRef, useState } from "react";

const waves = [
  { color: "217, 255, 74", offset: 0, weight: 1.6 },
  { color: "34, 211, 238", offset: 1.6, weight: 1 },
  { color: "124, 92, 255", offset: 3.2, weight: 1 },
];

export function WaveformLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<() => void>(() => {});
  const ampRef = useRef(1);
  const freqRef = useRef(2.2);
  const phaseRef = useRef(0);
  const [amplitude, setAmplitude] = useState(1);
  const [frequency, setFrequency] = useState(2.2);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const mid = height / 2;

      // Grid.
      ctx.strokeStyle = "rgba(242, 239, 230, 0.07)";
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        const y = (height / 6) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let i = 1; i < 10; i++) {
        const x = (width / 10) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(242, 239, 230, 0.16)";
      ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.moveTo(0, mid);
      ctx.lineTo(width, mid);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const wave of waves) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 2) {
          const t = x / width;
          const angle =
            t * Math.PI * 2 * freqRef.current + phaseRef.current + wave.offset;
          const envelope = Math.sin(t * Math.PI) * 0.4 + 0.75;
          const y =
            mid -
            Math.sin(angle) * ampRef.current * height * 0.3 * envelope -
            Math.sin(angle * 2 + 0.8) * ampRef.current * height * 0.03;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${wave.color}, ${wave.weight > 1 ? 0.95 : 0.55})`;
        ctx.lineWidth = wave.weight;
        ctx.shadowColor = `rgba(${wave.color}, 0.5)`;
        ctx.shadowBlur = wave.weight > 1 ? 10 : 0;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Edge fades keep the chart from feeling boxed in.
      const fade = ctx.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, "rgba(7, 7, 10, 0.85)");
      fade.addColorStop(0.12, "rgba(7, 7, 10, 0)");
      fade.addColorStop(0.88, "rgba(7, 7, 10, 0)");
      fade.addColorStop(1, "rgba(7, 7, 10, 0.85)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, width, height);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    drawRef.current = draw;
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => {
      observer.disconnect();
      drawRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (!playing) {
      drawRef.current();
      return;
    }

    let frame = 0;
    const loop = () => {
      phaseRef.current += 0.018;
      drawRef.current();
      frame = window.requestAnimationFrame(loop);
    };
    frame = window.requestAnimationFrame(loop);

    return () => window.cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  return (
    <div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="block h-[210px] w-full sm:h-[240px]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute right-4 top-3 flex gap-3 font-mono text-[0.5625rem] uppercase tracking-[0.14em]">
          {waves.map((wave, index) => (
            <span key={wave.color} className="flex items-center gap-1.5 text-faint">
              <span
                className="size-1.5 rounded-full"
                style={{ backgroundColor: `rgb(${wave.color})` }}
              />
              {["A", "B", "C"][index]}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-3">
          <label className="lab-control flex-1" htmlFor="wave-amp">
            Amp
            <input
              id="wave-amp"
              type="range"
              min={0.2}
              max={1.6}
              step={0.05}
              value={amplitude}
              onChange={(event) => {
                const next = Number(event.target.value);
                ampRef.current = next;
                setAmplitude(next);
                if (!playing) drawRef.current();
              }}
              className="max-w-[7rem]"
            />
            <span className="w-8 text-right tabular-nums text-ink">
              {amplitude.toFixed(1)}
            </span>
          </label>

          <label className="lab-control flex-1" htmlFor="wave-freq">
            Freq
            <input
              id="wave-freq"
              type="range"
              min={0.6}
              max={4}
              step={0.1}
              value={frequency}
              onChange={(event) => {
                const next = Number(event.target.value);
                freqRef.current = next;
                setFrequency(next);
                if (!playing) drawRef.current();
              }}
              className="max-w-[7rem]"
            />
            <span className="w-8 text-right tabular-nums text-ink">
              {frequency.toFixed(1)}
            </span>
          </label>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-pressed={playing}
          className="flex shrink-0 items-center gap-2 border border-line px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-signal hover:text-signal"
        >
          <span className={`size-1.5 ${playing ? "bg-signal" : "bg-faint"}`} />
          {playing ? "Pause" : "Animate"}
        </button>
      </div>
    </div>
  );
}
