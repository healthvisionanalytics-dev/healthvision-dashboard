'use client'

import { useMemo, useState } from 'react'
import * as XLSX from 'xlsx'
import { Download } from 'lucide-react'
import {
  AlertFeed,
  ChartCard,
  Column,
  DataTable,
  DetailRow,
  DrilldownDrawer,
  FilterBar,
  KpiGrid,
  PageHeader,
  StatusPill,
} from '@/components/dashboard'
import {
  BarChart,
  DonutChart,
  HorizontalBars,
  LineChart,
} from '@/components/charts'
import {
  REVENUE_CYCLE_DATA,
  REVENUE_DEPARTMENTS,
  REVENUE_PAYERS,
} from '@/data/demo/revenueCycle'
import { buildRevenueCycleData } from '@/lib/ingestion/aggregate'
import { DEMO_ALERTS } from '@/data/demo/alerts'
import { useAppState } from '@/components/app-shell/AppState'
import type {
  ClaimStatus,
  RevenueClaim,
  StatusTone,
} from '@/types/healthvision'

const CLAIM_STATUS_TONE: Record<ClaimStatus, StatusTone> = {
  paid: 'green',
  'partially-paid': 'blue',
  submitted: 'neutral',
  rejected: 'red',
  resubmitted: 'amber',
}

const CLAIM_STATUS_LABEL: Record<ClaimStatus, string> = {
  paid: 'Paid',
  'partially-paid': 'Partially paid',
  submitted: 'Submitted',
  rejected: 'Rejected',
  resubmitted: 'Resubmitted',
}

const aed = (n: number) => `AED ${n.toLocaleString()}`
const aedK = (n: number) =>
  n >= 1000 ? `AED ${(n / 1000).toFixed(0)}K` : `AED ${n}`

import { DepartmentPanel } from './DepartmentPanel'
import { AttachmentBox } from './AttachmentBox'
import { InventoryInline } from './InventoryInline'

