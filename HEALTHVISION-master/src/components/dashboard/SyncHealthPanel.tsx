import { Database } from 'lucide-react'
import type { DataSource } from '@/types/healthvision'
import { StatusDot } from './StatusPill'
import { SYNC_STATUS_LABEL, SYNC_STATUS_TONE } from './status'

const CONNECTOR_LABEL: Record<DataSource['connectorType'], string> = {
  'csv-upload': 'CSV upload',
  'scheduled-export': 'Scheduled export',
  sftp: 'SFTP',
  api: 'API',
  'on-prem': 'On-prem agent',
}

/**
 * Compact sync-health summary used on the overview and data-source pages.
 * Shows each connected source's status, cadence and last run.
 */
export function SyncHealthPanel({ sources }: { sources: DataSource[] }) {
  return (
    <ul className="divide-y divide-gray-100">
      {sources.map((s) => {
        const tone = SYNC_STATUS_TONE[s.status]
        return (
          <li key={s.id} className="flex items-center gap-3 px-4 py-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface text-navy">
              <Database size={15} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">
                {s.name}
              </p>
              <p className="text-xs text-text-primary/50">
                {CONNECTOR_LABEL[s.connectorType]} · {s.cadence}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary">
                <StatusDot tone={tone} />
                {SYNC_STATUS_LABEL[s.status]}
              </span>
              <p className="mt-0.5 text-[11px] text-text-primary/45">
                {s.lastSync}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
