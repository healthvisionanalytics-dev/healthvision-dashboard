import type { SeriesPoint } from '@/types/healthvision'
import { CHART_COLORS } from './chart-utils'

interface HorizontalBarsProps {
  data: SeriesPoint[]
  color?: string
  highlightTop?: boolean
  valuePrefix?: string
  valueSuffix?: string
  formatValue?: (v: number) => string
  /** Called when the user clicks a label — e.g. to open a dept panel. */
  onLabelClick?: (label: string) => void
}

export function HorizontalBars({
  data,
  color = CHART_COLORS.navy,
  highlightTop = false,
  valuePrefix = '',
  valueSuffix = '',
  formatValue,
  onLabelClick,
}: HorizontalBarsProps) {
  const max = Math.max(...data.map((d) => d.value), 1)

  return (
    <div className="space-y-2.5">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100
        const barColor = highlightTop && i === 0 ? CHART_COLORS.gold : color
        const label =
          formatValue?.(d.value) ??
          `${valuePrefix}${d.value.toLocaleString()}${valueSuffix}`
        return (
          <div key={d.label} className="flex items-center gap-3">
            {onLabelClick ? (
              <button
                onClick={() => onLabelClick(d.label)}
                className="w-28 shrink-0 truncate text-left text-xs font-medium text-navy underline-offset-2 hover:underline"
              >
                {d.label}
              </button>
            ) : (
              <span className="w-28 shrink-0 truncate text-xs text-text-primary/70">
                {d.label}
              </span>
            )}
            <div className="relative h-5 flex-1 overflow-hidden rounded bg-[#eef1f4]">
              <div
                className="h-full rounded"
                style={{ width: `${pct}%`, backgroundColor: barColor }}
                title={`${d.label}: ${label}`}
              />
            </div>
            <span className="w-20 shrink-0 text-right text-xs font-semibold text-navy tabular-nums">
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
