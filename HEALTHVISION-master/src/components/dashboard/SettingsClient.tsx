'use client'

import { Check, Minus } from 'lucide-react'
import {
  ChartCard,
  Column,
  DataTable,
  PageHeader,
  StatusPill,
} from '@/components/dashboard'
import { useAppState } from '@/components/app-shell/AppState'
import { DEMO_USERS } from '@/data/demo/organizations'
import { MODULE_META } from '@/data/demo/modules'
import type { AccessRole, StatusTone, UserAccount } from '@/types/healthvision'

const ROLE_LABEL: Record<AccessRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  analyst: 'Analyst',
  viewer: 'Viewer',
}

const ROLE_PERMS: { role: AccessRole; perms: string }[] = [
  { role: 'owner', perms: 'Full access · billing · user management · all modules' },
  { role: 'admin', perms: 'Manage sources & users · all enabled modules' },
  { role: 'analyst', perms: 'View & export data · assigned modules' },
  { role: 'viewer', perms: 'Read-only dashboards · assigned modules' },
]

const USER_STATUS_TONE: Record<UserAccount['status'], StatusTone> = {
  active: 'green',
  invited: 'amber',
  disabled: 'neutral',
}

function SettingsSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white shadow-sm">
      <header className="border-b border-gray-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-navy">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs text-text-primary/50">{description}</p>
        )}
      </header>
      <div className="p-4">{children}</div>
    </section>
  )
}

export function SettingsClient() {
  const { org } = useAppState()

  const userColumns: Column<UserAccount>[] = [
    { key: 'name', header: 'Name', className: 'font-medium' },
    { key: 'email', header: 'Email' },
    {
      key: 'role',
      header: 'Role',
      render: (r) => ROLE_LABEL[r.role],
      sortValue: (r) => r.role,
    },
    {
      key: 'moduleAccess',
      header: 'Modules',
      align: 'right',
      render: (r) => `${r.moduleAccess.length} of ${MODULE_META.length}`,
      sortValue: (r) => r.moduleAccess.length,
    },
    { key: 'lastActive', header: 'Last active' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusPill tone={USER_STATUS_TONE[r.status]}>
          {r.status === 'active'
            ? 'Active'
            : r.status === 'invited'
              ? 'Invited'
              : 'Disabled'}
        </StatusPill>
      ),
      sortValue: (r) => r.status,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your organisation profile, team access, module subscriptions and billing. This is a demo workspace — changes are illustrative."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SettingsSection
          title="Organisation profile"
          description="How this workspace is identified"
        >
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-text-primary/55">Name</dt>
              <dd className="font-medium text-text-primary">{org.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-primary/55">Type</dt>
              <dd className="font-medium text-text-primary">{org.type}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-primary/55">Region</dt>
              <dd className="font-medium text-text-primary">{org.region}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-text-primary/55">Workspace</dt>
              <dd>
                <StatusPill tone="amber">Demo workspace</StatusPill>
              </dd>
            </div>
          </dl>
        </SettingsSection>

        <SettingsSection
          title="Billing plan"
          description="Modules are licensed individually"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-md bg-surface px-3 py-2.5">
              <div>
                <p className="text-sm font-medium text-navy">
                  Pilot plan · {org.enabledModules.length} module
                  {org.enabledModules.length === 1 ? '' : 's'}
                </p>
                <p className="text-xs text-text-primary/55">
                  Revenue Cycle live · others available to add
                </p>
              </div>
              <StatusPill tone="green">Active</StatusPill>
            </div>
            <p className="text-xs text-text-primary/50">
              Each intelligence module is purchasable separately, so teams can
              start with one pilot and expand. Billing is illustrative in this
              demo workspace.
            </p>
          </div>
        </SettingsSection>
      </div>

      <div className="mt-4">
        <ChartCard
          title="Team & users"
          subtitle="People with access to this workspace"
          bodyClassName="p-0"
          action={
            <button className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:bg-surface">
              Invite user
            </button>
          }
        >
          <DataTable
            columns={userColumns}
            rows={DEMO_USERS}
            rowKey={(r) => r.id}
            initialSortKey="role"
            initialSortDir="asc"
          />
        </ChartCard>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SettingsSection
          title="Roles & permissions"
          description="What each role can do"
        >
          <ul className="space-y-2.5">
            {ROLE_PERMS.map((r) => (
              <li
                key={r.role}
                className="flex items-start gap-3 border-b border-gray-100 pb-2.5 last:border-0 last:pb-0"
              >
                <StatusPill tone="blue" className="shrink-0">
                  {ROLE_LABEL[r.role]}
                </StatusPill>
                <span className="text-xs text-text-primary/60">{r.perms}</span>
              </li>
            ))}
          </ul>
        </SettingsSection>

        <SettingsSection
          title="Module access"
          description="Which modules this organisation has enabled"
        >
          <ul className="space-y-2">
            {MODULE_META.map((m) => {
              const enabled = org.enabledModules.includes(m.id)
              return (
                <li
                  key={m.id}
                  className="flex items-center justify-between border-b border-gray-100 py-2 last:border-0"
                >
                  <span className="text-sm text-text-primary">{m.name}</span>
                  {enabled ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-green-700">
                      <Check size={14} /> Enabled
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-text-primary/40">
                      <Minus size={14} /> Not in plan
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </SettingsSection>
      </div>

      <div className="mt-4">
        <SettingsSection
          title="Audit log"
          description="Recent workspace activity (demo)"
        >
          <ul className="space-y-2 text-xs text-text-primary/60">
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span>Automated sync completed · HIS Claims Export</span>
              <span className="text-text-primary/40">Today, 06:00</span>
            </li>
            <li className="flex justify-between border-b border-gray-100 pb-2">
              <span>RCM Analyst exported claims ledger</span>
              <span className="text-text-primary/40">Yesterday</span>
            </li>
            <li className="flex justify-between">
              <span>Owner updated payer mapping rules</span>
              <span className="text-text-primary/40">2 days ago</span>
            </li>
          </ul>
        </SettingsSection>
      </div>
    </div>
  )
}
