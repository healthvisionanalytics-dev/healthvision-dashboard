import type {
  AlertSeverity,
  ModuleStatus,
  StatusTone,
  SyncStatus,
} from '@/types/healthvision'

/**
 * Central mapping of semantic tones to the restrained operations colour set.
 * Every status pill / dot in the product resolves through here so colours
 * stay consistent (green = good, amber = watch, red = problem, blue = info).
 */
export const TONE_CLASSES: Record<
  StatusTone,
  { pill: string; dot: string; text: string }
> = {
  green: {
    pill: 'bg-green-50 text-green-700 border border-green-200',
    dot: 'bg-green-600',
    text: 'text-green-700',
  },
  amber: {
    pill: 'bg-amber-50 text-amber-700 border border-amber-200',
    dot: 'bg-amber-500',
    text: 'text-amber-700',
  },
  red: {
    pill: 'bg-red-50 text-red-700 border border-red-200',
    dot: 'bg-red-600',
    text: 'text-red-700',
  },
  blue: {
    pill: 'bg-blue-50 text-blue-700 border border-blue-200',
    dot: 'bg-blue-600',
    text: 'text-blue-700',
  },
  neutral: {
    pill: 'bg-gray-100 text-gray-600 border border-gray-200',
    dot: 'bg-gray-400',
    text: 'text-gray-600',
  },
}

export const MODULE_STATUS_TONE: Record<ModuleStatus, StatusTone> = {
  'pilot-ready': 'green',
  'coming-next': 'blue',
  roadmap: 'neutral',
}

export const SYNC_STATUS_TONE: Record<SyncStatus, StatusTone> = {
  healthy: 'green',
  degraded: 'amber',
  failed: 'red',
  pending: 'blue',
}

export const SYNC_STATUS_LABEL: Record<SyncStatus, string> = {
  healthy: 'Healthy',
  degraded: 'Degraded',
  failed: 'Failed',
  pending: 'Pending',
}

export const ALERT_TONE: Record<AlertSeverity, StatusTone> = {
  critical: 'red',
  warning: 'amber',
  info: 'blue',
  positive: 'green',
}
