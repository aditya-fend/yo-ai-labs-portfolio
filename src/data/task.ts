// Public job-style task. Everything here is self-contained: a stranger can read
// the brief, build the component, and run the same grader we run on the
// reference solution (`tests/task-grader.test.ts`).
//
// Keep it small enough to finish in ~45 minutes and objective enough that two
// people grading the same submission agree.

export type Criterion = {
  id: string;
  check: string;
  how: string;
  weight: number;
};

export type Task = {
  slug: string;
  title: string;
  timebox: string;
  brief: string;
  target: {
    summary: string;
    dimensions: { label: string; value: string }[];
  };
  deliverables: string[];
  starter: string;
  criteria: Criterion[];
  passMark: number;
  reference: string;
};

export const task: Task = {
  slug: "sparkline-stat-card",
  title: "Sparkline stat card",
  timebox: "45 minutes",
  brief:
    "Build one React + TypeScript component: a stat card with an inline SVG sparkline. It must survive empty data, a flat series, and a single point — the three inputs that break most sparkline implementations.",
  target: {
    summary:
      "A bordered card, 320px wide. Mono label, large value, delta line, then a 56px-tall sparkline spanning the card width. Hovering or tabbing to a point reveals its value.",
    dimensions: [
      { label: "Card width", value: "320px" },
      { label: "Sparkline height", value: "56px" },
      { label: "Stroke", value: "1.5px, currentColor" },
      { label: "Point radius", value: "2.5px, only on focus/hover" },
      { label: "Padding", value: "20px" },
      { label: "Grid rhythm", value: "8px" },
    ],
  },
  deliverables: [
    "`SparklineCard.tsx` — the component, props typed, no `any`.",
    "`sparkline.ts` — pure helpers `sparklinePath(values, width, height)` and `describeRange(values)`, exported for testing.",
    "`sparkline.test.ts` — your own tests for the three edge cases.",
  ],
  starter: `type Props = {
  label: string;
  value: string;
  delta: number;          // percent, may be negative
  data: number[];         // may be empty, flat, or length 1
  width?: number;
  height?: number;
};

export function SparklineCard({ label, value, delta, data, width = 280, height = 56 }: Props) {
  // TODO: empty state, path generation, focusable points, reduced motion
  return null;
}`,
  criteria: [
    {
      id: "empty-state",
      check: "Empty `data` renders the label, the value, and the text “No data” — and no `<svg>`.",
      how: "`render(<SparklineCard data={[]} …/>)`; assert no `svg` in the container.",
      weight: 2,
    },
    {
      id: "point-count",
      check: "The path has exactly `data.length` points.",
      how: "`sparklinePath([1,2,3,4], 280, 56)` produces 4 coordinate pairs.",
      weight: 2,
    },
    {
      id: "flat-series",
      check: "A flat series draws a horizontal line through the vertical middle — no division by zero, no `NaN`.",
      how: "`sparklinePath([5,5,5], 280, 56)` has no `NaN` and all y values equal `height / 2`.",
      weight: 3,
    },
    {
      id: "single-point",
      check: "A single value renders one point, not an empty path.",
      how: "`sparklinePath([42], 280, 56)` is a valid `M` command.",
      weight: 2,
    },
    {
      id: "accessible-svg",
      check: "The `<svg>` exposes `role=\"img\"` and an `aria-label` naming the series.",
      how: "Query the svg and assert both attributes.",
      weight: 2,
    },
    {
      id: "keyboard-points",
      check: "Each data point is reachable by keyboard and reveals its value on focus.",
      how: "Tab through the card; the focused point shows a tooltip with the raw value.",
      weight: 2,
    },
    {
      id: "reduced-motion",
      check: "Transitions are gated behind `prefers-reduced-motion: no-preference`.",
      how: "Read the CSS; the tooltip transition lives inside that media query.",
      weight: 1,
    },
    {
      id: "range-labels",
      check: "Min and max of the series are rendered as text, formatted to 2 significant digits.",
      how: "`describeRange([1.234, 9.876])` returns `{ min: \"1.2\", max: \"9.9\" }`.",
      weight: 1,
    },
  ],
  passMark: 12,
  reference:
    "The card rendered in this section is the reference build. `tests/task-grader.test.ts` in the repo runs the same checks against it, so the criteria are executable, not prose.",
};

export const maxScore = task.criteria.reduce((sum, c) => sum + c.weight, 0);
