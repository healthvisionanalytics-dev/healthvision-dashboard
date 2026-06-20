import type { MultiSeriesPoint } from '@/types/healthvision'
import {
  CHART_COLORS,
  SERIES_PALETTE,
  niceMax,
  linePath,
  formatCompact,
} from './chart-utils'

interface SeriesDef {
  key: string
  label: string
  color?: string
  /** Render a dashed line (e.g. for target reference series). */
  dashed?: boolean
}

interface LineChartProps {
  data: MultiSeriesPoint[]
  series: SeriesDef[]
  height?: number
  /** Prefix for axis / tooltip values, e.g. "AED ". */
  valuePrefix?: string
  valueSuffix?: string
  /** Force the y axis to start at this value. */
  yMin?: number
}

export function LineChart({
  data,
  series,
  height = 240,
  valuePrefix = '',
  valueSuffix = '',
  yMin,
}: LineChartProps) {
  const width = 560
  const padding = { top: 16, right: 16, bottom: 28, left: 44 }
  const innerW = width - padding.left - padding.right
  const innerH = height - padding.top - padding.bottom

  const allValues = data.flatMap((d) =>
    series.map((s) => Number(d[s.key] ?? 0))
  )
  const dataMax = Math.max(...allValues, 0)
  const dataMin = yMin ?? Math.min(...allValues, 0)
  const max = niceMax(dataMax)
  const min = dataMin < 0 ? dataMin : 0
  const range = max - min || 1

  const xStep = data.length > 1 ? innerW / (data.length - 1) : innerW
  const xAt = (i: number) => padding.left + i * xStep
  const yAt = (v: number) =>
    padding.top + innerH - ((v - min) / range) * innerH

  const gridLines = 4
  const ticks = Array.from({ length: gridLines + 1 }, (_, i) =>
    Math.round(min + (range / gridLines) * i)
  )

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label="Line chart"
    >
      {/* Gridlines + y labels */}
      {ticks.map((t, i) => {
        const y = yAt(t)
        return (
          <g key={i}>
            <line
              x1={padding.left}
              x2={width - padding.right}
              y1={y}
              y2={y}
              stroke={CHART_COLORS.grid}
              strokeWidth={1}
            />
            <text
              x={padding.left - 8}
              y={y + 3}
              textAnchor="end"
              fontSize={10}
              fill={CHART_COLORS.axis}
            >
              {valuePrefix}
              {formatCompact(t)}
              {valueSuffix}
            </text>
          </g>
        )
      })}

      {/* X labels */}
      {data.map((d, i) => (
        <text
          key={i}
          x={xAt(i)}
          y={height - 8}
          textAnchor="middle"
          fontSize={10}
          fill={CHART_COLORS.axis}
        >
          {d.label}
        </text>
      ))}

      {/* Series */}
      {series.map((s, si) => {
        const color = s.color ?? SERIES_PALETTE[si % SERIES_PALETTE.length]
        const pts = data.map(
          (d, i) => [xAt(i), yAt(Number(d[s.key] ?? 0))] as [number, number]
        )
        return (
          <g key={s.key}>
            <path
              d={linePath(pts)}
              fill="none"
              stroke={color}
              strokeWidth={2.5}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {!s.dashed &&
              pts.map((p, i) => (
                <circle
                  key={i}
                  cx={p[0]}
                  cy={p[1]}
                  r={3}
                  fill="#fff"
                  stroke={color}
                  strokeWidth={2}
                >
                  <title>
                    {s.label}: {valuePrefix}
                    {Number(data[i][s.key] ?? 0).toLocaleString()}
                    {valueSuffix}
                  </title>
                </circle>
              ))}
          </g>
        )
      })}
    </svg>
  )
}
