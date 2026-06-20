'use client'

import { useState } from 'react'
import { Bed, Building2, Hash, MapPin, Tag, ToggleLeft, ToggleRight, User } from 'lucide-react'
import { PageHeader, StatusPill, DataTable, type Column } from '@/components/dashboard'
import { DepartmentPanel } from '@/components/dashboard/DepartmentPanel'
import { DEPARTMENTS, type Department } from '@/data/demo/departments'

export default function DepartmentsPage() {
  const [selectedDept, setSelectedDept] = useState<string | null>(null)
  const [showInactive, setShowInactive] = useState(false)

  const visible = showInactive
    ? DEPARTMENTS
    : DEPARTMENTS.filter((d) => d.active_flag)

  const columns: Column<Department>[] = [
    {
      key: 'dept_id',
      header: 'Dept ID',
      className: 'font-mono font-medium text-navy',
    },
    {
      key: 'dept_name',
      header: 'Department',
      render: (r) => (
        <button
          onClick={() => setSelectedDept(r.dept_name)}
          className="font-semibold text-navy underline-offset-2 hover:underline"
        >
          {r.dept_name}
        </button>
      ),
    },
    {
      key: 'dept_type',
      header: 'Type',
      render: (r) => {
        const tone =
          r.dept_type === 'Clinical'
            ? 'blue'
            : r.dept_type === 'Diagnostic'
              ? 'green'
              : r.dept_type === 'Support'
                ? 'amber'
                : 'neutral'
        return <StatusPill tone={tone}>{r.dept_type}</StatusPill>
      },
      sortValue: (r) => r.dept_type,
    },
    {
      key: 'location',
      header: 'Location',
      render: (r) => (
        <span className="flex items-center gap-1.5 text-sm text-text-primary/70">
          <MapPin size={13} /> {r.location}
        </span>
      ),
      sortValue: (r) => r.location,
    },
    {
      key: 'bed_capacity',
      header: 'Beds',
      align: 'right',
      render: (r) =>
        r.bed_capacity === 0 ? (
          <span className="text-text-primary/40">—</span>
        ) : (
          r.bed_capacity
        ),
    },
    {
      key: 'cost_center',
      header: 'Cost centre',
      className: 'font-mono text-xs',
    },
    {
      key: 'head_of_dept',
      header: 'Head of dept',
      render: (r) =>
        r.head_of_dept ? (
          <span className="flex items-center gap-1.5 text-sm">
            <User size={13} className="text-text-primary/40" />
            {r.head_of_dept}
          </span>
        ) : (
          <span className="text-text-primary/30">—</span>
        ),
      sortable: false,
    },
    {
      key: 'active_flag',
      header: 'Status',
      render: (r) =>
        r.active_flag ? (
          <StatusPill tone="green">
            <ToggleRight size={12} /> Active
          </StatusPill>
        ) : (
          <StatusPill tone="neutral">
            <ToggleLeft size={12} /> Retired
          </StatusPill>
        ),
      sortValue: (r) => (r.active_flag ? 0 : 1),
    },
  ]

  return (
    <div>
      <PageHeader
        title="Department Inventory"
        description="The shared department dimension used across all intelligence modules. Every dashboard joins to this table via dept_id. Retire departments by setting them inactive — never delete them, so historical data stays intact."
        lastSync="Demo data"
        actions={
          <label className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-navy shadow-sm">
            <input
              type="checkbox"
              checked={showInactive}
              onChange={(e) => setShowInactive(e.target.checked)}
              className="rounded"
            />
            Show retired departments
          </label>
        }
      />

      {/* Summary cards */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total departments', value: DEPARTMENTS.filter((d) => d.active_flag).length, icon: Building2 },
          { label: 'Clinical', value: DEPARTMENTS.filter((d) => d.active_flag && d.dept_type === 'Clinical').length, icon: Hash },
          { label: 'Diagnostic', value: DEPARTMENTS.filter((d) => d.active_flag && d.dept_type === 'Diagnostic').length, icon: Tag },
          { label: 'Total bed capacity', value: DEPARTMENTS.filter((d) => d.active_flag).reduce((a, d) => a + d.bed_capacity, 0), icon: Bed },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy/5 text-navy">
              <s.icon size={17} />
            </span>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-text-primary/50">{s.label}</p>
              <p className="text-xl font-semibold text-navy">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <DataTable
        columns={columns}
        rows={visible}
        rowKey={(r) => r.dept_id}
        onRowClick={(r) => setSelectedDept(r.dept_name)}
        initialSortKey="active_flag"
        initialSortDir="asc"
      />

      <DepartmentPanel
        deptName={selectedDept}
        onClose={() => setSelectedDept(null)}
      />
    </div>
  )
}
