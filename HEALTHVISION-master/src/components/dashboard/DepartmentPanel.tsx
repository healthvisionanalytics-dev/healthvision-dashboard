'use client'

import { Bed, Building2, Hash, MapPin, Tag, ToggleLeft, ToggleRight, User } from 'lucide-react'
import { DrilldownDrawer, DetailRow, StatusPill } from '@/components/dashboard'
import { AttachmentBox } from './AttachmentBox'
import { getDeptByName, type Department } from '@/data/demo/departments'

function DeptField({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3 border-b border-gray-100 py-2.5 last:border-0">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-surface text-navy">
        <Icon size={13} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-text-primary/45">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-text-primary">{value}</p>
      </div>
    </div>
  )
}

const TYPE_TONE: Record<Department['dept_type'], 'blue' | 'green' | 'neutral' | 'amber'> = {
  Clinical: 'blue',
  Diagnostic: 'green',
  Administrative: 'neutral',
  Support: 'amber',
}

interface DepartmentPanelProps {
  /** Pass the department name string — the panel looks it up from the dimension. */
  deptName: string | null
  onClose: () => void
}

/**
 * Slide-over panel showing the full dim_department record for a clicked
 * department. Works from any dashboard — pass the dept_name string.
 */
export function DepartmentPanel({ deptName, onClose }: DepartmentPanelProps) {
  const dept = deptName ? getDeptByName(deptName) : null

  return (
    <DrilldownDrawer
      open={deptName !== null}
      onClose={onClose}
      title={dept?.dept_name ?? deptName ?? ''}
      subtitle={dept ? `Department · ${dept.dept_id}` : 'Department details'}
    >
      {dept ? (
        <div>
          {/* Status badge */}
          <div className="mb-4 flex items-center gap-2">
            <StatusPill tone={TYPE_TONE[dept.dept_type]}>
              {dept.dept_type}
            </StatusPill>
            <StatusPill tone={dept.active_flag ? 'green' : 'neutral'}>
              {dept.active_flag ? (
                <span className="flex items-center gap-1">
                  <ToggleRight size={12} /> Active
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <ToggleLeft size={12} /> Retired
                </span>
              )}
            </StatusPill>
          </div>

          {!dept.active_flag && (
            <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
              This department is retired. It is kept in the dimension for
              historical reporting — its records still appear in past-period
              analysis.
            </div>
          )}

          <div className="space-y-0">
            <DeptField
              icon={Hash}
              label="Department ID"
              value={dept.dept_id}
            />
            <DeptField
              icon={Building2}
              label="Type"
              value={dept.dept_type}
            />
            <DeptField
              icon={MapPin}
              label="Location"
              value={dept.location}
            />
            <DeptField
              icon={Bed}
              label="Bed capacity"
              value={
                dept.bed_capacity === 0
                  ? 'Non-bedded unit'
                  : `${dept.bed_capacity} beds`
              }
            />
            <DeptField
              icon={Tag}
              label="Cost centre"
              value={dept.cost_center}
            />
            {dept.head_of_dept && (
              <DeptField
                icon={User}
                label="Head of department"
                value={dept.head_of_dept}
              />
            )}
          </div>

          {dept.notes && (
            <div className="mt-4 rounded-md bg-surface px-3 py-2.5 text-xs leading-relaxed text-text-primary/60">
              {dept.notes}
            </div>
          )}

          <p className="mt-4 text-[11px] text-text-primary/35">
            Source: dim_department · Demo workspace · synthetic data
          </p>

          <AttachmentBox recordKey={`dept-${dept.dept_id}`} />
        </div>
      ) : (
        <div className="py-8 text-center text-sm text-text-primary/45">
          Department &ldquo;{deptName}&rdquo; not found in the department
          dimension. It may need to be added to the department master.
        </div>
      )}
    </DrilldownDrawer>
  )
}