export function RevenueCycleClient() {
  const baseData = REVENUE_CYCLE_DATA
  const { filters } = useAppState()
  const [selected, setSelected] = useState<RevenueClaim | null>(null)
  const [selectedDept, setSelectedDept] = useState<string | null>(null)
  const [appliedData, setAppliedData] = useState<{
    invoiceNumber?: string
    invoiceDate?: string
    grossAmount?: number
    paidAmount?: number
    payer?: string
  } | null>(null)

  const rcAlerts = DEMO_ALERTS.filter((a) => a.module === 'revenue-cycle')

  // Filter the claim ledger by the active department / payer (insurance) filters.
  const filteredClaims = useMemo(() => {
    return baseData.claims.filter((c) => {
      if (
        filters.department !== 'All departments' &&
        c.department !== filters.department
      )
        return false
      if (filters.payer !== 'All payers' && c.payer !== filters.payer)
        return false
      return true
    })
  }, [baseData.claims, filters.department, filters.payer])

  // When a filter is active, recompute the WHOLE dashboard (KPIs + every chart
  // + payer table) from the filtered claims so the entire view reflects the
  // chosen insurance/department — not just the ledger. With no filter we keep
  // the curated base dataset (its headline KPIs are illustrative).
  const isFiltered =
    filters.department !== 'All departments' || filters.payer !== 'All payers'

  // "Inventory" is a special department-filter value that shows the department
  // dimension inline instead of the normal claims dashboard.
  const isInventory = filters.department === 'Inventory'

  const data = useMemo(
    () => (isFiltered ? buildRevenueCycleData(filteredClaims) : baseData),
    [isFiltered, filteredClaims, baseData]
  )

  function exportToExcel() {
    // Build a typed array of row objects so amounts stay numeric in Excel.
    const rows = filteredClaims.map((c) => ({
      'Claim ID': c.id,
      'Invoice Date': c.invoiceDate,
      Payer: c.payer,
      Department: c.department,
      Doctor: c.doctor,
      'Gross Amount (AED)': c.grossAmount,
      'Paid Amount (AED)': c.paidAmount,
      'Outstanding (AED)': c.grossAmount - c.paidAmount,
      Status: c.status,
      'Rejection Reason': c.rejectionReason ?? '',
      'Aging (days)': c.agingDays,
    }))

    const worksheet = XLSX.utils.json_to_sheet(rows)

    // Set sensible column widths so nothing is cramped.
    worksheet['!cols'] = [
      { wch: 12 }, // Claim ID
      { wch: 13 }, // Invoice Date
      { wch: 14 }, // Payer
      { wch: 16 }, // Department
      { wch: 14 }, // Doctor
      { wch: 17 }, // Gross
      { wch: 16 }, // Paid
      { wch: 16 }, // Outstanding
      { wch: 14 }, // Status
      { wch: 22 }, // Rejection Reason
      { wch: 11 }, // Aging
    ]

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Claims')

    const dateStr = new Date().toISOString().slice(0, 10)
    const filterLabel =
      filters.department !== 'All departments'
        ? `-${filters.department}`
        : filters.payer !== 'All payers'
          ? `-${filters.payer}`
          : ''
    XLSX.writeFile(workbook, `healthvision-claims${filterLabel}-${dateStr}.xlsx`)
  }

  const claimColumns: Column<RevenueClaim>[] = [
    { key: 'id', header: 'Claim ID', className: 'font-medium' },
    { key: 'invoiceDate', header: 'Date' },
    { key: 'payer', header: 'Payer' },
    {
      key: 'department',
      header: 'Department',
      render: (r) => (
        <button
          onClick={(e) => { e.stopPropagation(); setSelectedDept(r.department) }}
          className="text-navy underline-offset-2 hover:underline font-medium"
        >
          {r.department}
        </button>
      ),
    },
    {
      key: 'grossAmount',
      header: 'Gross',
      align: 'right',
      render: (r) => aed(r.grossAmount),
    },
    {
      key: 'paidAmount',
      header: 'Paid',
      align: 'right',
      render: (r) => aed(r.paidAmount),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusPill tone={CLAIM_STATUS_TONE[r.status]}>
          {CLAIM_STATUS_LABEL[r.status]}
        </StatusPill>
      ),
      sortValue: (r) => r.status,
    },
    {
      key: 'agingDays',
      header: 'Aging',
      align: 'right',
      render: (r) => `${r.agingDays}d`,
    },
  ]

  const payerColumns: Column<(typeof data.payers)[number]>[] = [
    { key: 'name', header: 'Payer', className: 'font-medium' },
    {
      key: 'mixShare',
      header: 'Revenue mix',
      align: 'right',
      render: (r) => `${r.mixShare}%`,
    },
    {
      key: 'rejectionRate',
      header: 'Rejection rate',
      align: 'right',
      render: (r) => (
        <span className={r.rejectionRate > 15 ? 'text-red-600' : undefined}>
          {r.rejectionRate}%
        </span>
      ),
    },
    {
      key: 'collectionRate',
      header: 'Collection rate',
      align: 'right',
      render: (r) => `${r.collectionRate}%`,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Revenue Cycle Intelligence"
        status="pilot-ready"
        statusLabel="Pilot-ready"
        lastSync="Today, 06:00"
        description="Claims, collections, payer performance and revenue leakage across departments and doctors. This module is the pilot-ready flagship — figures reconcile from the underlying claim ledger."
        actions={
          <button
            onClick={exportToExcel}
            className="flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-navy shadow-sm transition-colors hover:bg-surface">
            <Download size={14} />
            Export
          </button>
        }
      />

      <div className="mb-4">
        <FilterBar
          departments={REVENUE_DEPARTMENTS}
          payers={REVENUE_PAYERS}
        />
      </div>

      {isInventory ? (
        <InventoryInline />
      ) : (
        <>
      {isFiltered && (
        <div className="mb-4 flex flex-wrap items-center gap-2 rounded-lg border border-navy/15 bg-navy/[0.03] px-3 py-2 text-xs">
          <span className="font-medium text-navy">Showing:</span>
          {filters.payer !== 'All payers' && (
            <span className="rounded-full bg-navy px-2.5 py-0.5 font-medium text-white">
              Insurance · {filters.payer}
            </span>
          )}
          {filters.department !== 'All departments' && (
            <span className="rounded-full bg-navy px-2.5 py-0.5 font-medium text-white">
              Department · {filters.department}
            </span>
          )}
          <span className="text-text-primary/55">
            — every KPI and chart below reflects this selection ({filteredClaims.length} claims).
          </span>
        </div>
      )}

      <KpiGrid kpis={data.kpis} columns={3} />

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Revenue trend"
          subtitle="Gross vs net collected (AED thousands)"
        >
          <LineChart
            data={data.revenueTrend}
            series={[
              { key: 'gross', label: 'Gross' },
              { key: 'net', label: 'Net collected' },
            ]}
            valuePrefix="AED "
            valueSuffix="K"
          />
        </ChartCard>

        <ChartCard
          title="Claims accepted vs rejected"
          subtitle="Monthly claim outcomes"
        >
          <BarChart
            data={data.claimsAcceptedVsRejected}
            series={[
              { key: 'accepted', label: 'Accepted' },
              { key: 'rejected', label: 'Rejected' },
            ]}
            mode="grouped"
          />
        </ChartCard>

        <ChartCard
          title="Payer mix"
          subtitle="Share of gross revenue by payer"
        >
          <DonutChart
            data={data.payerMix}
            valueSuffix="%"
            centerLabel="Payers"
            centerValue={String(data.payerMix.length)}
          />
        </ChartCard>

        <ChartCard
          title="Top rejection reasons"
          subtitle="Rejected claim count by reason"
        >
          <HorizontalBars
            data={data.rejectionReasons}
            highlightTop
            formatValue={(v) => v.toLocaleString()}
          />
        </ChartCard>

        <ChartCard
          title="Revenue by department"
          subtitle="Gross billed (AED)"
        >
          <HorizontalBars
            data={data.departmentRevenue}
            formatValue={aedK}
            onLabelClick={(dept) => setSelectedDept(dept)}
          />
        </ChartCard>

        <ChartCard
          title="Revenue by doctor"
          subtitle="Top contributors (AED)"
        >
          <HorizontalBars
            data={data.doctorRevenue}
            highlightTop
            formatValue={aedK}
          />
        </ChartCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard
            title="Payer performance"
            subtitle="Mix, rejection and collection by payer"
            bodyClassName="p-0"
          >
            <DataTable
              columns={payerColumns}
              rows={data.payers}
              rowKey={(r) => r.id}
              initialSortKey="mixShare"
            />
          </ChartCard>
        </div>
        <ChartCard
          title="Revenue alerts"
          subtitle="Leakage & payer signals"
          bodyClassName="p-0"
        >
          <AlertFeed alerts={rcAlerts} showModule={false} />
        </ChartCard>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Claims ledger"
          subtitle={`${filteredClaims.length} claims · click a row to drill in`}
          bodyClassName="p-0"
        >
          <DataTable
            columns={claimColumns}
            rows={filteredClaims}
            rowKey={(r) => r.id}
            initialSortKey="invoiceDate"
            onRowClick={(r) => setSelected(r)}
            maxRows={15}
          />
        </ChartCard>
      </div>
        </>
      )}

      <DrilldownDrawer
        open={selected !== null}
        onClose={() => { setSelected(null); setAppliedData(null) }}
        title={selected?.id ?? ''}
        subtitle={selected ? `${selected.payer} · ${selected.department}` : ''}
      >
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <StatusPill tone={CLAIM_STATUS_TONE[selected.status]}>
                {CLAIM_STATUS_LABEL[selected.status]}
              </StatusPill>
              <span className="text-xs text-text-primary/45">
                {appliedData?.invoiceDate ?? selected.invoiceDate}
              </span>
            </div>
            <div>
              <DetailRow label="Payer">
                {appliedData?.payer ?? selected.payer}
                {appliedData?.payer && appliedData.payer !== selected.payer && (
                  <span className="ml-2 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-muted">from PDF</span>
                )}
              </DetailRow>
              <DetailRow label="Department">{selected.department}</DetailRow>
              <DetailRow label="Attending">{selected.doctor}</DetailRow>
              <DetailRow label="Gross amount">
                {aed(appliedData?.grossAmount ?? selected.grossAmount)}
                {appliedData?.grossAmount != null && (
                  <span className="ml-2 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-muted">from PDF</span>
                )}
              </DetailRow>
              <DetailRow label="Paid amount">
                {aed(appliedData?.paidAmount ?? selected.paidAmount)}
                {appliedData?.paidAmount != null && (
                  <span className="ml-2 rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold-muted">from PDF</span>
                )}
              </DetailRow>
              <DetailRow label="Outstanding">
                {aed((appliedData?.grossAmount ?? selected.grossAmount) - (appliedData?.paidAmount ?? selected.paidAmount))}
              </DetailRow>
              <DetailRow label="Aging">{selected.agingDays} days</DetailRow>
              {selected.rejectionReason && (
                <DetailRow label="Rejection reason">
                  {selected.rejectionReason}
                </DetailRow>
              )}
            </div>
            <p className="rounded-md bg-surface px-3 py-2 text-xs text-text-primary/55">
              Demo workspace · this claim is synthetic and generated for
              illustration. In a live workspace this panel would surface the
              full remittance history and resubmission workflow.
            </p>
            <AttachmentBox
              recordKey={`claim-${selected.id}`}
              onApplyExtracted={(data) => setAppliedData(data)}
            />
          </div>
        )}
      </DrilldownDrawer>

      <DepartmentPanel
        deptName={selectedDept}
        onClose={() => setSelectedDept(null)}
      />
    </div>
  )
}
