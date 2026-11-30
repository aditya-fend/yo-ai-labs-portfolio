"use client";

import { useState } from "react";

/** The acceptance criteria displayed in the study — kept as data so tests can assert them. */
export const SPEC_CRITERIA = {
  padding: 20,
  radius: 14,
  grid: 8,
  minContrastRatio: 4.5,
  stateDurationMs: 200,
  checks: 24,
} as const;

type State = "idle" | "running" | "passed";

const states: Record<
  State,
  { label: string; accent: string; progress: number; detail: string }
> = {
  idle: {
    label: "Queued",
    accent: "#73736c",
    progress: 6,
    detail: "Waiting on input — nothing runs until the spec is confirmed.",
  },
  running: {
    label: "Running",
    accent: "#22d3ee",
    progress: 64,
    detail: "Evaluating 24 checks against the reference spec.",
  },
  passed: {
    label: "Passed",
    accent: "#d9ff4a",
    progress: 100,
    detail: "24 / 24 checks green. Geometry, contrast, and focus verified.",
  },
};

function StateIcon({ state, color }: { state: State; color: string }) {
  if (state === "running") {
    return (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <circle
          cx="8"
          cy="8"
          r="5.5"
          stroke={color}
          strokeWidth="1.4"
          strokeDasharray="20 12"
          strokeLinecap="round"
          className="animate-spin origin-center"
        />
      </svg>
    );
  }

  if (state === "passed") {
    return (
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
        <path
          d="m3.5 8.5 3 3 6-7"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke={color} strokeWidth="1.4" />
      <path d="M8 5v3.4l2 1.2" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SpecMockup() {
  return (
    <svg
      viewBox="0 0 340 240"
      className="h-auto w-full"
      role="img"
      aria-label="Reference specification for a status card: 14 pixel radius, 20 pixel padding, 8 pixel spacing grid, accent rail, status pill, and progress bar."
    >
      <defs>
        <pattern id="spec-grid" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M8 0H0V8" fill="none" stroke="rgba(242,239,230,0.07)" strokeWidth="0.5" />
        </pattern>
        <clipPath id="spec-card">
          <rect x="30" y="34" width="280" height="172" rx="14" />
        </clipPath>
      </defs>

      <rect width="340" height="240" fill="url(#spec-grid)" />

      {/* Card frame */}
      <rect
        x="30"
        y="34"
        width="280"
        height="172"
        rx="14"
        fill="#0d0e12"
        stroke="rgba(242,239,230,0.22)"
      />
      <g clipPath="url(#spec-card)">
        <rect x="30" y="34" width="3" height="172" fill="#d9ff4a" opacity="0.9" />
      </g>

      {/* Content box guide */}
      <rect
        x="50"
        y="54"
        width="240"
        height="132"
        fill="none"
        stroke="rgba(217,255,74,0.28)"
        strokeDasharray="2 3"
      />

      {/* Icon */}
      <rect
        x="50"
        y="54"
        width="28"
        height="28"
        rx="7"
        fill="rgba(217,255,74,0.12)"
        stroke="rgba(217,255,74,0.45)"
      />
      <path d="m58 68 4 4 8-9" stroke="#d9ff4a" strokeWidth="1.4" fill="none" />

      {/* Title + meta */}
      <rect x="86" y="57" width="92" height="7" rx="3.5" fill="rgba(242,239,230,0.85)" />
      <rect x="86" y="70" width="58" height="4" rx="2" fill="rgba(242,239,230,0.32)" />

      {/* Status pill */}
      <rect x="246" y="56" width="44" height="17" rx="8.5" stroke="rgba(217,255,74,0.5)" fill="none" />
      <text
        x="268"
        y="67"
        textAnchor="middle"
        fontSize="7"
        fill="#d9ff4a"
        fontFamily="monospace"
        letterSpacing="1"
      >
        PASS
      </text>

      {/* Progress */}
      <text x="50" y="102" fontSize="6" fill="rgba(242,239,230,0.4)" fontFamily="monospace">
        PROGRESS
      </text>
      <text x="290" y="102" textAnchor="end" fontSize="6" fill="#d9ff4a" fontFamily="monospace">
        100%
      </text>
      <rect x="50" y="108" width="240" height="4" rx="2" fill="rgba(242,239,230,0.12)" />
      <rect x="50" y="108" width="240" height="4" rx="2" fill="#d9ff4a" />

      {/* Tags */}
      <rect x="50" y="126" width="46" height="15" rx="7.5" stroke="rgba(242,239,230,0.18)" fill="none" />
      <rect x="102" y="126" width="54" height="15" rx="7.5" stroke="rgba(242,239,230,0.18)" fill="none" />
      <rect x="162" y="126" width="62" height="15" rx="7.5" stroke="rgba(242,239,230,0.18)" fill="none" />
      <rect x="50" y="151" width="120" height="3" rx="1.5" fill="rgba(242,239,230,0.14)" />
      <rect x="50" y="160" width="84" height="3" rx="1.5" fill="rgba(242,239,230,0.1)" />

      {/* Annotations */}
      <path d="M30 24h14M30 20v8" stroke="rgba(217,255,74,0.7)" strokeWidth="0.8" />
      <text x="48" y="24" fontSize="6.5" fill="rgba(217,255,74,0.85)" fontFamily="monospace">
        r14
      </text>

      <path d="M20 34v172M16 34h8M16 206h8" stroke="rgba(217,255,74,0.5)" strokeWidth="0.8" />
      <text
        x="12"
        y="124"
        textAnchor="middle"
        fontSize="6.5"
        fill="rgba(217,255,74,0.85)"
        fontFamily="monospace"
        transform="rotate(-90 12 124)"
      >
        pad 20
      </text>

      <path d="M50 214v6M290 214v6M50 218h240" stroke="rgba(217,255,74,0.4)" strokeWidth="0.8" />
      <text x="170" y="230" textAnchor="middle" fontSize="6.5" fill="rgba(217,255,74,0.8)" fontFamily="monospace">
        8px grid · 280 × 172
      </text>
    </svg>
  );
}

export function SpecStudy() {
  const [state, setState] = useState<State>("passed");
  const [showMeasurements, setShowMeasurements] = useState(false);
  const current = states[state];

  return (
    <div className="tile border border-line bg-surface/40" data-reveal data-spotlight>
      <div className="grid lg:grid-cols-2">
        <div className="border-b border-line p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink">
              Reference spec
            </h3>
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
              SVG · 340 × 240
            </span>
          </div>
          <div className="mt-6 rounded-sm border border-line bg-bg p-4">
            <SpecMockup />
          </div>
          <p className="mt-4 max-w-md text-[0.8125rem] leading-relaxed text-muted">
            Anatomy fixed up front: accent rail, 20px padding, 14px radius, an 8px
            spacing rhythm, and a status that never relies on color alone.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink">
              Live implementation
            </h3>
            <div className="seg" role="group" aria-label="Component state">
              {(Object.keys(states) as State[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={state === key}
                  onClick={() => setState(key)}
                >
                  {states[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid min-h-[240px] place-items-center rounded-sm border border-line bg-bg p-4">
            <div className="relative w-full max-w-[340px]">
              <div
                className="relative overflow-hidden rounded-[14px] border bg-surface"
                style={{ borderColor: `${current.accent}44` }}
              >
                <span
                  className="absolute inset-y-0 left-0 w-[3px] transition-colors duration-300"
                  style={{ backgroundColor: current.accent }}
                  aria-hidden="true"
                />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="grid size-7 shrink-0 place-items-center rounded-[7px] border transition-colors duration-300"
                        style={{
                          borderColor: `${current.accent}55`,
                          backgroundColor: `${current.accent}14`,
                        }}
                      >
                        <StateIcon state={state} color={current.accent} />
                      </span>
                      <div>
                        <p className="text-[0.8125rem] font-medium leading-tight text-ink">
                          Reference build
                        </p>
                        <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-faint">
                          spec fidelity · 24 checks
                        </p>
                      </div>
                    </div>
                    <span
                      className="rounded-full border px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] transition-colors duration-300"
                      style={{ color: current.accent, borderColor: `${current.accent}55` }}
                    >
                      {current.label}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between font-mono text-[0.5625rem] uppercase tracking-[0.1em]">
                      <span className="text-faint">Progress</span>
                      <span className="tabular-nums" style={{ color: current.accent }}>
                        {current.progress}%
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-ink/10">
                      <div
                        className="h-full rounded-full transition-[width] duration-700 ease-out"
                        style={{
                          width: `${current.progress}%`,
                          backgroundColor: current.accent,
                        }}
                      />
                    </div>
                  </div>

                  <p className="mt-4 text-[0.6875rem] leading-relaxed text-muted">
                    {current.detail}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["a11y AA", "reduced-motion", "keyboard"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2 py-0.5 font-mono text-[0.5625rem] text-faint"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {showMeasurements ? (
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <div
                    className="absolute inset-0 rounded-[14px] opacity-60"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(to bottom, rgba(217,255,74,0.12) 0 1px, transparent 1px 8px)",
                    }}
                  />
                  <div className="absolute inset-0 rounded-[14px] border border-dashed border-signal/60" />
                  <div className="absolute inset-5 rounded-sm border border-dashed border-signal/40" />
                  <span className="absolute -top-2.5 left-4 bg-bg px-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-signal">
                    r14
                  </span>
                  <span className="absolute -left-1 top-1/2 -translate-x-full -rotate-90 bg-bg px-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-signal">
                    20
                  </span>
                  <span className="absolute bottom-1 right-3 bg-bg px-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-signal">
                    8px grid
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              aria-pressed={showMeasurements}
              onClick={() => setShowMeasurements((value) => !value)}
              className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.14em] transition-colors ${
                showMeasurements
                  ? "border-signal text-signal"
                  : "border-line text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              <span className="size-1 bg-current" aria-hidden="true" />
              {showMeasurements ? "Hide measurements" : "Show measurements"}
            </button>
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-faint">
              same tokens · same grid
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 border-t border-line p-5 sm:p-7 md:grid-cols-3">
        {[
          "Geometry matches: 20px padding, 14px radius, 8px rhythm.",
          "Contrast ≥ 4.5:1; status is icon + label, never color alone.",
          "200ms state change; still and legible under reduced motion.",
        ].map((item) => (
          <p key={item} className="flex items-start gap-2.5 text-[0.75rem] leading-relaxed text-muted">
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
              <path d="m1.5 6.5 3 3 6-7" stroke="#d9ff4a" strokeWidth="1.3" />
            </svg>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
