import {
  AlertTriangle,
  CheckCircle2,
  Info,
  OctagonAlert,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Alert, AlertSeverity } from '@/types/healthvision'
import { MODULE_BY_ID } from '@/data/demo/modules'
import { ALERT_TONE, TONE_CLASSES } from './status'

const SEVERITY_ICON: Record<AlertSeverity, typeof Info> = {
  critical: OctagonAlert,
  warning: AlertTriangle,
  info: Info,
  positive: CheckCircle2,
}

function AlertRow({ alert, showModule }: { alert: Alert; showModule: boolean }) {
  const tone = ALERT_TONE[alert.severity]
  const Icon = SEVERITY_ICON[alert.severity]
  return (
    <li className="flex gap-3 px-4 py-3">
      <span className={cn('mt-0.5 shrink-0', TONE_CLASSES[tone].text)}>
        <Icon size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-text-primary">{alert.title}</p>
          <span className="shrink-0 text-xs text-text-primary/40 whitespace-nowrap">
            {alert.timestamp}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-text-primary/55">{alert.detail}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          {showModule && (
            <span className="rounded bg-surface px-1.5 py-0.5 text-[11px] font-medium text-text-primary/55">
              {MODULE_BY_ID[alert.module].shortName}
            </span>
          )}
          {alert.entity && (
            <span className="rounded bg-surface px-1.5 py-0.5 text-[11px] text-text-primary/55">
              {alert.entity}
            </span>
          )}
        </div>
      </div>
    </li>
  )
}

export function AlertFeed({
  alerts,
  showModule = true,
  emptyMessage = 'No active alerts.',
}: {
  alerts: Alert[]
  showModule?: boolean
  emptyMessage?: string
}) {
  if (alerts.length === 0) {
    return (
      <p className="px-4 py-6 text-center text-sm text-text-primary/45">
        {emptyMessage}
      </p>
    )
  }
  return (
    <ul className="divide-y divide-gray-100">
      {alerts.map((a) => (
        <AlertRow key={a.id} alert={a} showModule={showModule} />
      ))}
    </ul>
  )
}
