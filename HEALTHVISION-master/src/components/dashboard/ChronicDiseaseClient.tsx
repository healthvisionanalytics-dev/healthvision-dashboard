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
  HorizontalBars,
  LineChart,
} from '@/components/charts'
import { CHRONIC_DISEASE_DATA } from '@/data/demo/chronicDisease'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DepartmentPanel } from './DepartmentPanel'
import type { ChronicDiseaseCohort, StatusTone } from '@/types/healthvision'

const OUTCOME_TONE: Record<ChronicDiseaseCohort['outcomeStatus'], StatusTone> = {
  improving: 'green',
  stable: 'blue',
  declining: 'red',
}

const OUTCOME_LABEL: Record<ChronicDiseaseCohort['outcomeStatus'], string> = {
  improving: 'Improving',
  stable: 'Stable',
  declining: 'Declining',
}

export function ChronicDiseaseClient() {
  const data = CHRONIC_DISEASE_DATA
  const alerts = DEMO_ALERTS.filter((a) => a.module === 'chronic-disease')
  const [selectedDept, setSelectedDept] = useState<string | null>(null)

  const columns: Column<ChronicDiseaseCohort>[] = [
    { key: 'cohort', header: 'Cohort', className: 'font-medium' },
    { key: 'condition', header: 'Condition' },
    { key: 'patientCount', header: 'Patients', align: 'right' },
    {
      key: 'followUpAdherence',
      header: 'Adherence',
      align: 'right',
      render: (r) => (
        <span className={r.followUpAdherence < 75 ? 'text-amber-700' : undefined}>
          {r.followUpAdherence}%
        </span>
      ),
    },
    { key: 'highRiskCount', header: 'High risk', align: 'right' },
    { key: 'missedFollowUps', header: 'Missed', align: 'right' },
    {
      key: 'outcomeStatus',
      header: 'Outcome',
      render: (r) => (
        <StatusPill tone={OUTCOME_TONE[r.outcomeStatus]}>
          {OUTCOME_LABEL[r.outcomeStatus]}
        </StatusPill>
      ),
      sortValue: (r) => r.outcomeStatus,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Chronic Disease Intelligence"
        status="roadmap"
        statusLabel="Roadmap"
        lastSync="Demo data"
        description="Cohort tracking, follow-up adherence, risk stratification and program outcomes for clinical directors and chronic-care teams."
      />

      <RoadmapNotice>
        This is a roadmap module shown as a functional demo on synthetic data.
        Cohorts are aggregate and de-identified; the dashboard illustrates how
        chronic-care programs will be monitored once registry connectors are
        live.
      </RoadmapNotice>

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Follow-up adherence trend"
          subtitle="Program adherence (%) vs target"
        >
          <LineChart
            data={data.adherenceTrend}
            series={[
              { key: 'adherence', label: 'Adherence' },
              { key: 'target', label: 'Target', dashed: true },
            ]}
            valueSuffix="%"
            yMin={60}
          />
        </ChartCard>

        <ChartCard
          title="Program outcomes"
          subtitle="Controlled vs uncontrolled (%) by quarter"
        >
          <BarChart
            data={data.programOutcomeTrend}
            series={[
              { key: 'controlled', label: 'Controlled' },
              { key: 'uncontrolled', label: 'Uncontrolled' },
            ]}
            mode="stacked"
            valueSuffix="%"
          />
        </ChartCard>

        <ChartCard
          title="Cohort size by condition"
          subtitle="Enrolled patients"
        >
          <HorizontalBars data={data.cohortSizeByCondition} highlightTop />
        </ChartCard>

        <ChartCard
          title="Risk distribution"
          subtitle="Patients by risk tier"
        >
          <DonutChart
            data={data.riskDistribution}
            centerLabel="Tiers"
            centerValue={String(data.riskDistribution.length)}
          />
        </ChartCard>

        <ChartCard
          title="Missed follow-ups by department"
          subtitle="Count this period"
        >
          <HorizontalBars data={data.missedFollowUpsByDept} highlightTop onLabelClick={(dept) => setSelectedDept(dept)} />
        </ChartCard>

        <ChartCard
          title="Chronic care alerts"
          subtitle="Demo signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={alerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Cohort registry"
          subtitle="Adherence and outcomes by cohort (synthetic, aggregate)"
          bodyClassName="p-0"
        >
          <DataTable
            columns={columns}
            rows={data.cohorts}
            rowKey={(r) => r.id}
            initialSortKey="patientCount"
          />
        </ChartCard>
      </div>
    <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
