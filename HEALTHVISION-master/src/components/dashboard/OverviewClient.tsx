'use client'

import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Bell,
  Database,
} from 'lucide-react'
import { useAppState } from '@/components/app-shell/AppState'
import { MODULE_SUMMARIES, MODULE_BY_ID } from '@/data/demo/modules'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DEMO_DATA_SOURCES } from '@/data/demo/dataSources'
import {
  AlertFeed,
  ChartCard,
  ModuleStatusBadge,
  SyncHealthPanel,
} from '@/components/dashboard'
import { DynamicIcon } from '@/components/dashboard/icons'
import { cn } from '@/lib/utils'
import type { ModuleSummary, TrendDirection } from '@/types/healthvision'

function HeadlineTrend({
  trend,
  delta,
  sentiment,
}: ModuleSummary['headlineKpi']) {
  const good =
    (sentiment === 'positive' && trend === 'up') ||
    (sentiment === 'negative' && trend === 'down')
  const color =
    sentiment === 'neutral' || trend === 'flat'
      ? 'text-text-primary/50'
      : good
        ? 'text-green-700'
        : 'text-red-600'
  const Icon: Record<TrendDirection, typeof Minus> = {
    up: ArrowUpRight,
    down: ArrowDownRight,
    flat: Minus,
  }
  const TrendGlyph = Icon[trend]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 text-xs font-medium tabular-nums',
        color
      )}
    >
      <TrendGlyph size={13} />
      {delta}
    </span>
  )
}

function ModuleCard({ summary }: { summary: ModuleSummary }) {
  const { org } = useAppState()
  const meta = MODULE_BY_ID[summary.id]
  const enabled = org.enabledModules.includes(summary.id)

  return (
    <Link
      href={enabled ? meta.route : '#'}
      aria-disabled={!enabled}
      className={cn(
        'group flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all',
        enabled
          ? 'hover:border-navy/30 hover:shadow-md'
          : 'cursor-default opacity-70'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy/5 text-navy">
          <DynamicIcon name={summary.icon} size={19} />
        </span>
        <ModuleStatusBadge status={summary.status} label={summary.statusLabel} />
      </div>

      <h3 className="mt-3 text-sm font-semibold text-navy">{summary.name}</h3>
      <p className="mt-1 line-clamp-2 text-xs text-text-primary/55">
        {summary.description}
      </p>

      <div className="mt-3 border-t border-gray-100 pt-3">
        <p className="text-[11px] tracking-wide text-text-primary/45 uppercase">
          {summary.headlineKpi.label}
        </p>
        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-navy tabular-nums">
            {summary.headlineKpi.value}
          </span>
          <HeadlineTrend {...summary.headlineKpi} />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-text-primary/50">
          {summary.openAlerts > 0 ? (
            <>
              <Bell size={12} className="text-amber-500" />
              {summary.openAlerts} open alert
              {summary.openAlerts === 1 ? '' : 's'}
            </>
          ) : (
            <>No open alerts</>
          )}
        </span>
        {enabled ? (
          <span className="flex items-center gap-1 text-xs font-medium text-navy opacity-0 transition-opacity group-hover:opacity-100">
            Open <ArrowRight size={13} />
          </span>
        ) : (
          <span className="text-xs text-text-primary/40">Not in plan</span>
        )}
      </div>
    </Link>
  )
}

export function OverviewClient() {
  const { org } = useAppState()
  const recentAlerts = DEMO_ALERTS.filter((a) => !a.acknowledged).slice(0, 6)
  const enabledSources = DEMO_DATA_SOURCES.filter((s) =>
    org.enabledModules.includes(s.module)
  ).slice(0, 5)

  // Order summaries so the org's enabled modules surface first.
  const ordered = [...MODULE_SUMMARIES].sort((a, b) => {
    const ae = org.enabledModules.includes(a.id) ? 0 : 1
    const be = org.enabledModules.includes(b.id) ? 0 : 1
    return ae - be
  })

  return (
    <div>
      <div className="mb-5 border-b border-gray-200 pb-4">
        <h1 className="text-xl font-semibold text-navy sm:text-2xl">
          Workspace overview
        </h1>
        <p className="mt-1 text-sm text-text-primary/60">
          {org.name} · {org.type} · {org.region}. Automated sync keeps every
          module current — last platform sync today at 06:00.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {ordered.map((s) => (
          <ModuleCard key={s.id} summary={s} />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard
          title="Latest alerts"
          subtitle="Across all enabled modules"
          className="lg:col-span-2"
          bodyClassName="p-0"
          action={
            <Link
              href="/app/revenue-cycle"
              className="text-xs font-medium text-navy hover:underline"
            >
              View module detail
            </Link>
          }
        >
          <AlertFeed alerts={recentAlerts} />
        </ChartCard>

        <ChartCard
          title="Data sync health"
          subtitle="Connected sources"
          bodyClassName="p-0"
          action={
            <Link
              href="/app/data-sources"
              className="flex items-center gap-1 text-xs font-medium text-navy hover:underline"
            >
              <Database size={12} /> Manage
            </Link>
          }
        >
          <SyncHealthPanel sources={enabledSources} />
        </ChartCard>
      </div>
    </div>
  )
}
