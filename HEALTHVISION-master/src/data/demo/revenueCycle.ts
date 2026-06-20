import type {
  RevenueCycleData,
  RevenueClaim,
  ClaimStatus,
  Payer,
} from '@/types/healthvision'

/**
 * Revenue Cycle Intelligence — pilot-ready module.
 * Demo data is generated deterministically (seeded) so server and client
 * renders match. Replace this module with an API call returning the same
 * `RevenueCycleData` shape when automated ingestion goes live.
 */

/* Deterministic pseudo-random generator (LCG) — stable across SSR/CSR. */
function makeRng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const PAYERS = ['Daman', 'Bupa Arabia', 'Tawuniya', 'AXA Gulf', 'Self-pay']
const DEPARTMENTS = [
  'Cardiology',
  'Orthopedics',
  'Dermatology',
  'Pediatrics',
  'Internal Medicine',
  'Dental',
  'Radiology',
]
const DOCTORS = [
  'Dr. A. Hassan',
  'Dr. L. Farouk',
  'Dr. M. Said',
  'Dr. R. Khalil',
  'Dr. S. Aziz',
  'Dr. N. Yusuf',
  'Dr. K. Omar',
]
const REJECTION_REASONS = [
  'Eligibility not verified',
  'Missing pre-authorization',
  'Incorrect coding',
  'Service not covered',
  'Late submission',
  'Duplicate claim',
]

function pad(n: number, width = 5) {
  return n.toString().padStart(width, '0')
}

function generateClaims(count: number): RevenueClaim[] {
  const rng = makeRng(20260601)
  const claims: RevenueClaim[] = []
  for (let i = 0; i < count; i++) {
    const payer = PAYERS[Math.floor(rng() * PAYERS.length)]
    const department = DEPARTMENTS[Math.floor(rng() * DEPARTMENTS.length)]
    const doctor = DOCTORS[Math.floor(rng() * DOCTORS.length)]
    const gross = Math.round((400 + rng() * 7600) / 10) * 10

    // Status distribution skewed toward paid, with realistic rejections.
    const roll = rng()
    let status: ClaimStatus
    if (roll < 0.58) status = 'paid'
    else if (roll < 0.72) status = 'partially-paid'
    else if (roll < 0.85) status = 'submitted'
    else if (roll < 0.95) status = 'rejected'
    else status = 'resubmitted'

    let paid = 0
    if (status === 'paid') paid = gross
    else if (status === 'partially-paid')
      paid = Math.round((gross * (0.4 + rng() * 0.4)) / 10) * 10
    else if (status === 'resubmitted')
      paid = Math.round((gross * (0.3 + rng() * 0.5)) / 10) * 10

    const rejectionReason =
      status === 'rejected' || status === 'resubmitted'
        ? REJECTION_REASONS[Math.floor(rng() * REJECTION_REASONS.length)]
        : undefined

    // Aging: paid claims low, open/rejected claims higher.
    const baseAging =
      status === 'paid'
        ? Math.floor(rng() * 20)
        : status === 'submitted'
          ? Math.floor(10 + rng() * 35)
          : Math.floor(20 + rng() * 55)

    const day = (i % 28) + 1
    const invoiceDate = `2026-05-${pad(day, 2)}`

    claims.push({
      id: `CLM-${pad(10240 + i)}`,
      invoiceDate,
      payer,
      department,
      doctor,
      grossAmount: gross,
      paidAmount: paid,
      status,
      rejectionReason,
      agingDays: baseAging,
    })
  }
  // Sort newest invoice first for a natural table order.
  return claims.sort((a, b) => b.invoiceDate.localeCompare(a.invoiceDate))
}

const CLAIMS = generateClaims(48)

/* Aggregate the generated claims into chart series so numbers reconcile. */
function sumBy<T>(rows: T[], key: (r: T) => string, value: (r: T) => number) {
  const map = new Map<string, number>()
  for (const r of rows) {
    map.set(key(r), (map.get(key(r)) ?? 0) + value(r))
  }
  return map
}

const payerMixMap = sumBy(
  CLAIMS,
  (c) => c.payer,
  (c) => c.grossAmount
)
const totalGross = [...payerMixMap.values()].reduce((a, b) => a + b, 0)

const PAYER_MIX = [...payerMixMap.entries()]
  .map(([label, value]) => ({ label, value: Math.round((value / totalGross) * 1000) / 10 }))
  .sort((a, b) => b.value - a.value)

const deptRevenueMap = sumBy(
  CLAIMS,
  (c) => c.department,
  (c) => c.paidAmount
)
const DEPARTMENT_REVENUE = [...deptRevenueMap.entries()]
  .map(([label, value]) => ({ label, value: Math.round(value) }))
  .sort((a, b) => b.value - a.value)

