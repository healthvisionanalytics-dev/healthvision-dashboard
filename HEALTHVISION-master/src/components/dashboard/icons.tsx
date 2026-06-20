import {
  Activity,
  Banknote,
  CircleAlert,
  FileSpreadsheet,
  HeartPulse,
  Hourglass,
  Megaphone,
  Percent,
  Receipt,
  Scale,
  ShieldCheck,
  Timer,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

/**
 * Demo data stores lucide icon *names* as strings so the data layer stays
 * serialisable (a future API can return the same shape). This map resolves
 * those names to components. Falls back to a neutral icon.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  Receipt,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  Wallet,
  Banknote,
  Scale,
  FileSpreadsheet,
  CircleAlert,
  Percent,
  TrendingUp,
  Timer,
  Hourglass,
}

export function resolveIcon(name?: string): LucideIcon {
  if (name && ICON_MAP[name]) return ICON_MAP[name]
  return Activity
}

/**
 * Renders a lucide icon by name. Declared at module scope so it is a stable
 * component (avoids creating components during render).
 */
export function DynamicIcon({
  name,
  size = 18,
  className,
}: {
  name?: string
  size?: number
  className?: string
}) {
  const Icon = name && ICON_MAP[name] ? ICON_MAP[name] : Activity
  return <Icon size={size} className={className} />
}
