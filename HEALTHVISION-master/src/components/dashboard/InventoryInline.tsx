'use client'

import { useMemo, useState } from 'react'
import { Bed, Building2, ChevronDown, Hash, Search, Tag, X } from 'lucide-react'
import { StatusPill, DataTable, type Column } from '@/components/dashboard'
import { DepartmentPanel } from './DepartmentPanel'
import { DEPARTMENTS, type Department } from '@/data/demo/departments'

/** A compact labelled dropdown used for per-column filtering. */
function ColumnFilter({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <label className="flex flex-col gap-1 text-xs">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-text-primary/45">
        {label}
      </span>
      <span className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-md border border-gray-300 bg-white py-1.5 pr-7 pl-2.5 text-xs font-medium text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown
          size={13}
          className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-text-primary/40"
        />
      </span>
    </label>
  )
}

/**
 * Inline department-inventory view shown when "Inventory" is picked in the
 * Department filter. Includes a search box plus per-column dropdown filters
 * (Type, Location, Beds, Cost centre, Status) so the user can slice the
 * department dimension any way they need.
 */
export function InventoryInline() {
  const [selectedDept, setSelectedDept] = useState<string | null>(null)
  const [showInactive, setShowInactive] = useState(false)

  // Filter state per column.
  const [search, setSearch] = useState('')
  const [fType, setFType] = useState('All types')
  const [fLocation, setFLocation] = useState('All locations')
  const [fBeds, setFBeds] = useState('All')
  const [fCost, setFCost] = useState('All cost centres')
  const [fStatus, setFStatus] = useState('All statuses')

  const base = showInactive ? DEPARTMENTS : DEPARTMENTS.filter((d) => d.active_flag)

  // Build dropdown option lists from the data.
  const locations = ['All locations', ...Array.from(new Set(base.map((d) => d.location))).sort()]
  const costCentres = ['All cost centres', ...Array.from(new Set(base.map((d) => d.cost_center))).sort()]

  const visible = useMemo(() => {
    return base.filter((d) => {
      if (search.trim()) {
        const q = search.trim().toLowerCase()
        const hay = `${d.dept_id} ${d.dept_name} ${d.dept_type} ${d.location} ${d.cost_center} ${d.head_of_dept ?? ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (fType !== 'All types' && d.dept_type !== fType) return false
      if (fLocation !== 'All locations' && d.location !== fLocation) return false
      if (fCost !== 'All cost centres' && d.cost_center !== fCost) return false
      if (fStatus === 'Active' && !d.active_flag) return false
      if (fStatus === 'Retired' && d.active_flag) return false
      if (fBeds === 'Bedded' && d.bed_capacity === 0) return false
      if (fBeds === 'Non-bedded' && d.bed_capacity > 0) return false
      return true
    })
  }, [base, search, fType, fLocation, fCost, fStatus, fBeds])

  const anyFilterActive =
    search.trim() !== '' ||
    fType !== 'All types' ||
    fLocation !== 'All locations' ||
    fBeds !== 'All' ||
    fCost !== 'All cost centres' ||
    fStatus !== 'All statuses'

  function clearAll() {
    setSearch('')
    setFType('All types')
    setFLocation('All locations')
    setFBeds('All')
    setFCost('All cost centres')
    setFStatus('All statuses')
  }

  const columns: Column<Department>[] = [
    { key: 'dept_id', header: 'Dept ID', className: 'font-mono font-medium text-navy' },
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
          r.dept_type === 'Clinical' ? 'blue'
          : r.dept_type === 'Diagnostic' ? 'green'
          : r.dept_type === 'Support' ? 'amber'
          : 'neutral'
        return <StatusPill tone={tone}>{r.dept_type}</StatusPill>
      },
      sortValue: (r) => r.dept_type,
    },
    { key: 'location', header: 'Location' },
    {
      key: 'bed_capacity',
      header: 'Beds',
      align: 'right',
      render: (r) => (r.bed_capacity === 0 ? <span className="text-text-primary/40">—</span> : r.bed_capacity),
    },
    { key: 'cost_center', header: 'Cost centre', className: 'font-mono text-xs' },
    {
      key: 'active_flag',
      header: 'Status',
      render: (r) =>
        r.active_flag ? (
          <StatusPill tone="green">Active</StatusPill>
        ) : (
          <StatusPill tone="neutral">Retired</StatusPill>
        ),
      sortValue: (r) => (r.active_flag ? 0 : 1),
    },
  ]

  const summary = [
    { label: 'Total departments', value: base.length, icon: Building2 },
    { label: 'Clinical', value: base.filter((d) => d.dept_type === 'Clinical').length, icon: Hash },
    { label: 'Diagnostic', value: base.filter((d) => d.dept_type === 'Diagnostic').length, icon: Tag },
    { label: 'Total bed capacity', value: base.reduce((a, d) => a + d.bed_capacity, 0), icon: Bed },
  ]

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-navy/15 bg-navy/[0.03] px-3 py-2 text-xs">
        <span className="font-medium text-navy">Showing:</span>
        <span className="rounded-full bg-navy px-2.5 py-0.5 font-medium text-white">
          Department · Inventory
        </span>
        <span className="text-text-primary/55">
          — the shared department dimension every module joins to ({visible.length} of {base.length} shown).
        </span>
        <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-text-primary/60">
          <input
            type="checkbox"
            checked={showInactive}
            onChange={(e) => setShowInactive(e.target.checked)}
            className="rounded"
          />
          Show retired
        </label>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {summary.map((s) => (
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

      {/* Search + per-column filters */}
      <div className="mb-3 rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <span className="relative flex-1">
            <Search size={14} className="absolute top-1/2 left-2.5 -translate-y-1/2 text-text-primary/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search department, ID, location, cost centre…"
              className="w-full rounded-md border border-gray-300 bg-white py-1.5 pr-3 pl-8 text-xs text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
            />
          </span>
          {anyFilterActive && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 rounded-md border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-text-primary/60 transition-colors hover:bg-surface"
            >
              <X size={13} /> Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <ColumnFilter label="Type" value={fType} options={['All types', 'Clinical', 'Diagnostic', 'Administrative', 'Support']} onChange={setFType} />
          <ColumnFilter label="Location" value={fLocation} options={locations} onChange={setFLocation} />
          <ColumnFilter label="Beds" value={fBeds} options={['All', 'Bedded', 'Non-bedded']} onChange={setFBeds} />
          <ColumnFilter label="Cost centre" value={fCost} options={costCentres} onChange={setFCost} />
          <ColumnFilter label="Status" value={fStatus} options={['All statuses', 'Active', 'Retired']} onChange={setFStatus} />
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={visible}
        rowKey={(r) => r.dept_id}
        onRowClick={(r) => setSelectedDept(r.dept_name)}
        initialSortKey="active_flag"
        initialSortDir="asc"
        emptyMessage="No departments match these filters."
      />

      <DepartmentPanel deptName={selectedDept} onClose={() => setSelectedDept(null)} />
    </div>
  )
}
