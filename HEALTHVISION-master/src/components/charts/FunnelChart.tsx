import type { SeriesPoint } from '@/types/healthvision'
import { CHART_COLORS } from './chart-utils'

/* ---------------------------------------------------------------- */
/* Funnel                                                           */
/* ---------------------------------------------------------------- */

interface FunnelChartProps {
  data: SeriesPoint[]
}

export function FunnelChart({ data }: FunnelChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="space-y-1.5">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100
        const conv =
          i === 0 ? 100 : Math.round((d.value / data[0].value) * 100)
        // Darken progressively down the funnel.
        const shades = [
          CHART_COLORS.navy,
          CHART_COLORS.navyLight,
          CHART_COLORS.navyLighter,
          CHART_COLORS.goldMuted,
          CHART_COLORS.gold,
        ]
        return (
          <div key={d.label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-xs text-text-primary/70">
              {d.label}
            </span>
            <div className="flex flex-1 items-center">
              <div
                className="flex h-9 items-center justify-end rounded-sm pr-3 text-xs font-semibold text-white"
                style={{
                  width: `${Math.max(pct, 12)}%`,
                  backgroundColor: shades[i % shades.length],
                }}
              >
                {d.value.toLocaleString()}
              </div>
              <span className="ml-3 text-xs text-text-primary/50 tabular-nums">
                {conv}%
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------------------------------------------------------------- */
/* Heatmap                                                          */
/* ---------------------------------------------------------------- */

interface HeatmapProps {
  data: { day: string; hour: string; value: number }[]
  days: string[]
  hours: string[]
}

export function Heatmap({ data, days, hours }: HeatmapProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const lookup = new Map(data.map((d) => [`${d.day}-${d.hour}`, d.value]))

  function cellColor(value: number) {
    // Flat navy with intensity via alpha — single hue, no gradient fill.
    const intensity = 0.12 + (value / max) * 0.78
    return `rgba(0, 51, 102, ${intensity.toFixed(2)})`
  }

  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-1">
        <thead>
          <tr>
            <th className="w-12" />
            {hours.map((h) => (
              <th
                key={h}
                className="px-1 pb-1 text-center text-[10px] font-medium text-text-primary/50"
              >
                {h}:00
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day}>
              <td className="pr-2 text-right text-[11px] font-medium text-text-primary/60">
                {day}
              </td>
              {hours.map((hour) => {
                const value = lookup.get(`${day}-${hour}`) ?? 0
                return (
                  <td key={hour}>
                    <div
                      className="h-8 w-12 rounded-sm"
                      style={{ backgroundColor: cellColor(value) }}
                      title={`${day} ${hour}:00 — ${value}% load`}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center gap-2 pl-12">
        <span className="text-[10px] text-text-primary/50">Lower</span>
        <div className="flex">
          {[0.2, 0.4, 0.6, 0.8, 1].map((a) => (
            <span
              key={a}
              className="h-3 w-6"
              style={{ backgroundColor: `rgba(0,51,102,${a})` }}
            />
          ))}
        </div>
        <span className="text-[10px] text-text-primary/50">Higher load</span>
      </div>
    </div>
  )
}
