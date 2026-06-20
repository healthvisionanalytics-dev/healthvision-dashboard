'use client'

import { useState } from 'react'
import {
  Activity,
  CheckCircle2,
  FileUp,
  Network,
  Plug,
  Server,
  XCircle,
} from 'lucide-react'
import {
  ChartCard,
  Column,
  DataTable,
  PageHeader,
  StatusPill,
} from '@/components/dashboard'
import {
  SYNC_STATUS_LABEL,
  SYNC_STATUS_TONE,
} from '@/components/dashboard/status'
import {
  DEMO_DATA_SOURCES,
  DEMO_SYNC_RUNS,
  DEMO_QUALITY_CHECKS,
} from '@/data/demo/dataSources'
import { MODULE_BY_ID } from '@/data/demo/modules'
import type {
  ConnectorType,
  DataQualityCheck,
  DataSource,
  StatusTone,
  SyncRun,
} from '@/types/healthvision'

const CONNECTORS: {
  type: ConnectorType
  title: string
  description: string
  icon: typeof FileUp
}[] = [
  {
    type: 'csv-upload',
    title: 'CSV / Excel upload',
    description: 'Drag in exports from your HIS or billing system on any cadence.',
    icon: FileUp,
  },
  {
    type: 'scheduled-export',
    title: 'Scheduled export',
    description: 'Automated nightly export pushed from your information system.',
    icon: Activity,
  },
  {
    type: 'sftp',
    title: 'SFTP drop',
    description: 'Payers and partners drop remittance files to a secure folder.',
    icon: Server,
  },
  {
    type: 'api',
    title: 'API connector',
    description: 'Direct integration with systems that expose a data API.',
    icon: Network,
  },
  {
    type: 'on-prem',
    title: 'On-prem agent',
    description: 'Lightweight agent syncs from on-site databases behind the firewall.',
    icon: Plug,
  },
]

const QUALITY_TONE: Record<DataQualityCheck['status'], StatusTone> = {
  pass: 'green',
  warn: 'amber',
  fail: 'red',
}

export function DataSourcesClient() {
  const [connectOpen, setConnectOpen] = useState(false)

  const sourceColumns: Column<DataSource>[] = [
    { key: 'name', header: 'Source', className: 'font-medium' },
    {
      key: 'module',
      header: 'Module',
      render: (r) => MODULE_BY_ID[r.module].shortName,
      sortValue: (r) => MODULE_BY_ID[r.module].shortName,
    },
    { key: 'cadence', header: 'Cadence' },
    { key: 'lastSync', header: 'Last sync' },
    {
      key: 'rowsLastRun',
      header: 'Rows',
      align: 'right',
      render: (r) => r.rowsLastRun.toLocaleString(),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusPill tone={SYNC_STATUS_TONE[r.status]}>
          {SYNC_STATUS_LABEL[r.status]}
        </StatusPill>
      ),
      sortValue: (r) => r.status,
    },
  ]

  const runColumns: Column<SyncRun>[] = [
    { key: 'sourceName', header: 'Source', className: 'font-medium' },
    { key: 'startedAt', header: 'Started' },
    {
      key: 'durationSeconds',
      header: 'Duration',
      align: 'right',
      render: (r) => `${r.durationSeconds}s`,
    },
    {
      key: 'rowsProcessed',
      header: 'Processed',
      align: 'right',
      render: (r) => r.rowsProcessed.toLocaleString(),
    },
    {
      key: 'failedRows',
      header: 'Failed',
      align: 'right',
      render: (r) => (
        <span className={r.failedRows > 0 ? 'text-amber-700' : undefined}>
          {r.failedRows}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusPill tone={SYNC_STATUS_TONE[r.status]}>
          {SYNC_STATUS_LABEL[r.status]}
        </StatusPill>
      ),
      sortValue: (r) => r.status,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Data sources"
        lastSync="Today, 06:00"
        description="Connect your systems once and HealthVision keeps every module current through automated sync — with data-quality checks on each run. No manual report rebuilding."
        actions={
          <button
            onClick={() => setConnectOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-md bg-navy px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-navy-dark"
          >
            <Plug size={14} />
            Connect a source
          </button>
        }
      />

      {connectOpen && (
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONNECTORS.map((c) => {
            const Icon = c.icon
            return (
              <div
                key={c.type}
                className="flex flex-col rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy/5 text-navy">
                  <Icon size={17} />
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-navy">
                  {c.title}
                </h3>
                <p className="mt-1 flex-1 text-xs text-text-primary/55">
                  {c.description}
                </p>
                <button className="mt-3 rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-surface">
                  Configure
                </button>
              </div>
            )
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        <ChartCard
          title="Connected sources"
          subtitle="Active connectors across all modules"
          bodyClassName="p-0"
        >
          <DataTable
            columns={sourceColumns}
            rows={DEMO_DATA_SOURCES}
            rowKey={(r) => r.id}
            initialSortKey="status"
            initialSortDir="asc"
          />
        </ChartCard>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ChartCard
            title="Recent sync runs"
            subtitle="Latest automated ingestion"
            bodyClassName="p-0"
          >
            <DataTable
              columns={runColumns}
              rows={DEMO_SYNC_RUNS}
              rowKey={(r) => r.id}
              initialSortKey="startedAt"
            />
          </ChartCard>

          <ChartCard
            title="Data quality checks"
            subtitle="Validation on the most recent runs"
            bodyClassName="p-0"
          >
            <ul className="divide-y divide-gray-100">
              {DEMO_QUALITY_CHECKS.map((q) => (
                <li key={q.id} className="flex gap-3 px-4 py-3">
                  <span className="mt-0.5 shrink-0">
                    {q.status === 'pass' ? (
                      <CheckCircle2 size={16} className="text-green-600" />
                    ) : q.status === 'warn' ? (
                      <Activity size={16} className="text-amber-500" />
                    ) : (
                      <XCircle size={16} className="text-red-600" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-text-primary">
                        {q.label}
                      </p>
                      <StatusPill tone={QUALITY_TONE[q.status]}>
                        {q.status === 'pass'
                          ? 'Pass'
                          : q.status === 'warn'
                            ? 'Warning'
                            : 'Fail'}
                      </StatusPill>
                    </div>
                    <p className="mt-0.5 text-xs text-text-primary/55">
                      {q.source} · {q.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </ChartCard>
        </div>
      </div>
    </div>
  )
}
