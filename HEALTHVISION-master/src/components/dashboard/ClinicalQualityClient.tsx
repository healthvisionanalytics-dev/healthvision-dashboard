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
import { BarChart, HorizontalBars, LineChart } from '@/components/charts'
import { CLINICAL_QUALITY_DATA } from '@/data/demo/clinicalQuality'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DepartmentPanel } from './DepartmentPanel'
import type { QualityMetric, StatusTone } from '@/types/healthvision'

const STATUS_TONE: Record<QualityMetric['status'], StatusTone> = {
  'on-target': 'green',
  'below-target': 'amber',
  'at-risk': 'red',
}

const STATUS_LABEL: Record<QualityMetric['status'], string> = {
  'on-target': 'On target',
  'below-target': 'Below target',
  'at-risk': 'At risk',
}

export function ClinicalQualityClient() {
  const data = CLINICAL_QUALITY_DATA
  const alerts = DEMO_ALERTS.filter((a) => a.module === 'clinical-quality')
  const [selectedDept, setSelectedDept] = useState<string | null>(null)

  const columns: Column<QualityMetric>[] = [
    { key: 'indicator', header: 'Indicator', className: 'font-medium' },
    { key: 'department', header: 'Department' },
    {
      key: 'currentValue',
      header: 'Current',
      align: 'right',
      render: (r) => `${r.currentValue}${r.unit}`,
    },
    {
      key: 'targetValue',
      header: 'Target',
      align: 'right',
      render: (r) => `${r.targetValue}${r.unit}`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusPill tone={STATUS_TONE[r.status]}>
          {STATUS_LABEL[r.status]}
        </StatusPill>
      ),
      sortValue: (r) => r.status,
    },
    { key: 'owner', header: 'Owner' },
  ]

  return (
    <div>
      <PageHeader
        title="Clinical Quality Intelligence"
        status="roadmap"
        statusLabel="Roadmap"
        lastSync="Demo data"
        description="Quality indicators, incident tracking, follow-up compliance and documentation completeness — designed around the reporting workflows clinical and quality teams already run."
      />

      <RoadmapNotice>
        This is a roadmap module shown as a functional demo on synthetic data.
        The views are designed around common clinical-quality reporting
        workflows; HealthVision structures and presents the indicators your
        teams define, and makes no independent clinical or accreditation
        determination.
      </RoadmapNotice>

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Quality score trend"
          subtitle="Composite indicator vs internal target"
        >
          <LineChart
            data={data.qualityScoreTrend}
            series={[
              { key: 'score', label: 'Score' },
              { key: 'target', label: 'Target', dashed: true },
            ]}
            yMin={70}
          />
        </ChartCard>

        <ChartCard
          title="Incidents by category"
          subtitle="Reported incidents this period"
        >
          <BarChart
            data={data.incidentsByCategory.map((d) => ({
              label: d.label,
              value: d.value,
            }))}
            series={[{ key: 'value', label: 'Incidents' }]}
          />
        </ChartCard>

        <ChartCard
          title="Follow-up compliance by department"
          subtitle="Share of scheduled follow-ups completed"
        >
          <HorizontalBars
            data={data.followUpComplianceByDept}
            formatValue={(v) => `${v}%`}
            onLabelClick={(dept) => setSelectedDept(dept)}
          />
        </ChartCard>

        <ChartCard
          title="Documentation completion"
          subtitle="Records complete at sign-off"
        >
          <HorizontalBars
            data={data.documentationCompletion}
            formatValue={(v) => `${v}%`}
          />
        </ChartCard>

        <ChartCard
          title="Risk indicators"
          subtitle="Rate per reporting workflow (%)"
        >
          <HorizontalBars
            data={data.riskIndicators}
            highlightTop
            formatValue={(v) => `${v}%`}
          />
        </ChartCard>

        <ChartCard
          title="Quality alerts"
          subtitle="Demo signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={alerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Quality indicators"
          subtitle="Current vs target by indicator (synthetic)"
          bodyClassName="p-0"
        >
          <DataTable
            columns={columns}
            rows={data.indicators}
            rowKey={(r) => r.id}
            initialSortKey="status"
            initialSortDir="asc"
          />
        </ChartCard>
      </div>
    <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
