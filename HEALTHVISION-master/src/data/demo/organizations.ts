import type { Organization, UserAccount } from '@/types/healthvision'

/**
 * Synthetic demo organizations. No real customer names or logos.
 * The selected organization drives the "Demo workspace" label across the app.
 */
export const DEMO_ORGANIZATIONS: Organization[] = [
  {
    id: 'org-meridian',
    name: 'Meridian Clinic Group',
    type: 'Multi-clinic group',
    region: 'Dubai, UAE',
    enabledModules: [
      'revenue-cycle',
      'marketing',
      'patient-flow',
      'clinical-quality',
      'workforce',
      'chronic-disease',
    ],
    isDemo: true,
  },
]

export const DEFAULT_ORG_ID = DEMO_ORGANIZATIONS[0].id

/** Synthetic platform users for the Settings page (no real people). */
export const DEMO_USERS: UserAccount[] = [
  {
    id: 'user-1',
    name: 'O. Al-Mansoori',
    email: 'owner@meridian.demo',
    role: 'owner',
    moduleAccess: [
      'revenue-cycle',
      'marketing',
      'patient-flow',
      'clinical-quality',
      'workforce',
      'chronic-disease',
    ],
    lastActive: '2 minutes ago',
    status: 'active',
  },
  {
    id: 'user-2',
    name: 'Finance Admin',
    email: 'finance.admin@meridian.demo',
    role: 'admin',
    moduleAccess: ['revenue-cycle', 'workforce'],
    lastActive: '1 hour ago',
    status: 'active',
  },
  {
    id: 'user-3',
    name: 'RCM Analyst',
    email: 'rcm.analyst@meridian.demo',
    role: 'analyst',
    moduleAccess: ['revenue-cycle'],
    lastActive: 'Yesterday',
    status: 'active',
  },
  {
    id: 'user-4',
    name: 'Operations Viewer',
    email: 'ops.viewer@meridian.demo',
    role: 'viewer',
    moduleAccess: ['patient-flow', 'workforce'],
    lastActive: '3 days ago',
    status: 'active',
  },
  {
    id: 'user-5',
    name: 'Marketing Lead',
    email: 'growth@meridian.demo',
    role: 'analyst',
    moduleAccess: ['marketing'],
    lastActive: 'Invitation pending',
    status: 'invited',
  },
]
