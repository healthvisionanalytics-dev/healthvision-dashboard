import { cn } from '@/lib/utils'
import type { ModuleStatus, StatusTone } from '@/types/healthvision'
import { MODULE_STATUS_TONE, TONE_CLASSES } from './status'

/* ------------------------------------------------------------------ */
/* Generic status pill                                                */
/* ------------------------------------------------------------------ */

export function StatusPill({
  tone,
  children,
  className,
}: {
  tone: StatusTone
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        TONE_CLASSES[tone].pill,
        className
      )}
    >
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Small status dot                                                   */
/* ------------------------------------------------------------------ */

export function StatusDot({
  tone,
  className,
}: {
  tone: StatusTone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-block h-2 w-2 rounded-full',
        TONE_CLASSES[tone].dot,
        className
      )}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Module status badge                                                */
/* ------------------------------------------------------------------ */

export function ModuleStatusBadge({
  status,
  label,
  className,
}: {
  status: ModuleStatus
  label?: string
  className?: string
}) {
  const tone = MODULE_STATUS_TONE[status]
  const fallback: Record<ModuleStatus, string> = {
    'pilot-ready': 'Pilot-ready',
    'coming-next': 'Coming next',
    roadmap: 'Roadmap',
  }
  return (
    <StatusPill tone={tone} className={className}>
      <StatusDot tone={tone} />
      {label ?? fallback[status]}
    </StatusPill>
  )
}