const doctorRevenueMap = sumBy(
  CLAIMS,
  (c) => c.doctor,
  (c) => c.paidAmount
)
const DOCTOR_REVENUE = [...doctorRevenueMap.entries()]
  .map(([label, value]) => ({ label, value: Math.round(value) }))
  .sort((a, b) => b.value - a.value)
  .slice(0, 6)

const rejectionMap = sumBy(
  CLAIMS.filter((c) => c.rejectionReason),
  (c) => c.rejectionReason as string,
  () => 1
)
const REJECTION_REASONS_SERIES = [...rejectionMap.entries()]
  .map(([label, value]) => ({ label, value }))
  .sort((a, b) => b.value - a.value)

/* Payer performance summary. */
const PAYERS_SUMMARY: Payer[] = PAYERS.map((name, idx) => {
  const payerClaims = CLAIMS.filter((c) => c.payer === name)
  const rejected = payerClaims.filter(
    (c) => c.status === 'rejected' || c.status === 'resubmitted'
  ).length
  const gross = payerClaims.reduce((a, c) => a + c.grossAmount, 0)
  const paid = payerClaims.reduce((a, c) => a + c.paidAmount, 0)
  return {
    id: `payer-${idx}`,
    name,
    mixShare: Math.round((gross / totalGross) * 1000) / 10,
    rejectionRate:
      payerClaims.length > 0
        ? Math.round((rejected / payerClaims.length) * 1000) / 10
        : 0,
    collectionRate: gross > 0 ? Math.round((paid / gross) * 1000) / 10 : 0,
  }
}).sort((a, b) => b.mixShare - a.mixShare)

export const REVENUE_CYCLE_DATA: RevenueCycleData = {
  kpis: [
    {
      id: 'gross-profit-margin',
      label: 'Gross profit margin',
      value: '38.7%',
      delta: '+1.8pp',
      trend: 'up',
      sentiment: 'positive',
      context: 'vs last month',
      icon: 'Percent',
    },
    {
      id: 'total-revenue-converted',
      label: 'Total revenue converted',
      value: 'AED 2.41M',
      delta: '+8.2%',
      trend: 'up',
      sentiment: 'positive',
      context: 'collected this period',
      icon: 'Wallet',
    },
    {
      id: 'cost-per-case',
      label: 'Cost per case',
      value: 'AED 305',
      delta: '-3.1%',
      trend: 'down',
      sentiment: 'positive',
      context: 'vs last month',
      icon: 'Receipt',
    },
    {
      id: 'revenue-per-case',
      label: 'Revenue per case',
      value: 'AED 497',
      delta: '+4.5%',
      trend: 'up',
      sentiment: 'positive',
      context: 'vs last month',
      icon: 'TrendingUp',
    },
    {
      id: 'ebit',
      label: 'EBIT',
      value: 'AED 612.0K',
      delta: '+6.7%',
      trend: 'up',
      sentiment: 'positive',
      context: 'earnings before interest & taxes',
      icon: 'Banknote',
    },
    {
      id: 'expense-to-revenue',
      label: 'Expenses-to-revenue ratio',
      value: '61.3%',
      delta: '-1.8pp',
      trend: 'down',
      sentiment: 'positive',
      context: 'lower is better',
      icon: 'Scale',
    },
  ],
  revenueTrend: [
    { label: 'Dec', gross: 2780, net: 2090 },
    { label: 'Jan', gross: 2910, net: 2180 },
    { label: 'Feb', gross: 2840, net: 2120 },
    { label: 'Mar', gross: 3050, net: 2290 },
    { label: 'Apr', gross: 2990, net: 2230 },
    { label: 'May', gross: 3180, net: 2410 },
  ],
  claimsAcceptedVsRejected: [
    { label: 'Dec', accepted: 4120, rejected: 470 },
    { label: 'Jan', accepted: 4310, rejected: 510 },
    { label: 'Feb', accepted: 4180, rejected: 540 },
    { label: 'Mar', accepted: 4460, rejected: 560 },
    { label: 'Apr', accepted: 4390, rejected: 556 },
    { label: 'May', accepted: 4222, rejected: 598 },
  ],
  payerMix: PAYER_MIX,
  rejectionReasons: REJECTION_REASONS_SERIES,
  departmentRevenue: DEPARTMENT_REVENUE,
  doctorRevenue: DOCTOR_REVENUE,
  payers: PAYERS_SUMMARY,
  claims: CLAIMS,
}

export const REVENUE_DEPARTMENTS = DEPARTMENTS
export const REVENUE_PAYERS = PAYERS
