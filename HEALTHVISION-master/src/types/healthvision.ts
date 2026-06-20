/**
 * HealthVision platform domain types.
 *
 * These types describe the shape of every entity rendered in the SaaS
 * dashboards. The demo data in `src/data/demo/*` conforms to these contracts,
 * so a real automated-ingestion layer can later return the same structures
 * from API calls without any change to the UI components.
 */

/* ------------------------------------------------------------------ */
/* Shared primitives                                                  */
/* ------------------------------------------------------------------ */

export type ModuleId =
  | 'revenue-cycle'
  | 'marketing'
  | 'patient-flow'
  | 'clinical-quality'
  | 'workforce'
  | 'chronic-disease'

export type ModuleStatus = 'pilot-ready' | 'coming-next' | 'roadmap'

/** Restrained operations status colour set used across the product. */
export type StatusTone = 'green' | 'amber' | 'red' | 'blue' | 'neutral'

export type TrendDirection = 'up' | 'down' | 'flat'

/** Whether a metric moving up is good, bad, or neutral. Drives KPI colours. */
export type Sentiment = 'positive' | 'negative' | 'neutral'

export type AccessRole = 'owner' | 'admin' | 'analyst' | 'viewer'

/* ------------------------------------------------------------------ */
/* Organization & access                                              */
/* ------------------------------------------------------------------ */

export interface Organization {
  id: string
  name: string
  /** e.g. "Clinic group", "Hospital", "Polyclinic network" */
  type: string
  region: string
  /** Module ids this organization has purchased / can access. */
  enabledModules: ModuleId[]
  isDemo: boolean
}

export interface UserAccount {
  id: string
  name: string
  email: string
  role: AccessRole
  /** Module ids the user can open. */
  moduleAccess: ModuleId[]
  lastActive: string
  status: 'active' | 'invited' | 'disabled'
}

/* ------------------------------------------------------------------ */
/* Module + KPI + Alerts                                              */
/* ------------------------------------------------------------------ */

export interface ModuleSummary {
  id: ModuleId
  name: string
  /** lucide-react icon name */
  icon: string
  status: ModuleStatus
  statusLabel: string
  buyers: string[]
  /** Short headline metric shown on the overview card. */
  headlineKpi: {
    label: string
    value: string
    trend: TrendDirection
    delta: string
    sentiment: Sentiment
  }
  /** How fresh the module data is. */
  lastSync: string
  openAlerts: number
  description: string
}

export interface DashboardKpi {
  id: string
  label: string
  value: string
  /** Raw numeric value, useful for future sorting / thresholds. */
  rawValue?: number
  unit?: string
  delta?: string
  trend?: TrendDirection
  /** Controls colour: a falling rejection-rate is positive, etc. */
  sentiment?: Sentiment
  context?: string
  icon?: string
}

export type AlertSeverity = 'critical' | 'warning' | 'info' | 'positive'

export interface Alert {
  id: string
  module: ModuleId
  severity: AlertSeverity
  title: string
  detail: string
  /** Human label such as "Daman" or "Cardiology". */
  entity?: string
  metric?: string
  timestamp: string
  acknowledged: boolean
}

/* ------------------------------------------------------------------ */
/* Data sources & sync                                                */
/* ------------------------------------------------------------------ */

export type ConnectorType =
  | 'csv-upload'
  | 'scheduled-export'
  | 'sftp'
  | 'api'
  | 'on-prem'

export type SyncStatus = 'healthy' | 'degraded' | 'failed' | 'pending'

export interface DataSource {
  id: string
  name: string
  connectorType: ConnectorType
  module: ModuleId
  status: SyncStatus
  lastSync: string
  nextSync: string
  /** e.g. "Daily 06:00", "Every 4 hours". */
  cadence: string
  rowsLastRun: number
  failedRowsLastRun: number
  owner: string
}

export interface SyncRun {
  id: string
  sourceId: string
  sourceName: string
  module: ModuleId
  startedAt: string
  durationSeconds: number
  rowsProcessed: number
  failedRows: number
  status: SyncStatus
  nextScheduled: string
}

export interface DataQualityCheck {
  id: string
  source: string
  check:
    | 'missing-required-columns'
    | 'invalid-dates'
    | 'duplicate-records'
    | 'unmapped-payer-names'
    | 'incomplete-department-mapping'
  label: string
  status: 'pass' | 'warn' | 'fail'
  affectedRows: number
  detail: string
}

/* ------------------------------------------------------------------ */
/* Reference dimensions                                               */
/* ------------------------------------------------------------------ */

export interface Payer {
  id: string
  name: string
  /** Share of total claim value, 0-100. */
  mixShare: number
  rejectionRate: number
  collectionRate: number
}

export interface Department {
  id: string
  name: string
}

export interface Doctor {
  id: string
  /** Synthetic display label, never a real patient/staff name. */
  name: string
  department: string
}

/* ------------------------------------------------------------------ */
/* Charting primitives                                                */
/* ------------------------------------------------------------------ */

export interface SeriesPoint {
  label: string
  value: number
}

export interface MultiSeriesPoint {
  label: string
  [seriesKey: string]: number | string
}

