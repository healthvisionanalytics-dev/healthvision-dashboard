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
import { HorizontalBars, LineChart } from '@/components/charts'
import { WORKFORCE_DATA } from '@/data/demo/workforce'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DepartmentPanel } from './DepartmentPanel'
import type { WorkforceMetric } from '@/types/healthvision'

export function WorkforceClient() {
  const data = WORKFORCE_DATA
  const alerts = DEMO_ALERTS.filter((a) => a.module === 'workforce')
  const [selectedDept, setSelectedDept] = useState<string | null>(null)

  const columns: Column<WorkforceMetric>[] = [
    { key: 'staffId', header: 'Staff ID', className: 'font-medium' },
    { key: 'role', header: 'Role' },
    { key: 'department', header: 'Department' },
    {
      key: 'scheduledHours',
      header: 'Scheduled',
      align: 'right',
      render: (r) => `${r.scheduledHours}h`,
    },
    {
      key: 'overtimeHours',
      header: 'Overtime',
      align: 'right',
      render: (r) => (
        <span className={r.overtimeHours > 20 ? 'text-red-600' : undefined}>
          {r.overtimeHours}h
        </span>
      ),
    },
    {
      key: 'utilization',
      header: 'Utilisation',
      align: 'right',
      render: (r) => (
        <StatusPill
          tone={
            r.utilization >= 85
              ? 'red'
              : r.utilization >= 70
                ? 'green'
                : 'amber'
          }
        >
          {r.utilization}%
        </StatusPill>
      ),
    },
    { key: 'patientLoad', header: 'Patient load', align: 'right' },
  ]

  return (
    <div>
      <PageHeader
        title="Workforce Intelligence"
        status="roadmap"
        statusLabel="Roadmap"
        lastSync="Demo data"
        description="Staffing levels, overtime, utilisation and productivity for HR directors and operations leaders. Staff are shown as placeholder identifiers only."
      />

      <RoadmapNotice>
        This is a roadmap module shown as a functional demo on synthetic data.
        Records use placeholder staff identifiers (no real names) and illustrate
        how workforce metrics will surface once HR and rostering connectors are
        in place.
      </RoadmapNotice>

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Overtime trend"
          subtitle="Monthly overtime hours vs target"
        >
          <LineChart
            data={data.overtimeTrend}
            series={[
              { key: 'hours', label: 'Overtime hrs' },
              { key: 'target', label: 'Target', dashed: true },
            ]}
          />
        </ChartCard>

        <ChartCard
          title="Absence rate trend"
          subtitle="Unplanned absence (%) vs target"
        >
          <LineChart
            data={data.absenceTrend}
            series={[
              { key: 'rate', label: 'Absence %' },
              { key: 'target', label: 'Target', dashed: true },
            ]}
            valueSuffix="%"
          />
        </ChartCard>

        <ChartCard
          title="Staffing by department"
          subtitle="Headcount"
        >
          <HorizontalBars data={data.staffingByDepartment} highlightTop onLabelClick={(dept) => setSelectedDept(dept)} />
        </ChartCard>

        <ChartCard
          title="Utilisation by role"
          subtitle="Capacity used"
        >
          <HorizontalBars
            data={data.utilizationByRole}
            formatValue={(v) => `${v}%`}
          />
        </ChartCard>

        <ChartCard
          title="Productivity by provider"
          subtitle="Composite productivity score"
        >
          <HorizontalBars data={data.productivityByProvider} highlightTop />
        </ChartCard>

        <ChartCard
          title="Workforce alerts"
          subtitle="Demo signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={alerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Staff roster"
          subtitle="Utilisation and overtime by staff member (synthetic)"
          bodyClassName="p-0"
        >
          <DataTable
            columns={columns}
            rows={data.staff}
            rowKey={(r) => r.id}
            initialSortKey="overtimeHours"
            maxRows={15}
          />
        </ChartCard>
      </div>
    <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
