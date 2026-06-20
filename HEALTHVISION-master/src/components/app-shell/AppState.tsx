'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  DEMO_ORGANIZATIONS,
  DEFAULT_ORG_ID,
} from '@/data/demo/organizations'
import type { DashboardFilters, Organization } from '@/types/healthvision'

const AUTH_KEY = 'hv_demo_authed'
const ORG_KEY = 'hv_demo_org'

interface AppState {
  authed: boolean
  authResolved: boolean
  login: () => void
  logout: () => void
  org: Organization
  setOrgId: (id: string) => void
  organizations: Organization[]
  filters: DashboardFilters
  setFilters: (next: Partial<DashboardFilters>) => void
}

const AppStateContext = createContext<AppState | null>(null)

export const DATE_RANGES = [
  'Last 7 days',
  'Last 30 days',
  'This month',
  'Last quarter',
  'Year to date',
  'Custom range',
]

const DEFAULT_FILTERS: DashboardFilters = {
  dateRange: 'Last 30 days',
  dateFrom: '',
  dateTo: '',
  department: 'All departments',
  payer: 'All payers',
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false)
  const [authResolved, setAuthResolved] = useState(false)
  const [orgId, setOrgIdState] = useState(DEFAULT_ORG_ID)
  const [filters, setFiltersState] = useState<DashboardFilters>(DEFAULT_FILTERS)

  // Resolve persisted demo auth/org on mount (client only). Reading from
  // localStorage must happen after mount to avoid an SSR hydration mismatch,
  // so this is the legitimate "sync from external store on mount" case. The
  // synchronous setState here runs exactly once and is intentional.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      setAuthed(window.localStorage.getItem(AUTH_KEY) === '1')
      const savedOrg = window.localStorage.getItem(ORG_KEY)
      if (savedOrg && DEMO_ORGANIZATIONS.some((o) => o.id === savedOrg)) {
        setOrgIdState(savedOrg)
      }
    } catch {
      /* ignore storage access errors */
    }
    setAuthResolved(true)
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  const login = () => {
    try {
      window.localStorage.setItem(AUTH_KEY, '1')
    } catch {
      /* ignore */
    }
    setAuthed(true)
  }

  const logout = () => {
    try {
      window.localStorage.removeItem(AUTH_KEY)
    } catch {
      /* ignore */
    }
    setAuthed(false)
  }

  const setOrgId = (id: string) => {
    setOrgIdState(id)
    try {
      window.localStorage.setItem(ORG_KEY, id)
    } catch {
      /* ignore */
    }
  }

  const setFilters = (next: Partial<DashboardFilters>) =>
    setFiltersState((prev) => ({ ...prev, ...next }))

  const org =
    DEMO_ORGANIZATIONS.find((o) => o.id === orgId) ?? DEMO_ORGANIZATIONS[0]

  const value = useMemo<AppState>(
    () => ({
      authed,
      authResolved,
      login,
      logout,
      org,
      setOrgId,
      organizations: DEMO_ORGANIZATIONS,
      filters,
      setFilters,
    }),
    [authed, authResolved, org, filters]
  )

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider')
  }
  return ctx
}
