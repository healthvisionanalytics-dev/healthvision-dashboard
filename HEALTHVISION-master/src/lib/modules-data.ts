export type ModuleStatus = 'pilot-ready' | 'coming-next' | 'roadmap'

export interface Module {
  id: string
  name: string
  icon: string
  shortDescription: string
  tracks: string[]
  buyers: string[]
  status: ModuleStatus
  statusLabel: string
}

export const MODULES: Module[] = [
  {
    id: 'revenue-cycle',
    name: 'Revenue Cycle Intelligence',
    icon: 'TrendingUp',
    shortDescription: 'Full visibility into claims, collections, payer performance, and revenue leakage across departments and doctors.',
    tracks: [
      'Claim rejections and rejection rate',
      'Payer performance and payer mix',
      'Unpaid balances and aging',
      'Collection trends and rates',
      'Department and doctor revenue',
      'Average days to payment',
    ],
    buyers: ['CFO', 'Finance Manager', 'Revenue Cycle Manager'],
    status: 'pilot-ready',
    statusLabel: 'Pilot-ready',
  },
  {
    id: 'marketing',
    name: 'Marketing & Acquisition Intelligence',
    icon: 'Megaphone',
    shortDescription: 'Track campaign ROI, patient acquisition cost, source-to-appointment conversion, and specialty demand signals.',
    tracks: [
      'Campaign performance and spend',
      'Patient acquisition cost',
      'Source-to-appointment conversion',
      'Specialty demand trends',
      'No-show rate by campaign',
      'Campaign ROI',
    ],
    buyers: ['Marketing Manager', 'CEO'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'patient-flow',
    name: 'Patient Flow Intelligence',
    icon: 'Activity',
    shortDescription: 'Monitor appointment volume, waiting times, no-shows, and provider and room utilization in real time.',
    tracks: [
      'Appointment volume and trends',
      'Waiting time by department',
      'No-show rate and patterns',
      'Provider utilization',
      'Room utilization',
      'Peak hours and bottlenecks',
    ],
    buyers: ['Operations Manager', 'Clinic Manager'],
    status: 'coming-next',
    statusLabel: 'Coming next',
  },
  {
    id: 'clinical-quality',
    name: 'Clinical Quality Intelligence',
    icon: 'ShieldCheck',
    shortDescription: 'Track quality indicators, incident trends, compliance signals, and care pathway performance across departments.',
    tracks: [
      'Quality scores and indicators',
      'Incident trends by category',
      'Documentation completion',
      'Follow-up compliance',
      'Open quality actions',
      'Performance vs internal targets',
    ],
    buyers: ['Medical Director', 'Quality Manager'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'workforce',
    name: 'Workforce Intelligence',
    icon: 'Users',
    shortDescription: 'Monitor staffing levels, utilization, overtime patterns, and productivity by department and provider.',
    tracks: [
      'Active staff and scheduled hours',
      'Worked hours vs scheduled',
      'Overtime and absence rate',
      'Utilization by role and department',
      'Revenue per provider',
      'Productivity by department',
    ],
    buyers: ['HR Director', 'Operations Leader'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'chronic-disease',
    name: 'Chronic Disease Intelligence',
    icon: 'HeartPulse',
    shortDescription: 'Track chronic patient cohorts, follow-up adherence, risk indicators, and program performance.',
    tracks: [
      'Patient cohorts by condition',
      'Follow-up adherence rates',
      'High-risk patient identification',
      'Missed follow-ups',
      'Controlled vs uncontrolled cases',
      'Insurance program performance',
    ],
    buyers: ['Clinical Director', 'Insurance Team'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
]
