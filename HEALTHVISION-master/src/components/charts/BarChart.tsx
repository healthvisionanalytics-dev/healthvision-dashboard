import type { MultiSeriesPoint } from '@/types/healthvision'
import {
  CHART_COLORS,
  SERIES_PALETTE,
  niceMax,
  formatCompact,
} from './chart-utils'

interface SeriesDef {
  key: string
  label: string
  color?: string
}

interface BarChartProps {
  data: MultiSeriesPoint[]
  series: SeriesDef[]
  height?: number
  mode?: 'grouped' | 'stacked'
  valuePrefix?: string
  valueSuffix?: string
}

export function BarChart({
  data,
  series,
  height = 240,
  mode = 'grouped',
  valuePrefix = '',
  valueSuffix = '',
}: BarChartProps) {
  const width = 560
  const padding = { top: 16, right: 16, bottom: 28, left: 44 }
  const innerW = width - padding.left - padding.right
  const innerH = height - padding.top - padding.bottom

  const maxVal =
    mode === 'stacked'
      ? Math.max(
          ...data.map((d) =>
            series.reduce((sum, s) => sum + Number(d[s.key] ?? 0), 0)
          )
        )
      : Math.max(...data.flatMap((d) => series.map((s) => Number(d[s.key] ?? 0))))

  const max = niceMax(maxVal)
  const yAt = (v: number) => padding.top + innerH - (v / max) * innerH

  const groupWidth = innerW / data.length
  const groupPad = groupWidth * 0.22
  const barAreaW = groupWidth - groupPad
  const barW = mode === 'grouped' ? barAreaW / series.length : barAreaW

  const gridLines = 4
  const ticks = Array.from({ length: gridLines + 1 }, (_, i) =>
    Math.round((max / gridLines) * i)
  )

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      role="img"
      aria-label="Bar chart"
    >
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

      {data.map((d, gi) => {
        const groupX = padding.left + gi * groupWidth + groupPad / 2
        let stackTop = padding.top + innerH
        return (
          <g key={gi}>
            {series.map((s, si) => {
              const color =
                s.color ?? SERIES_PALETTE[si % SERIES_PALETTE.length]
              const val = Number(d[s.key] ?? 0)
              const h = (val / max) * innerH
              if (mode === 'stacked') {
                const y = stackTop - h
                stackTop = y
                return (
                  <rect
                    key={s.key}
                    x={groupX}
                    y={y}
                    width={barW}
                    height={Math.max(h, 0)}
                    fill={color}
                  >
                    <title>
                      {d.label} — {s.label}: {valuePrefix}
                      {val.toLocaleString()}
                      {valueSuffix}
                    </title>
                  </rect>
                )
              }
              const x = groupX + si * barW
              const y = padding.top + innerH - h
              return (
                <rect
                  key={s.key}
                  x={x}
                  y={y}
                  width={Math.max(barW - 2, 1)}
                  height={Math.max(h, 0)}
                  fill={color}
                  rx={1.5}
                >
                  <title>
                    {d.label} — {s.label}: {valuePrefix}
                    {val.toLocaleString()}
                    {valueSuffix}
                  </title>
                </rect>
              )
            })}
            <text
              x={groupX + barAreaW / 2}
              y={height - 8}
              textAnchor="middle"
              fontSize={10}
              fill={CHART_COLORS.axis}
            >
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
