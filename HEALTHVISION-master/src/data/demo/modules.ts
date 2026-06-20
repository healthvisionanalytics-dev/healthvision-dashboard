import type { ModuleId, ModuleStatus, ModuleSummary } from '@/types/healthvision'

/**
 * Platform-level module metadata used by the app shell sidebar and the
 * /app overview page. Detailed per-module datasets live in their own files.
 */

export interface ModuleMeta {
  id: ModuleId
  name: string
  shortName: string
  icon: string
  status: ModuleStatus
  statusLabel: string
  route: string
  buyers: string[]
}

export const MODULE_META: ModuleMeta[] = [
  {
    id: 'revenue-cycle',
    name: 'Revenue Cycle Intelligence',
    shortName: 'Revenue Cycle',
    icon: 'Receipt',
    status: 'pilot-ready',
    statusLabel: 'Pilot-ready',
    route: '/app/revenue-cycle',
    buyers: ['CFO', 'Finance Manager', 'Revenue Cycle Manager'],
  },
  {
    id: 'marketing',
    name: 'Marketing & Acquisition Intelligence',
    shortName: 'Marketing',
    icon: 'Megaphone',
    status: 'roadmap',
    statusLabel: 'Demo / Roadmap',
    route: '/app/marketing',
    buyers: ['CEO', 'Marketing Manager', 'Growth Lead'],
  },
  {
    id: 'patient-flow',
    name: 'Patient Flow Intelligence',
    shortName: 'Patient Flow',
    icon: 'Activity',
    status: 'coming-next',
    statusLabel: 'Coming next',
    route: '/app/patient-flow',
    buyers: ['Operations Manager', 'Clinic Manager', 'COO'],
  },
  {
    id: 'clinical-quality',
    name: 'Clinical Quality Intelligence',
    shortName: 'Clinical Quality',
    icon: 'ShieldCheck',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    route: '/app/clinical-quality',
    buyers: ['Medical Director', 'Quality Manager'],
  },
  {
    id: 'workforce',
    name: 'Workforce Intelligence',
    shortName: 'Workforce',
    icon: 'Users',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    route: '/app/workforce',
    buyers: ['HR Director', 'Operations Leader'],
  },
  {
    id: 'chronic-disease',
    name: 'Chronic Disease Intelligence',
    shortName: 'Chronic Disease',
    icon: 'HeartPulse',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    route: '/app/chronic-disease',
    buyers: ['Clinical Director', 'Chronic Care Manager', 'Insurance Team'],
  },
]

export const MODULE_BY_ID: Record<ModuleId, ModuleMeta> = MODULE_META.reduce(
  (acc, m) => {
    acc[m.id] = m
    return acc
  },
  {} as Record<ModuleId, ModuleMeta>
)

/** Overview cards: headline KPI + alert counts per module. */
export const MODULE_SUMMARIES: ModuleSummary[] = [
  {
    id: 'revenue-cycle',
    name: 'Revenue Cycle Intelligence',
    icon: 'Receipt',
    status: 'pilot-ready',
    statusLabel: 'Pilot-ready',
    buyers: ['CFO', 'Finance Manager', 'Revenue Cycle Manager'],
    headlineKpi: {
      label: 'Net collected (MTD)',
      value: 'AED 2.41M',
      trend: 'up',
      delta: '+8.2%',
      sentiment: 'positive',
    },
    lastSync: 'Today, 06:00',
    openAlerts: 4,
    description:
      'Claims, collections, payer performance and revenue leakage across departments and doctors.',
  },
  {
    id: 'marketing',
    name: 'Marketing & Acquisition Intelligence',
    icon: 'Megaphone',
    status: 'roadmap',
    statusLabel: 'Demo / Roadmap',
    buyers: ['CEO', 'Marketing Manager'],
    headlineKpi: {
      label: 'New patient leads',
      value: '1,284',
      trend: 'up',
      delta: '+11.4%',
      sentiment: 'positive',
    },
    lastSync: 'Demo data',
    openAlerts: 2,
    description:
      'Campaign ROI, acquisition cost, source-to-appointment conversion and specialty demand.',
  },
  {
    id: 'patient-flow',
    name: 'Patient Flow Intelligence',
    icon: 'Activity',
    status: 'coming-next',
    statusLabel: 'Coming next',
    buyers: ['Operations Manager', 'COO'],
    headlineKpi: {
      label: 'Avg. waiting time',
      value: '23 min',
      trend: 'down',
      delta: '-3 min',
      sentiment: 'positive',
    },
    lastSync: 'Demo data',
    openAlerts: 3,
    description:
      'Appointment volume, waiting times, no-shows and provider / room utilization.',
  },
  {
    id: 'clinical-quality',
    name: 'Clinical Quality Intelligence',
    icon: 'ShieldCheck',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    buyers: ['Medical Director', 'Quality Manager'],
    headlineKpi: {
      label: 'Quality score',
      value: '88.4',
      trend: 'up',
      delta: '+1.6',
      sentiment: 'positive',
    },
    lastSync: 'Demo data',
    openAlerts: 3,
    description:
      'Quality indicators, incident trends, follow-up compliance and documentation completion.',
  },
  {
    id: 'workforce',
    name: 'Workforce Intelligence',
    icon: 'Users',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    buyers: ['HR Director', 'Operations Leader'],
    headlineKpi: {
      label: 'Staff utilization',
      value: '82.6%',
      trend: 'flat',
      delta: '+0.4%',
      sentiment: 'neutral',
    },
    lastSync: 'Demo data',
    openAlerts: 2,
    description:
      'Staffing levels, overtime patterns, utilization and productivity by department and provider.',
  },
  {
    id: 'chronic-disease',
    name: 'Chronic Disease Intelligence',
    icon: 'HeartPulse',
    status: 'roadmap',
    statusLabel: 'Roadmap',
    buyers: ['Clinical Director', 'Chronic Care Manager'],
    headlineKpi: {
      label: 'Follow-up adherence',
      value: '76.3%',
      trend: 'down',
      delta: '-2.1%',
      sentiment: 'negative',
    },
    lastSync: 'Demo data',
    openAlerts: 4,
    description:
      'Chronic cohorts, follow-up adherence, risk indicators and program performance.',
  },
]
