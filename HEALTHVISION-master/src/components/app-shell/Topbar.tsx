'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Menu,
  ChevronDown,
  Building2,
  RefreshCw,
  User,
  LogOut,
  Settings,
  Check,
} from 'lucide-react'
import { useAppState } from './AppState'
import { cn } from '@/lib/utils'

interface TopbarProps {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const { org, organizations, setOrgId, logout } = useAppState()
  const router = useRouter()
  const [orgOpen, setOrgOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const orgRef = useRef<HTMLDivElement>(null)
  const userRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (orgRef.current && !orgRef.current.contains(e.target as Node))
        setOrgOpen(false)
      if (userRef.current && !userRef.current.contains(e.target as Node))
        setUserOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-4 sm:px-6">
      <button
        className="rounded-lg p-2 text-navy hover:bg-navy/5 lg:hidden"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Organization selector */}
      <div className="relative" ref={orgRef}>
        <button
          onClick={() => organizations.length > 1 && setOrgOpen((v) => !v)}
          className={`flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-navy transition-colors ${
            organizations.length > 1 ? 'hover:bg-surface' : 'cursor-default'
          }`}
        >
          <Building2 size={16} className="text-gold" />
          <span className="max-w-[9rem] truncate sm:max-w-none">
            {org.name}
          </span>
          {organizations.length > 1 && (
            <ChevronDown size={14} className="text-text-primary/40" />
          )}
        </button>
        {orgOpen && organizations.length > 1 && (
          <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
            <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-text-primary/40">
              Switch organization
            </p>
            {organizations.map((o) => (
              <button
                key={o.id}
                onClick={() => {
                  setOrgId(o.id)
                  setOrgOpen(false)
                }}
                className="flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-surface"
              >
                <span className="mt-0.5 w-4 shrink-0">
                  {o.id === org.id && (
                    <Check size={14} className="text-gold" />
                  )}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-navy">
                    {o.name}
                  </span>
                  <span className="block text-xs text-text-primary/50">
                    {o.type} · {o.region} · {o.enabledModules.length} modules
                  </span>
                </span>
              </button>
            ))}
            <p className="mt-1 border-t border-gray-100 px-3 pt-2 text-[11px] text-text-primary/40">
              Organization provisioning is a placeholder in this demo.
            </p>
          </div>
        )}
      </div>

      {/* Sync status — pushed right */}
      <div className="ml-auto hidden items-center gap-2 rounded-lg bg-surface px-3 py-1.5 md:flex">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
        </span>
        <RefreshCw size={13} className="text-text-primary/40" />
        <span className="text-xs text-text-primary/60">
          Last sync <span className="font-semibold text-navy">Today, 06:00</span>
        </span>
      </div>

      <span className="ml-auto inline-flex items-center rounded-full bg-gold/10 px-2.5 py-1 text-[11px] font-semibold text-gold-muted md:ml-0">
        Demo workspace
      </span>

      {/* User menu */}
      <div className="relative" ref={userRef}>
        <button
          onClick={() => setUserOpen((v) => !v)}
          className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-surface"
          aria-label="User menu"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
            OA
          </span>
          <ChevronDown size={14} className="hidden text-text-primary/40 sm:block" />
        </button>
        {userOpen && (
          <div className="absolute right-0 top-full z-50 mt-1 w-56 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
            <div className="border-b border-gray-100 px-3 pb-2 pt-1">
              <p className="text-sm font-semibold text-navy">O. Al-Mansoori</p>
              <p className="text-xs text-text-primary/50">Owner · Demo account</p>
            </div>
            <MenuRow icon={User} label="Profile (placeholder)" />
            <MenuRow
              icon={Settings}
              label="Settings"
              onClick={() => {
                router.push('/app/settings')
                setUserOpen(false)
              }}
            />
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-red-700 hover:bg-surface"
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

function MenuRow({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType
  label: string
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-text-primary/80 hover:bg-surface',
        !onClick && 'cursor-default opacity-70'
      )}
    >
      <Icon size={15} />
      {label}
    </button>
  )
}
