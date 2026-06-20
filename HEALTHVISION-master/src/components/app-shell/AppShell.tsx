'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader } from 'lucide-react'
import { AppStateProvider, useAppState } from './AppState'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

function ShellInner({ children }: { children: React.ReactNode }) {
  const { authed, authResolved } = useAppState()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (authResolved && !authed) {
      router.replace('/login')
    }
  }, [authResolved, authed, router])

  // While auth resolves (or redirect is in flight), show a calm splash.
  if (!authResolved || !authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <div className="flex flex-col items-center gap-3 text-navy">
          <Loader size={28} className="animate-spin text-gold" />
          <p className="text-sm text-text-primary/60">
            Loading secure workspace…
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AppStateProvider>
      <ShellInner>{children}</ShellInner>
    </AppStateProvider>
  )
}
