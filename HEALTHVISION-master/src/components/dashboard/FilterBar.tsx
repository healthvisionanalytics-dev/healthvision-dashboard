'use client'

import { useEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { DATE_RANGES, useAppState } from '@/components/app-shell/AppState'

function Select({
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
    <label className="flex items-center gap-2 text-xs">
      <span className="hidden text-text-primary/50 sm:inline">{label}</span>
      <span className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none rounded-md border border-gray-300 bg-white py-1.5 pr-7 pl-2.5 text-xs font-medium text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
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

/** Format an ISO yyyy-mm-dd into a short readable label. */
function fmt(d: string): string {
  if (!d) return ''
  const dt = new Date(d)
  if (isNaN(dt.getTime())) return d
  return dt.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Calendar date-range picker. Lets the user choose any From / To dates.
 * Selecting custom dates sets the global filter to "Custom range" and stores
 * the chosen dates so every dashboard can read them.
 */
function DateRangePicker() {
  const { filters, setFilters } = useAppState()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [open])

  const isCustom = filters.dateRange === 'Custom range'

  const buttonLabel =
    isCustom && filters.dateFrom && filters.dateTo
      ? `${fmt(filters.dateFrom)} - ${fmt(filters.dateTo)}`
      : isCustom
        ? 'Pick dates'
        : filters.dateRange

  function applyPreset(preset: string) {
    setFilters({ dateRange: preset, dateFrom: '', dateTo: '' })
    if (preset !== 'Custom range') setOpen(false)
  }

  function setFrom(v: string) {
    setFilters({ dateRange: 'Custom range', dateFrom: v })
  }

  function setTo(v: string) {
    setFilters({ dateRange: 'Custom range', dateTo: v })
  }

  return (
    <div className="relative" ref={ref}>
      <span className="flex items-center gap-2 text-xs">
        <span className="hidden text-text-primary/50 sm:inline">Date range</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 rounded-md border border-gray-300 bg-white py-1.5 pr-2.5 pl-2.5 text-xs font-medium text-text-primary shadow-sm hover:border-navy focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
        >
          <CalendarDays size={13} className="text-text-primary/50" />
          {buttonLabel}
          <ChevronDown size={13} className="text-text-primary/40" />
        </button>
      </span>

      {open && (
        <div className="absolute left-0 z-30 mt-2 w-72 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
          <p className="mb-1.5 text-[10px] font-semibold tracking-widest text-text-primary/40 uppercase">
            Quick ranges
          </p>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {DATE_RANGES.filter((r) => r !== 'Custom range').map((preset) => (
              <button
                key={preset}
                onClick={() => applyPreset(preset)}
                className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                  filters.dateRange === preset
                    ? 'border-navy bg-navy text-white'
                    : 'border-gray-200 text-text-primary/70 hover:bg-surface'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <p className="mb-1.5 text-[10px] font-semibold tracking-widest text-text-primary/40 uppercase">
            Custom range
          </p>
          <div className="flex items-center gap-2">
            <label className="flex-1 text-[11px] text-text-primary/60">
              From
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => setFrom(e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs text-text-primary focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>
            <label className="flex-1 text-[11px] text-text-primary/60">
              To
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => setTo(e.target.value)}
                className="mt-1 w-full rounded-md border border-gray-300 px-2 py-1.5 text-xs text-text-primary focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              onClick={() => applyPreset('Last 30 days')}
              className="flex items-center gap-1 text-[11px] text-text-primary/50 hover:text-navy"
            >
              <X size={11} /> Reset
            </button>
            <button
              onClick={() => setOpen(false)}
              className="rounded-md bg-navy px-3 py-1 text-[11px] font-semibold text-white hover:bg-navy-dark"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Shared dashboard filter bar. `departments` / `payers` are passed in by each
 * module so the options reflect that module's reference data; the selected
 * values live in global app state so they persist across navigation.
 */
export function FilterBar({
  departments,
  payers,
}: {
  departments?: string[]
  payers?: string[]
}) {
  const { filters, setFilters } = useAppState()

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5 shadow-sm">
      <span className="flex items-center gap-1.5 text-xs font-medium text-navy">
        <SlidersHorizontal size={14} />
        Filters
      </span>
      <DateRangePicker />
      {departments && (
        <label className="flex items-center gap-2 text-xs">
          <span className="hidden text-text-primary/50 sm:inline">Department</span>
          <span className="relative">
            <select
              value={filters.department}
              onChange={(e) => setFilters({ department: e.target.value })}
              className="appearance-none rounded-md border border-gray-300 bg-white py-1.5 pr-7 pl-2.5 text-xs font-medium text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
            >
              <option value="All departments">All departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
              <option value="Inventory">Inventory</option>
            </select>
            <ChevronDown
              size={13}
              className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-text-primary/40"
            />
          </span>
        </label>
      )}
      {payers && (
        <Select
          label="Payer"
          value={filters.payer}
          options={['All payers', ...payers]}
          onChange={(v) => setFilters({ payer: v })}
        />
      )}
      <span className="ml-auto hidden text-xs text-text-primary/40 lg:inline">
        Demo workspace · filters illustrative
      </span>
    </div>
  )
}
