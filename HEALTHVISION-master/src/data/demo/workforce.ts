import type { WorkforceData, WorkforceMetric } from '@/types/healthvision'

function makeRng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const ROLES = ['Physician', 'Nurse', 'Technician', 'Front Desk', 'Pharmacist']
const DEPARTMENTS = [
  'Cardiology',
  'Orthopedics',
  'Pediatrics',
  'Radiology',
  'Nursing',
  'Pharmacy',
]

function generateStaff(count: number): WorkforceMetric[] {
  const rng = makeRng(424242)
  const rows: WorkforceMetric[] = []
  for (let i = 0; i < count; i++) {
    const role = ROLES[Math.floor(rng() * ROLES.length)]
    const department = DEPARTMENTS[Math.floor(rng() * DEPARTMENTS.length)]
    const scheduledHours = 160
    const overtime = Math.round(rng() * 36)
    const worked = Math.round(scheduledHours * (0.85 + rng() * 0.18))
    const utilization = Math.round((worked / scheduledHours) * 1000) / 10
    const patientLoad = Math.round(60 + rng() * 180)
    const productivityScore = Math.round((55 + rng() * 42) * 10) / 10
    rows.push({
      id: `wf-${i}`,
      staffId: `STF-${(2200 + i).toString()}`,
      role,
      department,
      scheduledHours,
      workedHours: worked,
      overtimeHours: overtime,
      utilization,
      patientLoad,
      productivityScore,
    })
  }
  return rows.sort((a, b) => b.overtimeHours - a.overtimeHours)
}

export const WORKFORCE_DATA: WorkforceData = {
  kpis: [
    {
      id: 'active-staff',
      label: 'Active staff',
      value: '214',
      delta: '+6',
      trend: 'up',
      sentiment: 'neutral',
      context: 'across departments',
      icon: 'Users',
    },
    {
      id: 'overtime',
      label: 'Overtime hours',
      value: '1,284',
      delta: '+18.2%',
      trend: 'up',
      sentiment: 'negative',
      context: 'this period',
      icon: 'Clock4',
    },
    {
      id: 'utilization',
      label: 'Staff utilization',
      value: '82.6%',
      delta: '+0.4pp',
      trend: 'flat',
      sentiment: 'neutral',
      context: 'worked vs scheduled',
      icon: 'Gauge',
    },
    {
      id: 'absence',
      label: 'Absence rate',
      value: '4.8%',
      delta: '+0.6pp',
      trend: 'up',
      sentiment: 'negative',
      context: 'this period',
      icon: 'CircleAlert',
    },
    {
      id: 'rev-per-provider',
      label: 'Revenue per provider',
      value: 'AED 68.4K',
      delta: '+3.1%',
      trend: 'up',
      sentiment: 'positive',
      context: 'monthly average',
      icon: 'TrendingUp',
    },
    {
      id: 'load-per-provider',
      label: 'Patient load per provider',
      value: '142',
      delta: '+5',
      trend: 'up',
      sentiment: 'neutral',
      context: 'monthly average',
      icon: 'UsersRound',
    },
  ],
  staffingByDepartment: [
    { label: 'Nursing', value: 64 },
    { label: 'Cardiology', value: 38 },
    { label: 'Pediatrics', value: 31 },
    { label: 'Orthopedics', value: 28 },
    { label: 'Radiology', value: 21 },
    { label: 'Pharmacy', value: 18 },
  ],
  overtimeTrend: [
    { label: 'Jan', hours: 980, target: 1100 },
    { label: 'Feb', hours: 1040, target: 1100 },
    { label: 'Mar', hours: 1120, target: 1100 },
    { label: 'Apr', hours: 1086, target: 1100 },
    { label: 'May', hours: 1284, target: 1100 },
  ],
  utilizationByRole: [
    { label: 'Physician', value: 88 },
    { label: 'Nurse', value: 84 },
    { label: 'Technician', value: 79 },
    { label: 'Pharmacist', value: 76 },
    { label: 'Front Desk', value: 71 },
  ],
  absenceTrend: [
    { label: 'Jan', rate: 3.9, target: 4 },
    { label: 'Feb', rate: 4.1, target: 4 },
    { label: 'Mar', rate: 4.4, target: 4 },
    { label: 'Apr', rate: 4.2, target: 4 },
    { label: 'May', rate: 4.8, target: 4 },
  ],
  productivityByProvider: [
    { label: 'Dr. A. Hassan', value: 96 },
    { label: 'Dr. L. Farouk', value: 91 },
    { label: 'Dr. M. Said', value: 84 },
    { label: 'Dr. R. Khalil', value: 79 },
    { label: 'Dr. S. Aziz', value: 72 },
    { label: 'Dr. N. Yusuf', value: 64 },
  ],
  staff: generateStaff(36),
}

export const WORKFORCE_DEPARTMENTS = DEPARTMENTS
