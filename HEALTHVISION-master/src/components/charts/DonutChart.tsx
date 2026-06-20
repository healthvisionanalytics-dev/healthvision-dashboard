import type { SeriesPoint } from '@/types/healthvision'
import { SERIES_PALETTE } from './chart-utils'

interface DonutChartProps {
  data: SeriesPoint[]
  /** Center label, e.g. total. */
  centerValue?: string
  centerLabel?: string
  valueSuffix?: string
  /** Custom colours per slice. */
  colors?: string[]
}

export function DonutChart({
  data,
  centerValue,
  centerLabel,
  valueSuffix = '',
  colors = SERIES_PALETTE,
}: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1
  const radius = 70
  const stroke = 26
  const circumference = 2 * Math.PI * radius

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-center sm:gap-8">
      <svg viewBox="0 0 180 180" className="h-40 w-40 shrink-0 -rotate-90">
        <circle
          cx={90}
          cy={90}
          r={radius}
          fill="none"
          stroke="#eef1f4"
          strokeWidth={stroke}
        />
        {data.map((d, i) => {
          const fraction = d.value / total
          const dash = fraction * circumference
          // Cumulative offset of all prior slices (no mutation during render).
          const priorOffset =
            (data
              .slice(0, i)
              .reduce((sum, p) => sum + p.value, 0) /
              total) *
            circumference
          return (
            <circle
              key={d.label}
              cx={90}
              cy={90}
              r={radius}
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-priorOffset}
            >
              <title>
                {d.label}: {d.value.toLocaleString()}
                {valueSuffix} ({Math.round(fraction * 100)}%)
              </title>
            </circle>
          )
        })}
        {centerValue && (
          <g transform="rotate(90 90 90)">
            <text
              x={90}
              y={86}
              textAnchor="middle"
              fontSize={20}
              fontWeight={700}
              fill="#003366"
            >
              {centerValue}
            </text>
            {centerLabel && (
              <text
                x={90}
                y={104}
                textAnchor="middle"
                fontSize={10}
                fill="#9ca3af"
              >
                {centerLabel}
              </text>
            )}
          </g>
        )}
      </svg>

      <ul className="grid w-full grid-cols-1 gap-2 sm:w-auto">
        {data.map((d, i) => {
          const pct = Math.round((d.value / total) * 100)
          return (
            <li key={d.label} className="flex items-center gap-2.5 text-sm">
              <span
                className="h-3 w-3 shrink-0 rounded-sm"
                style={{ backgroundColor: colors[i % colors.length] }}
              />
              <span className="flex-1 text-text-primary/70">{d.label}</span>
              <span className="font-semibold text-navy tabular-nums">
                {pct}%
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
