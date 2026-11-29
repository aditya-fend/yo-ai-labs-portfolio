// Pure geometry for the sparkline. No React, no DOM: the card and the grader
// both consume these two exports.

export type SparkPoint = { x: number; y: number };

// Half a 1.5px stroke plus a little air, so nothing clips at the box edge.
const INSET = 3;

const round = (n: number) => Math.round(n * 100) / 100;

/** One point per value. A flat series lands on `height / 2`; a single value centres. */
export function sparklinePoints(values: number[], width: number, height: number): SparkPoint[] {
  if (values.length === 0) return [];

  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min;
  const innerW = Math.max(width - INSET * 2, 0);
  const innerH = Math.max(height - INSET * 2, 0);

  return values.map((value, index) => ({
    x: round(values.length === 1 ? width / 2 : INSET + (index / (values.length - 1)) * innerW),
    y: round(span === 0 ? height / 2 : INSET + (1 - (value - min) / span) * innerH),
  }));
}

/** `M`/`L` path with exactly one coordinate pair per value. */
export function sparklinePath(values: number[], width: number, height: number): string {
  return sparklinePoints(values, width, height)
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
}

/** Min and max at 2 significant digits: 1.234 → "1.2", 9.876 → "9.9". */
export function describeRange(values: number[]): { min: string; max: string } {
  if (values.length === 0) return { min: "—", max: "—" };

  const significant = (value: number) => String(Number(value.toPrecision(2)));
  return {
    min: significant(Math.min(...values)),
    max: significant(Math.max(...values)),
  };
}
