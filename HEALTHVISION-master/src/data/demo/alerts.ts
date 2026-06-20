import type { Alert } from '@/types/healthvision'

/**
 * Operational alert feed across all modules. Surfaced on the overview page
 * and filtered per-module on each dashboard. All entities are synthetic.
 */
export const DEMO_ALERTS: Alert[] = [
  // Revenue Cycle
  {
    id: 'alert-rc-1',
    module: 'revenue-cycle',
    severity: 'critical',
    title: 'Rejection rate spike — Daman',
    detail:
      'Daman rejection rate rose to 18.2% over the last 7 days, up 3.4 points vs the trailing 30-day average.',
    entity: 'Daman',
    metric: 'Rejection rate',
    timestamp: 'Today, 06:02',
    acknowledged: false,
  },
  {
    id: 'alert-rc-2',
    module: 'revenue-cycle',
    severity: 'warning',
    title: 'Unpaid claims over 45 days',
    detail:
      '47 claims worth AED 412,800 have aged beyond 45 days and need follow-up with payers.',
    entity: 'All payers',
    metric: 'Unpaid aging',
    timestamp: 'Today, 06:02',
    acknowledged: false,
  },
  {
    id: 'alert-rc-3',
    module: 'revenue-cycle',
    severity: 'warning',
    title: 'Payer rejection concentration',
    detail:
      '62% of this month\u2019s rejected value is concentrated in two payers — review coding and eligibility checks.',
    entity: 'Daman, Bupa Arabia',
    metric: 'Rejection concentration',
    timestamp: 'Yesterday, 06:00',
    acknowledged: false,
  },
  {
    id: 'alert-rc-4',
    module: 'revenue-cycle',
    severity: 'info',
    title: 'Department revenue drop — Dermatology',
    detail:
      'Dermatology net revenue is down 9.1% month-over-month, mainly from lower visit volume.',
    entity: 'Dermatology',
    metric: 'Department revenue',
    timestamp: 'Yesterday, 06:00',
    acknowledged: true,
  },
  // Marketing
  {
    id: 'alert-mk-1',
    module: 'marketing',
    severity: 'warning',
    title: 'High spend, low appointment conversion',
    detail:
      'Paid Search — Orthopedics spent AED 38,400 but converted only 4.2% of leads to booked appointments.',
    entity: 'Paid Search — Orthopedics',
    metric: 'Conversion rate',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-mk-2',
    module: 'marketing',
    severity: 'info',
    title: 'Specialty demand spike — Dermatology',
    detail:
      'Dermatology lead volume rose 22% week-over-week; consider reallocating budget and clinic capacity.',
    entity: 'Dermatology',
    metric: 'Lead volume',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  // Patient Flow
  {
    id: 'alert-pf-1',
    module: 'patient-flow',
    severity: 'critical',
    title: 'Waiting time above target — Pediatrics',
    detail:
      'Average wait in Pediatrics reached 41 minutes today, above the 30-minute internal target.',
    entity: 'Pediatrics',
    metric: 'Waiting time',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-pf-2',
    module: 'patient-flow',
    severity: 'warning',
    title: 'High no-show specialty — Dental',
    detail:
      'Dental no-show rate is 16.8% this week, the highest across specialties.',
    entity: 'Dental',
    metric: 'No-show rate',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-pf-3',
    module: 'patient-flow',
    severity: 'info',
    title: 'Peak-hour overload — 10:00–12:00',
    detail:
      'Late-morning slots are running at 96% provider utilization with limited buffer for walk-ins.',
    entity: 'All departments',
    metric: 'Peak-hour load',
    timestamp: 'Demo data',
    acknowledged: true,
  },
  // Clinical Quality
  {
    id: 'alert-cq-1',
    module: 'clinical-quality',
    severity: 'warning',
    title: 'Indicator below target — Follow-up compliance',
    detail:
      'Cardiology follow-up compliance is 71% against an 85% internal target.',
    entity: 'Cardiology',
    metric: 'Follow-up compliance',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-cq-2',
    module: 'clinical-quality',
    severity: 'info',
    title: 'Documentation gap — Internal Medicine',
    detail:
      'Documentation completion dropped to 91.2% for Internal Medicine encounters last week.',
    entity: 'Internal Medicine',
    metric: 'Documentation completion',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-cq-3',
    module: 'clinical-quality',
    severity: 'warning',
    title: 'Overdue quality action',
    detail:
      '3 open quality actions are past their target review date and awaiting owner sign-off.',
    entity: 'Quality committee',
    metric: 'Open actions',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  // Workforce
  {
    id: 'alert-wf-1',
    module: 'workforce',
    severity: 'warning',
    title: 'Overtime spike — Nursing',
    detail:
      'Nursing overtime reached 312 hours this period, up 28% vs the trailing average.',
    entity: 'Nursing',
    metric: 'Overtime hours',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-wf-2',
    module: 'workforce',
    severity: 'info',
    title: 'Low utilization — Radiology',
    detail:
      'Radiology utilization is 64%, below the 75% planning threshold for the department.',
    entity: 'Radiology',
    metric: 'Utilization',
    timestamp: 'Demo data',
    acknowledged: true,
  },
  // Chronic Disease
  {
    id: 'alert-cd-1',
    module: 'chronic-disease',
    severity: 'critical',
    title: 'Missed follow-up spike — Diabetes',
    detail:
      'The Diabetes Type 2 cohort recorded 38 missed follow-ups this month, up 41% vs last month.',
    entity: 'Diabetes Type 2',
    metric: 'Missed follow-ups',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-cd-2',
    module: 'chronic-disease',
    severity: 'warning',
    title: 'High-risk cohort increase — Hypertension',
    detail:
      'High-risk patients in the Hypertension cohort rose by 14 in the last review cycle.',
    entity: 'Hypertension',
    metric: 'High-risk count',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-cd-3',
    module: 'chronic-disease',
    severity: 'warning',
    title: 'Adherence below target',
    detail:
      'Overall follow-up adherence fell to 76.3%, below the 80% program target.',
    entity: 'All cohorts',
    metric: 'Adherence',
    timestamp: 'Demo data',
    acknowledged: false,
  },
  {
    id: 'alert-cd-4',
    module: 'chronic-disease',
    severity: 'info',
    title: 'Program performance drop',
    detail:
      'Controlled-case share for the Asthma program slipped 2.8 points this quarter.',
    entity: 'Asthma program',
    metric: 'Program score',
    timestamp: 'Demo data',
    acknowledged: true,
  },
]
