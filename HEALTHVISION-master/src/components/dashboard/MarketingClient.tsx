'use client'
import { useState } from 'react'

import {
  AlertFeed,
  ChartCard,
  Column,
  DataTable,
  KpiGrid,
  PageHeader,
  RoadmapNotice,
  StatusPill,
} from '@/components/dashboard'
import {
  BarChart,
  DonutChart,
  FunnelChart,
  HorizontalBars,
  LineChart,
} from '@/components/charts'
import { MARKETING_DATA } from '@/data/demo/marketing'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DepartmentPanel } from './DepartmentPanel'
import type { MarketingCampaign } from '@/types/healthvision'

const money = (n: number) =>
  n >= 1000 ? `AED ${(n / 1000).toFixed(0)}K` : `AED ${n}`

export function MarketingClient() {
  const data = MARKETING_DATA
  const alerts = DEMO_ALERTS.filter((a) => a.module === 'marketing')
  const [selectedDept, setSelectedDept] = useState<string | null>(null)

  const columns: Column<MarketingCampaign>[] = [
    { key: 'name', header: 'Campaign', className: 'font-medium' },
    { key: 'channel', header: 'Channel' },
    {
      key: 'spend',
      header: 'Spend',
      align: 'right',
      render: (r) => money(r.spend),
    },
    { key: 'leads', header: 'Leads', align: 'right' },
    { key: 'appointments', header: 'Appts', align: 'right' },
    {
      key: 'acquisitionCost',
      header: 'CAC',
      align: 'right',
      render: (r) => `AED ${r.acquisitionCost}`,
    },
    {
      key: 'roi',
      header: 'ROI',
      align: 'right',
      render: (r) => (
        <StatusPill tone={r.roi >= 5 ? 'green' : r.roi >= 1 ? 'amber' : 'red'}>
          {r.roi}x
        </StatusPill>
      ),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Marketing & Acquisition Intelligence"
        status="roadmap"
        statusLabel="Demo / Roadmap"
        lastSync="Demo data"
        description="Campaign ROI, acquisition cost, source-to-appointment conversion and specialty demand for CEOs and marketing leads."
      />

      <RoadmapNotice>
        This is a functional demo dashboard built on synthetic data. The
        Marketing module is on the roadmap — the layout, metrics and source
        connectors shown here illustrate the intended experience ahead of build.
      </RoadmapNotice>

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Source to revenue"
          subtitle="Attributed revenue by channel type (AED thousands)"
        >
          <LineChart
            data={data.sourceToRevenueTrend}
            series={[
              { key: 'paid', label: 'Paid' },
              { key: 'organic', label: 'Organic' },
            ]}
            valuePrefix="AED "
            valueSuffix="K"
          />
        </ChartCard>

        <ChartCard
          title="Spend vs appointments"
          subtitle="Marketing spend (K) and booked appointments by specialty"
        >
          <BarChart
            data={data.spendVsAppointments}
            series={[
              { key: 'spend', label: 'Spend (K)' },
              { key: 'appointments', label: 'Appointments' },
            ]}
            mode="grouped"
          />
        </ChartCard>

        <ChartCard title="Leads by channel" subtitle="Volume of new leads">
          <HorizontalBars data={data.leadsByChannel} highlightTop />
        </ChartCard>

        <ChartCard
          title="Specialty demand"
          subtitle="Share of inbound interest"
        >
          <DonutChart data={data.specialtyDemand} valueSuffix="%" />
        </ChartCard>

        <ChartCard
          title="Conversion funnel"
          subtitle="Lead → converted patient"
        >
          <FunnelChart data={data.conversionFunnel} />
        </ChartCard>

        <ChartCard
          title="Acquisition alerts"
          subtitle="Demo signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={alerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Campaign performance"
          subtitle="Spend, leads and ROI by campaign"
          bodyClassName="p-0"
        >
          <DataTable
            columns={columns}
            rows={data.campaigns}
            rowKey={(r) => r.id}
            initialSortKey="roi"
          />
        </ChartCard>
      </div>
    <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
