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
import { BarChart, Heatmap, HorizontalBars } from '@/components/charts'
import { PATIENT_FLOW_DATA } from '@/data/demo/patientFlow'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { DepartmentPanel } from './DepartmentPanel'
import type { AppointmentFlow, AppointmentStatus, StatusTone } from '@/types/healthvision'

const HEAT_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const HEAT_HOURS = ['08', '10', '12', '14', '16', '18']

const STATUS_TONE: Record<AppointmentStatus, StatusTone> = {
  completed: 'green',
  'checked-in': 'blue',
  'no-show': 'red',
  cancelled: 'amber',
  'walk-in': 'neutral',
}

const STATUS_LABEL: Record<AppointmentStatus, string> = {
  completed: 'Completed',
  'checked-in': 'Checked in',
  'no-show': 'No-show',
  cancelled: 'Cancelled',
  'walk-in': 'Walk-in',
}

export function PatientFlowClient() {
  const data = PATIENT_FLOW_DATA
  const alerts = DEMO_ALERTS.filter((a) => a.module === 'patient-flow')
  const [selectedDept, setSelectedDept] = useState<string | null>(null)

  const columns: Column<AppointmentFlow>[] = [
    { key: 'id', header: 'Appt ID', className: 'font-medium' },
    { key: 'appointmentDate', header: 'Date' },
    { key: 'scheduledTime', header: 'Scheduled' },
    { key: 'department', header: 'Department' },
    { key: 'provider', header: 'Provider' },
    {
      key: 'waitTimeMinutes',
      header: 'Wait',
      align: 'right',
      render: (r) =>
        r.waitTimeMinutes === null ? '—' : `${r.waitTimeMinutes} min`,
      sortValue: (r) => r.waitTimeMinutes ?? -1,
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
  ]

  return (
    <div>
      <PageHeader
        title="Patient Flow Intelligence"
        status="coming-next"
        statusLabel="Coming next"
        lastSync="Demo data"
        description="Appointment volume, waiting times, no-shows and provider utilisation for operations managers and clinic leads."
      />

      <RoadmapNotice>
        This module is coming next. The dashboard below is a functional demo on
        synthetic scheduling data, showing how patient-flow operations will be
        tracked once connectors to the practice-management system are live.
      </RoadmapNotice>

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Appointment volume by day"
          subtitle="Booked appointments per weekday"
        >
          <BarChart
            data={data.appointmentVolumeByDay.map((d) => ({
              label: d.label,
              value: d.value,
            }))}
            series={[{ key: 'value', label: 'Appointments' }]}
          />
        </ChartCard>

        <ChartCard
          title="Average wait by department"
          subtitle="Minutes from check-in to seen"
        >
          <HorizontalBars
            data={data.waitTimeByDepartment}
            highlightTop
            formatValue={(v) => `${v} min`}
            onLabelClick={(dept) => setSelectedDept(dept)}
          />
        </ChartCard>

        <ChartCard
          title="No-show rate by specialty"
          subtitle="Percentage of missed appointments"
        >
          <HorizontalBars
            data={data.noShowsBySpecialty}
            highlightTop
            formatValue={(v) => `${v}%`}
          />
        </ChartCard>

        <ChartCard
          title="Provider utilisation"
          subtitle="Booked capacity used"
        >
          <HorizontalBars
            data={data.providerUtilization}
            formatValue={(v) => `${v}%`}
          />
        </ChartCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard
          title="Peak hour heatmap"
          subtitle="Appointment density by day and hour"
          className="lg:col-span-2"
        >
          <Heatmap
            data={data.peakHourHeatmap}
            days={HEAT_DAYS}
            hours={HEAT_HOURS}
          />
        </ChartCard>

        <ChartCard
          title="Flow alerts"
          subtitle="Demo signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={alerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Appointment log"
          subtitle="Recent scheduled visits (synthetic)"
          bodyClassName="p-0"
        >
          <DataTable
            columns={columns}
            rows={data.appointments}
            rowKey={(r) => r.id}
            initialSortKey="scheduledTime"
            initialSortDir="asc"
            maxRows={15}
          />
        </ChartCard>
      </div>
      <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
