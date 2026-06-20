import { RefreshCw } from 'lucide-react'
import type { ModuleStatus } from '@/types/healthvision'
import { ModuleStatusBadge } from './StatusPill'

/**
 * Standard header for every dashboard route: title, optional description,
 * module status badge, last-sync line and an actions slot. Sync language is
 * deliberately "automated sync / last updated" per product positioning.
 */
export function PageHeader({
  title,
  description,
  status,
  statusLabel,
  lastSync,
  actions,
}: {
  title: string
  description?: string
  status?: ModuleStatus
  statusLabel?: string
  lastSync?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 border-b border-gray-200 pb-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-semibold text-navy sm:text-2xl">
            {title}
          </h1>
          {status && (
            <ModuleStatusBadge status={status} label={statusLabel} />
          )}
        </div>
        {description && (
          <p className="mt-1.5 max-w-3xl text-sm text-text-primary/60">
            {description}
          </p>
        )}
        {lastSync && (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-text-primary/45">
            <RefreshCw size={12} />
            Automated sync · last updated {lastSync}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  )
}
