import { cn } from '@/lib/utils'
import type { ModuleStatus } from '@/lib/modules-data'

interface BadgeProps {
  status: ModuleStatus
  className?: string
}

const statusConfig: Record<ModuleStatus, { label: string; classes: string }> = {
  'pilot-ready': {
    label: 'Pilot-ready',
    classes: 'bg-gold/10 text-gold border border-gold/30 font-semibold',
  },
  'coming-next': {
    label: 'Coming next',
    classes: 'bg-navy/10 text-navy border border-navy/20',
  },
  roadmap: {
    label: 'Roadmap',
    classes: 'bg-surface text-text-primary border border-gray-200',
  },
}

export function Badge({ status, className }: BadgeProps) {
  const { label, classes } = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs tracking-wide',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