/* ------------------------------------------------------------------ */
/* Module 1 — Revenue Cycle                                           */
/* ------------------------------------------------------------------ */

export type ClaimStatus =
  | 'paid'
  | 'partially-paid'
  | 'submitted'
  | 'rejected'
  | 'resubmitted'

export interface RevenueClaim {
  id: string
  invoiceDate: string
  payer: string
  department: string
  doctor: string
  grossAmount: number
  paidAmount: number
  status: ClaimStatus
  rejectionReason?: string
  agingDays: number
}

export interface RevenueCycleData {
  kpis: DashboardKpi[]
  revenueTrend: MultiSeriesPoint[]
  claimsAcceptedVsRejected: MultiSeriesPoint[]
  payerMix: SeriesPoint[]
  rejectionReasons: SeriesPoint[]
  departmentRevenue: SeriesPoint[]
  doctorRevenue: SeriesPoint[]
  payers: Payer[]
  claims: RevenueClaim[]
}

/* ------------------------------------------------------------------ */
/* Module 2 — Marketing & Acquisition                                 */
/* ------------------------------------------------------------------ */

export interface MarketingCampaign {
  id: string
  name: string
  channel: string
  spend: number
  leads: number
  appointments: number
  attendedVisits: number
  revenue: number
  acquisitionCost: number
  roi: number
}

export interface MarketingData {
  kpis: DashboardKpi[]
  leadsByChannel: SeriesPoint[]
  spendVsAppointments: MultiSeriesPoint[]
  sourceToRevenueTrend: MultiSeriesPoint[]
  specialtyDemand: SeriesPoint[]
  conversionFunnel: SeriesPoint[]
  campaigns: MarketingCampaign[]
}

/* ------------------------------------------------------------------ */
/* Module 3 — Patient Flow                                            */
/* ------------------------------------------------------------------ */

export type AppointmentStatus =
  | 'completed'
  | 'checked-in'
  | 'no-show'
  | 'cancelled'
  | 'walk-in'

export interface AppointmentFlow {
  id: string
  appointmentDate: string
  department: string
  provider: string
  scheduledTime: string
  checkInTime: string | null
  waitTimeMinutes: number | null
  status: AppointmentStatus
  visitType: 'new' | 'follow-up' | 'walk-in'
}

export interface PatientFlowData {
  kpis: DashboardKpi[]
  appointmentVolumeByDay: SeriesPoint[]
  waitTimeByDepartment: SeriesPoint[]
  noShowsBySpecialty: SeriesPoint[]
  providerUtilization: SeriesPoint[]
  peakHourHeatmap: { day: string; hour: string; value: number }[]
  appointments: AppointmentFlow[]
}

/* ------------------------------------------------------------------ */
/* Module 4 — Clinical Quality                                        */
/* ------------------------------------------------------------------ */

export interface QualityMetric {
  id: string
  indicator: string
  department: string
  currentValue: number
  targetValue: number
  unit: string
  status: 'on-target' | 'below-target' | 'at-risk'
  trend: TrendDirection
  owner: string
  lastUpdated: string
}

export interface ClinicalQualityData {
  kpis: DashboardKpi[]
  qualityScoreTrend: MultiSeriesPoint[]
  incidentsByCategory: SeriesPoint[]
  followUpComplianceByDept: SeriesPoint[]
  documentationCompletion: SeriesPoint[]
  riskIndicators: SeriesPoint[]
  indicators: QualityMetric[]
}

/* ------------------------------------------------------------------ */
/* Module 5 — Workforce                                               */
/* ------------------------------------------------------------------ */

export interface WorkforceMetric {
  id: string
  /** Placeholder staff identifier — never a real name. */
  staffId: string
  role: string
  department: string
  scheduledHours: number
  workedHours: number
  overtimeHours: number
  utilization: number
  patientLoad: number
  productivityScore: number
}

export interface WorkforceData {
  kpis: DashboardKpi[]
  staffingByDepartment: SeriesPoint[]
  overtimeTrend: MultiSeriesPoint[]
  utilizationByRole: SeriesPoint[]
  absenceTrend: MultiSeriesPoint[]
  productivityByProvider: SeriesPoint[]
  staff: WorkforceMetric[]
}

/* ------------------------------------------------------------------ */
/* Module 6 — Chronic Disease                                         */
/* ------------------------------------------------------------------ */

export interface ChronicDiseaseCohort {
  id: string
  cohort: string
  condition: string
  patientCount: number
  followUpAdherence: number
  highRiskCount: number
  missedFollowUps: number
  outcomeStatus: 'improving' | 'stable' | 'declining'
  lastReviewDate: string
}

export interface ChronicDiseaseData {
  kpis: DashboardKpi[]
  cohortSizeByCondition: SeriesPoint[]
  adherenceTrend: MultiSeriesPoint[]
  riskDistribution: SeriesPoint[]
  missedFollowUpsByDept: SeriesPoint[]
  programOutcomeTrend: MultiSeriesPoint[]
  cohorts: ChronicDiseaseCohort[]
}

/* ------------------------------------------------------------------ */
/* Filters                                                            */
/* ------------------------------------------------------------------ */

export interface DashboardFilters {
  dateRange: string
  dateFrom: string
  dateTo: string
  department: string
  payer: string
}
