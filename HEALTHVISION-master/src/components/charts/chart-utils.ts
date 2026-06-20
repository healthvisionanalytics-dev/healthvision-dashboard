/**
 * Shared charting primitives. All charts are lightweight inline SVG so they
 * render server-side, stay dependency-free, honour the brand palette, and
 * use flat fills only (no gradients).
 */

export const CHART_COLORS = {
  navy: '#003366',
  navyLight: '#0a4080',
  navyLighter: '#3a6ba5',
  navyFaint: '#9db4cf',
  gold: '#C8A800',
  goldMuted: '#a08600',
  green: '#15803d',
  amber: '#b45309',
  red: '#b91c1c',
  blue: '#1d4ed8',
  grid: '#e5e7eb',
  axis: '#9ca3af',
  track: '#eef1f4',
}

/** Ordered palette for multi-series / categorical charts. */
export const SERIES_PALETTE = [
  CHART_COLORS.navy,
  CHART_COLORS.gold,
  CHART_COLORS.navyLighter,
  CHART_COLORS.goldMuted,
  CHART_COLORS.navyFaint,
  CHART_COLORS.blue,
]

export function niceMax(value: number): number {
  if (value <= 0) return 10
  const pow = Math.pow(10, Math.floor(Math.log10(value)))
  const norm = value / pow
  let step: number
  if (norm <= 1) step = 1
  else if (norm <= 2) step = 2
  else if (norm <= 5) step = 5
  else step = 10
  return step * pow
}

export function formatCompact(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return n.toString()
}

/** Build an SVG path string from a list of [x, y] points. */
export function linePath(points: [number, number][]): string {
  return points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(' ')
}
