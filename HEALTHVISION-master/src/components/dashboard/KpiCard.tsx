import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DashboardKpi, Sentiment, TrendDirection } from '@/types/healthvision'

function trendColor(trend: TrendDirection, sentiment: Sentiment): string {
  if (sentiment === 'neutral' || trend === 'flat') return 'text-text-primary/50'
  // A positive sentiment metric trending up is good (green); a negative
  // sentiment metric trending up is bad (red).
  const good =
    (sentiment === 'positive' && trend === 'up') ||
    (sentiment === 'negative' && trend === 'down')
  return good ? 'text-green-700' : 'text-red-600'
}

function TrendIcon({ trend }: { trend: TrendDirection }) {
  if (trend === 'up') return <ArrowUpRight size={14} />
  if (trend === 'down') return <ArrowDownRight size={14} />
  return <Minus size={14} />
}

export function KpiCard({ kpi }: { kpi: DashboardKpi }) {
  const sentiment = kpi.sentiment ?? 'neutral'
  const trend = kpi.trend ?? 'flat'
  return (
    <div className="flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium tracking-wide text-text-primary/55 uppercase">
        {kpi.label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-navy tabular-nums">
        {kpi.value}
      </p>
      <div className="mt-2 flex items-center gap-2">
        {kpi.delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-medium tabular-nums',
              trendColor(trend, sentiment)
            )}
          >
            <TrendIcon trend={trend} />
            {kpi.delta}
          </span>
        )}
        {kpi.context && (
          <span className="text-xs text-text-primary/45">{kpi.context}</span>
        )}
      </div>
    </div>
  )
}

export function KpiGrid({
  kpis,
  columns = 4,
}: {
  kpis: DashboardKpi[]
  columns?: 3 | 4
}) {
  const colClass =
    columns === 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : 'sm:grid-cols-2 lg:grid-cols-4'
  return (
    <div className={cn('grid grid-cols-1 gap-3', colClass)}>
      {kpis.map((kpi) => (
        <KpiCard key={kpi.id} kpi={kpi} />
      ))}
    </div>
  )
}
