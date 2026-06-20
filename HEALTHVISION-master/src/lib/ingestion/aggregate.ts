import type {
  DashboardKpi,
  Payer,
  RevenueCycleData,
  RevenueClaim,
  SeriesPoint,
  MultiSeriesPoint,
} from '@/types/healthvision'

function sumBy<T>(
  rows: T[],
  key: (r: T) => string,
  value: (r: T) => number
): Map<string, number> {
  const map = new Map<string, number>()
  for (const r of rows) map.set(key(r), (map.get(key(r)) ?? 0) + value(r))
  return map
}

const isRejected = (c: RevenueClaim) =>
  c.status === 'rejected' || c.status === 'resubmitted'

function monthKey(dateStr: string): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return 'Unknown'
  return d.toLocaleString('en-US', { month: 'short', year: '2-digit' })
}

const aedCompact = (n: number): string => {
  if (Math.abs(n) >= 1_000_000) return `AED ${(n / 1_000_000).toFixed(2)}M`
  if (Math.abs(n) >= 1_000) return `AED ${(n / 1_000).toFixed(0)}K`
  return `AED ${Math.round(n).toLocaleString()}`
}

/**
 * Build the complete Revenue Cycle dashboard dataset from a list of claims.
 * Every KPI, chart and table is computed here, so the same dashboard renders
 * identically whether the claims came from the demo seed or a real upload.
 */
export function buildRevenueCycleData(claims: RevenueClaim[]): RevenueCycleData {
  const totalGross = claims.reduce((a, c) => a + c.grossAmount, 0)
  const totalPaid = claims.reduce((a, c) => a + c.paidAmount, 0)

  // Estimate operating cost from collected revenue using a realistic ratio so
  // the same six financial KPIs can be shown for a filtered slice. (Claim rows
  // don't carry cost data, so this is an illustrative demo assumption.)
  const COST_RATIO = 0.613
  const caseCount = claims.length || 1
  const estimatedCost = totalPaid * COST_RATIO
  const ebit = totalPaid - estimatedCost
  const grossProfitMargin = totalPaid > 0 ? (ebit / totalPaid) * 100 : 0
  const costPerCase = estimatedCost / caseCount
  const revenuePerCase = totalPaid / caseCount
  const expenseToRevenue = totalPaid > 0 ? (estimatedCost / totalPaid) * 100 : 0

  const kpis: DashboardKpi[] = [
    { id: 'gross-profit-margin', label: 'Gross profit margin', value: `${grossProfitMargin.toFixed(1)}%`, context: 'filtered selection', sentiment: 'positive', icon: 'Percent' },
    { id: 'total-revenue-converted', label: 'Total revenue converted', value: aedCompact(totalPaid), context: 'collected in selection', sentiment: 'positive', icon: 'Wallet' },
    { id: 'cost-per-case', label: 'Cost per case', value: `AED ${Math.round(costPerCase).toLocaleString()}`, context: `${claims.length} cases`, sentiment: 'neutral', icon: 'Receipt' },
    { id: 'revenue-per-case', label: 'Revenue per case', value: `AED ${Math.round(revenuePerCase).toLocaleString()}`, context: `${claims.length} cases`, sentiment: 'positive', icon: 'TrendingUp' },
    { id: 'ebit', label: 'EBIT', value: aedCompact(ebit), context: 'earnings before interest & taxes', sentiment: 'positive', icon: 'Banknote' },
    { id: 'expense-to-revenue', label: 'Expenses-to-revenue ratio', value: `${expenseToRevenue.toFixed(1)}%`, context: 'lower is better', sentiment: 'positive', icon: 'Scale' },
  ]

  // Revenue trend by month (gross vs net, in AED thousands).
  const monthOrder: string[] = []
  const grossByMonth = new Map<string, number>()
  const paidByMonth = new Map<string, number>()
  for (const c of claims) {
    const m = monthKey(c.invoiceDate)
    if (!monthOrder.includes(m)) monthOrder.push(m)
    grossByMonth.set(m, (grossByMonth.get(m) ?? 0) + c.grossAmount)
    paidByMonth.set(m, (paidByMonth.get(m) ?? 0) + c.paidAmount)
  }
  const sortedMonths = monthOrder
    .filter((m) => m !== 'Unknown')
    .sort((a, b) => new Date('01 ' + a).getTime() - new Date('01 ' + b).getTime())
  const revenueTrend: MultiSeriesPoint[] = sortedMonths.map((m) => ({
    label: m,
    gross: Math.round((grossByMonth.get(m) ?? 0) / 1000),
    net: Math.round((paidByMonth.get(m) ?? 0) / 1000),
  }))

  // Claims accepted vs rejected by month.
  const claimsAcceptedVsRejected: MultiSeriesPoint[] = sortedMonths.map((m) => {
    const inMonth = claims.filter((c) => monthKey(c.invoiceDate) === m)
    return {
      label: m,
      accepted: inMonth.filter((c) => !isRejected(c)).length,
      rejected: inMonth.filter(isRejected).length,
    }
  })

  // Payer mix (% of gross).
  const payerMixMap = sumBy(claims, (c) => c.payer, (c) => c.grossAmount)
  const payerMix: SeriesPoint[] = [...payerMixMap.entries()]
    .map(([label, v]) => ({ label, value: totalGross > 0 ? Math.round((v / totalGross) * 1000) / 10 : 0 }))
    .sort((a, b) => b.value - a.value)

  // Rejection reasons.
  const rejReasonMap = sumBy(
    claims.filter((c) => c.rejectionReason),
    (c) => c.rejectionReason as string,
    () => 1
  )
  const rejectionReasons: SeriesPoint[] = [...rejReasonMap.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)

  // Department revenue (by paid).
  const deptMap = sumBy(claims, (c) => c.department, (c) => c.paidAmount)
  const departmentRevenue: SeriesPoint[] = [...deptMap.entries()]
    .map(([label, value]) => ({ label, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value)

  // Doctor revenue (top 6 by paid).
  const docMap = sumBy(
    claims.filter((c) => c.doctor),
    (c) => c.doctor,
    (c) => c.paidAmount
  )
  const doctorRevenue: SeriesPoint[] = [...docMap.entries()]
    .map(([label, value]) => ({ label, value: Math.round(value) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)

  // Payer performance table.
  const payerNames = [...new Set(claims.map((c) => c.payer))]
  const payers: Payer[] = payerNames
    .map((name, idx) => {
      const pc = claims.filter((c) => c.payer === name)
      const rejected = pc.filter(isRejected).length
      const gross = pc.reduce((a, c) => a + c.grossAmount, 0)
      const paid = pc.reduce((a, c) => a + c.paidAmount, 0)
      return {
        id: `payer-${idx}`,
        name,
        mixShare: totalGross > 0 ? Math.round((gross / totalGross) * 1000) / 10 : 0,
        rejectionRate: pc.length > 0 ? Math.round((rejected / pc.length) * 1000) / 10 : 0,
        collectionRate: gross > 0 ? Math.round((paid / gross) * 1000) / 10 : 0,
      }
    })
    .sort((a, b) => b.mixShare - a.mixShare)

  return {
    kpis,
    revenueTrend,
    claimsAcceptedVsRejected,
    payerMix,
    rejectionReasons,
    departmentRevenue,
    doctorRevenue,
    payers,
    claims,
  }
}
