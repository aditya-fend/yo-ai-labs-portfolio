"use client";

import { useState } from "react";
import { describeRange, sparklinePath, sparklinePoints } from "@/components/lab/sparkline";

type Props = {
  label: string;
  value: string;
  delta: number; // percent, may be negative
  data: number[]; // may be empty, flat, or length 1
  width?: number;
  height?: number;
};

// Tooltip is centred on the point, so it can only travel this far before it
// would cross the card's 20px padding. Keeps it inside the border at both ends.
const TOOLTIP_HALF = 26;

export function SparklineCard({ label, value, delta, data, width = 280, height = 56 }: Props) {
  const [active, setActive] = useState<number | null>(null);

  const points = sparklinePoints(data, width, height);
  const range = describeRange(data);
  const rising = delta >= 0;
  const tip = active === null ? null : points[active];

  return (
    <div
      className="flex flex-col gap-2 border border-line bg-surface p-5"
      style={{ width: width + 40 }}
    >
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-faint">{label}</p>
      <p className="display text-[2.25rem]">{value}</p>
      <p className="font-mono text-[0.6875rem] text-muted">
        <span aria-hidden="true">{rising ? "▲" : "▼"}</span>{" "}
        <span>
          {rising ? "+" : ""}
          {delta.toFixed(1)}%
        </span>
        <span className="text-faint"> {rising ? "increase" : "decrease"}</span>
      </p>

      {data.length === 0 ? (
        <p className="mt-1 font-mono text-[0.6875rem] text-faint">No data</p>
      ) : (
        <>
          <div className="relative mt-1" style={{ width, height }}>
            <svg
              role="img"
              aria-label={`${label}: ${data.length} points, range ${range.min} to ${range.max}`}
              width={width}
              height={height}
              className="block overflow-visible text-signal"
            >
              <path
                d={sparklinePath(data, width, height)}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {points.map((point, index) => (
                <g key={index}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={8}
                    fill="transparent"
                    tabIndex={0}
                    role="presentation"
                    onFocus={() => setActive(index)}
                    onBlur={() => setActive(null)}
                    onMouseEnter={() => setActive(index)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <title>{String(data[index])}</title>
                  </circle>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={active === index ? 2.5 : 0}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </g>
              ))}
            </svg>

            {tip ? (
              <span
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[0.625rem] leading-tight text-ink motion-safe:transition-opacity motion-safe:duration-150"
                style={{
                  left: Math.min(Math.max(tip.x, TOOLTIP_HALF), width - TOOLTIP_HALF),
                  top: tip.y - 6,
                }}
              >
                {String(data[active as number])}
              </span>
            ) : null}
          </div>

          <p className="flex justify-between font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">
            <span>{range.min}</span>
            <span>{range.max}</span>
          </p>
        </>
      )}
    </div>
  );
}
