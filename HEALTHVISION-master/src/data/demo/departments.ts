/**
 * dim_department — the shared department dimension for all HealthVision modules.
 * Every module's department filter resolves through this table via dept_name.
 * Inactive departments (active_flag: false) are retained for historical joins —
 * never deleted, only retired.
 */

export interface Department {
  dept_id: string
  dept_name: string
  dept_type: 'Clinical' | 'Diagnostic' | 'Administrative' | 'Support'
  location: string
  bed_capacity: number
  cost_center: string
  active_flag: boolean
  head_of_dept?: string
  notes?: string
}

export const DEPARTMENTS: Department[] = [
  {
    dept_id: 'D01',
    dept_name: 'Cardiology',
    dept_type: 'Clinical',
    location: 'Floor 2',
    bed_capacity: 12,
    cost_center: 'CC-4402',
    active_flag: true,
    head_of_dept: 'Dr. K. Omar',
    notes: 'Includes cardiac cath lab and echo unit.',
  },
  {
    dept_id: 'D02',
    dept_name: 'Radiology',
    dept_type: 'Diagnostic',
    location: 'Floor 1',
    bed_capacity: 0,
    cost_center: 'CC-3301',
    active_flag: true,
    head_of_dept: 'Dr. R. Khalil',
    notes: 'MRI, CT, X-Ray and ultrasound.',
  },
  {
    dept_id: 'D03',
    dept_name: 'Orthopedics',
    dept_type: 'Clinical',
    location: 'Floor 3',
    bed_capacity: 10,
    cost_center: 'CC-4410',
    active_flag: true,
    head_of_dept: 'Dr. M. Said',
    notes: 'Joint replacement and sports injury unit.',
  },
  {
    dept_id: 'D04',
    dept_name: 'Dermatology',
    dept_type: 'Clinical',
    location: 'Floor 2',
    bed_capacity: 0,
    cost_center: 'CC-4405',
    active_flag: true,
    head_of_dept: 'Dr. S. Aziz',
    notes: 'Outpatient only. Laser and aesthetic procedures.',
  },
  {
    dept_id: 'D05',
    dept_name: 'Pediatrics',
    dept_type: 'Clinical',
    location: 'Floor 4',
    bed_capacity: 16,
    cost_center: 'CC-4415',
    active_flag: true,
    head_of_dept: 'Dr. A. Hassan',
    notes: 'General pediatrics and neonatal care.',
  },
  {
    dept_id: 'D06',
    dept_name: 'Dental',
    dept_type: 'Clinical',
    location: 'Floor 1',
    bed_capacity: 0,
    cost_center: 'CC-4420',
    active_flag: true,
    head_of_dept: 'Dr. L. Farouk',
    notes: '8 dental chairs. Orthodontics and implants.',
  },
  {
    dept_id: 'D07',
    dept_name: 'Internal Medicine',
    dept_type: 'Clinical',
    location: 'Floor 3',
    bed_capacity: 20,
    cost_center: 'CC-4401',
    active_flag: true,
    head_of_dept: 'Dr. N. Rashid',
    notes: 'General internal medicine and endocrinology.',
  },
  {
    dept_id: 'D08',
    dept_name: 'Nursing',
    dept_type: 'Support',
    location: 'All floors',
    bed_capacity: 0,
    cost_center: 'CC-2201',
    active_flag: true,
    notes: 'Central nursing division across all inpatient units.',
  },
  {
    dept_id: 'D09',
    dept_name: 'Pharmacy',
    dept_type: 'Support',
    location: 'Floor 1',
    bed_capacity: 0,
    cost_center: 'CC-2202',
    active_flag: true,
    notes: 'Inpatient dispensing and outpatient retail.',
  },
  {
    dept_id: 'D10',
    dept_name: 'Administration',
    dept_type: 'Administrative',
    location: 'Floor 0',
    bed_capacity: 0,
    cost_center: 'CC-1101',
    active_flag: true,
    notes: 'Finance, HR and operations.',
  },
  {
    dept_id: 'D07X',
    dept_name: 'Old Day-Surgery',
    dept_type: 'Clinical',
    location: 'Floor 3',
    bed_capacity: 6,
    cost_center: 'CC-5510',
    active_flag: false,
    notes: 'Merged into Orthopedics in Q1 2025. Retained for historical joins.',
  },
]

/** Look up a department by its display name (case-insensitive). */
export function getDeptByName(name: string): Department | undefined {
  return DEPARTMENTS.find(
    (d) => d.dept_name.toLowerCase() === name.trim().toLowerCase()
  )
}

/** Active departments only — for filter dropdowns. */
export const ACTIVE_DEPARTMENTS = DEPARTMENTS.filter((d) => d.active_flag)
