'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Receipt,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  LayoutDashboard,
  Database,
  Settings,
  X,
  type LucideIcon,
} from 'lucide-react'
import { MODULE_META } from '@/data/demo/modules'
import { useAppState } from './AppState'
import { cn } from '@/lib/utils'
import type { ModuleStatus } from '@/types/healthvision'

const ICONS: Record<string, LucideIcon> = {
  Receipt,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
}

const statusDot: Record<ModuleStatus, string> = {
  'pilot-ready': 'bg-gold',
  'coming-next': 'bg-blue-600',
  roadmap: 'bg-gray-300',
}

interface SidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { org } = useAppState()

  const isActive = (route: string) =>
    pathname === route || pathname.startsWith(route + '/')

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/40 lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-navy-dark bg-navy text-white transition-transform duration-200 lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between gap-2 border-b border-white/10 px-5">
          <Link href="/app" className="flex items-center gap-2.5" onClick={onClose}>
            <Image
              src="/logo.png"
              alt="HealthVision"
              width={32}
              height={32}
              className="h-8 w-8 rounded-full object-cover ring-1 ring-white/20"
            />
            <span className="text-base font-bold tracking-tight">
              Health<span className="text-gold">Vision</span>
            </span>
          </Link>
          <button
            className="rounded p-1 text-white/60 hover:bg-white/10 lg:hidden"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {/* Overview */}
          <NavItem
            href="/app"
            label="Overview"
            icon={LayoutDashboard}
            active={pathname === '/app'}
            onClose={onClose}
          />

          <p className="mb-1 mt-5 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40">
            Intelligence Modules
          </p>
          <ul className="space-y-0.5">
            {MODULE_META.map((m) => {
              const Icon = ICONS[m.icon] ?? Activity
              const enabled = org.enabledModules.includes(m.id)
              return (
                <li key={m.id}>
                  <Link
                    href={m.route}
                    onClick={onClose}
                    className={cn(
                      'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                      isActive(m.route)
                        ? 'bg-white/10 font-semibold text-white'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <Icon size={17} className="shrink-0" />
                    <span className="flex-1 truncate">{m.shortName}</span>
                    <span
                      className={cn(
                        'h-1.5 w-1.5 shrink-0 rounded-full',
                        statusDot[m.status]
                      )}
                      title={m.statusLabel}
                    />
                    {!enabled && (
                      <span className="text-[9px] uppercase tracking-wide text-white/30">
                        Off
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <p className="mb-1 mt-5 px-3 text-[10px] font-semibold uppercase tracking-widest text-white/40">
            Platform
          </p>
          <ul className="space-y-0.5">
            <li>
              <NavItem
                href="/app/data-sources"
                label="Data Sources"
                icon={Database}
                active={isActive('/app/data-sources')}
                onClose={onClose}
              />
            </li>
            <li>
              <NavItem
                href="/app/settings"
                label="Settings"
                icon={Settings}
                active={isActive('/app/settings')}
                onClose={onClose}
              />
            </li>
          </ul>
        </nav>

        {/* Demo footer badge */}
        <div className="border-t border-white/10 p-4">
          <div className="rounded-lg bg-gold/15 px-3 py-2.5">
            <p className="text-[11px] font-semibold text-gold">Demo workspace</p>
            <p className="mt-0.5 text-[11px] leading-snug text-white/50">
              Synthetic data for evaluation. No real patient records.
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  onClose,
}: {
  href: string
  label: string
  icon: LucideIcon
  active: boolean
  onClose: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClose}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
        active
          ? 'bg-white/10 font-semibold text-white'
          : 'text-white/70 hover:bg-white/5 hover:text-white'
      )}
    >
      <Icon size={17} className="shrink-0" />
      <span className="truncate">{label}</span>
    </Link>
  )
}
