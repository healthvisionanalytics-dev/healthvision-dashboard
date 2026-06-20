'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, ChevronsUpDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface Column<T> {
  key: string
  header: string
  /** Render the cell. Falls back to String(row[key]). */
  render?: (row: T) => React.ReactNode
  /** Value used for sorting; falls back to row[key]. */
  sortValue?: (row: T) => string | number
  align?: 'left' | 'right' | 'center'
  /** Disable sorting for this column. */
  sortable?: boolean
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  onRowClick?: (row: T) => void
  initialSortKey?: string
  initialSortDir?: 'asc' | 'desc'
  /** Cap visible rows; remaining count shown in footer. */
  maxRows?: number
  emptyMessage?: string
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  initialSortKey,
  initialSortDir = 'desc',
  maxRows,
  emptyMessage = 'No records match the current filters.',
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | undefined>(initialSortKey)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>(initialSortDir)

  const sorted = useMemo(() => {
    if (!sortKey) return rows
    const col = columns.find((c) => c.key === sortKey)
    if (!col) return rows
    const getVal = (row: T): string | number =>
      col.sortValue
        ? col.sortValue(row)
        : ((row as Record<string, unknown>)[sortKey] as string | number)
    return [...rows].sort((a, b) => {
      const av = getVal(a)
      const bv = getVal(b)
      let cmp: number
      if (typeof av === 'number' && typeof bv === 'number') cmp = av - bv
      else cmp = String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [rows, columns, sortKey, sortDir])

  const visible = maxRows ? sorted.slice(0, maxRows) : sorted

  function toggleSort(col: Column<T>) {
    if (col.sortable === false) return
    if (sortKey === col.key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(col.key)
      setSortDir('desc')
    }
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-surface/60">
              {columns.map((col) => {
                const active = sortKey === col.key
                const sortable = col.sortable !== false
                return (
                  <th
                    key={col.key}
                    onClick={() => toggleSort(col)}
                    className={cn(
                      'px-3 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-text-primary/60 select-none',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center',
                      !col.align && 'text-left',
                      sortable && 'cursor-pointer hover:text-navy'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex items-center gap-1',
                        col.align === 'right' && 'flex-row-reverse'
                      )}
                    >
                      {col.header}
                      {sortable &&
                        (active ? (
                          sortDir === 'asc' ? (
                            <ChevronUp size={12} />
                          ) : (
                            <ChevronDown size={12} />
                          )
                        ) : (
                          <ChevronsUpDown
                            size={12}
                            className="text-text-primary/25"
                          />
                        ))}
                    </span>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-3 py-8 text-center text-sm text-text-primary/45"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
            {visible.map((row) => (
              <tr
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'border-b border-gray-100 last:border-0',
                  onRowClick &&
                    'cursor-pointer transition-colors hover:bg-surface/70'
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      'px-3 py-2.5 align-middle text-text-primary',
                      col.align === 'right' &&
                        'text-right tabular-nums',
                      col.align === 'center' && 'text-center',
                      col.className
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String(
                          (row as Record<string, unknown>)[col.key] ?? ''
                        )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {maxRows && sorted.length > maxRows && (
        <div className="border-t border-gray-100 px-3 py-2 text-xs text-text-primary/45">
          Showing {maxRows} of {sorted.length.toLocaleString()} records
        </div>
      )}
    </div>
  )
}
