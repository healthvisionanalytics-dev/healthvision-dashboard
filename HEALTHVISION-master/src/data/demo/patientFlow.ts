import type {
  PatientFlowData,
  AppointmentFlow,
  AppointmentStatus,
} from '@/types/healthvision'

function makeRng(seed: number) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const DEPARTMENTS = [
  'Cardiology',
  'Orthopedics',
  'Dermatology',
  'Pediatrics',
  'Dental',
  'Internal Medicine',
]
const PROVIDERS = [
  'Dr. A. Hassan',
  'Dr. L. Farouk',
  'Dr. M. Said',
  'Dr. R. Khalil',
  'Dr. S. Aziz',
  'Dr. N. Yusuf',
]

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

function generateAppointments(count: number): AppointmentFlow[] {
  const rng = makeRng(773311)
  const rows: AppointmentFlow[] = []
  for (let i = 0; i < count; i++) {
    const department = DEPARTMENTS[Math.floor(rng() * DEPARTMENTS.length)]
    const provider = PROVIDERS[Math.floor(rng() * PROVIDERS.length)]
    const hour = 8 + Math.floor(rng() * 9)
    const minute = rng() < 0.5 ? '00' : '30'
    const scheduledTime = `${pad(hour)}:${minute}`

    const roll = rng()
    let status: AppointmentStatus
    if (roll < 0.62) status = 'completed'
    else if (roll < 0.76) status = 'checked-in'
    else if (roll < 0.88) status = 'no-show'
    else if (roll < 0.95) status = 'walk-in'
    else status = 'cancelled'

    const noContact = status === 'no-show' || status === 'cancelled'
    const waitTimeMinutes = noContact
      ? null
      : Math.floor(8 + rng() * 48)
    const checkInTime = noContact
      ? null
      : `${pad(hour)}:${pad(Math.floor(rng() * 25))}`

    const visitType =
      status === 'walk-in'
        ? 'walk-in'
        : rng() < 0.5
          ? 'new'
          : 'follow-up'

    const day = (i % 5) + 2 // Mon-Fri of the demo week
    rows.push({
      id: `APT-${(50120 + i).toString()}`,
      appointmentDate: `2026-06-0${day}`,
      department,
      provider,
      scheduledTime,
      checkInTime,
      waitTimeMinutes,
      status,
      visitType,
    })
  }
  return rows.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
}

const HEAT_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const HEAT_HOURS = ['08', '10', '12', '14', '16', '18']

function buildHeatmap() {
  const rng = makeRng(909090)
  const out: { day: string; hour: string; value: number }[] = []
  for (const day of HEAT_DAYS) {
    for (const hour of HEAT_HOURS) {
      // Late morning is the busy band.
      const base = hour === '10' || hour === '12' ? 70 : 40
      const weekendDrop = day === 'Sat' ? 0.6 : 1
      out.push({
        day,
        hour,
        value: Math.round((base + rng() * 30) * weekendDrop),
      })
    }
  }
  return out
}

export const PATIENT_FLOW_DATA: PatientFlowData = {
  kpis: [
    {
      id: 'total-appointments',
      label: 'Total appointments',
      value: '3,142',
      delta: '+4.6%',
      trend: 'up',
      sentiment: 'positive',
      context: 'this period',
      icon: 'CalendarClock',
    },
    {
      id: 'avg-wait',
      label: 'Average waiting time',
      value: '23 min',
      delta: '-3 min',
      trend: 'down',
      sentiment: 'positive',
      context: 'vs last period',
      icon: 'Timer',
    },
    {
      id: 'no-show',
      label: 'No-show rate',
      value: '11.8%',
      delta: '+0.9pp',
      trend: 'up',
      sentiment: 'negative',
      context: 'this period',
      icon: 'CircleAlert',
    },
    {
      id: 'provider-util',
      label: 'Provider utilization',
      value: '84.2%',
      delta: '+1.7pp',
      trend: 'up',
      sentiment: 'positive',
      context: 'scheduled vs capacity',
      icon: 'Gauge',
    },
    {
      id: 'room-util',
      label: 'Room utilization',
      value: '78.5%',
      delta: '-0.4pp',
      trend: 'down',
      sentiment: 'neutral',
      context: 'occupied vs available',
      icon: 'DoorOpen',
    },
    {
      id: 'walk-in',
      label: 'Walk-in volume',
      value: '412',
      delta: '+7.1%',
      trend: 'up',
      sentiment: 'neutral',
      context: 'this period',
      icon: 'UserPlus',
    },
  ],
  appointmentVolumeByDay: [
    { label: 'Mon', value: 642 },
    { label: 'Tue', value: 718 },
    { label: 'Wed', value: 689 },
    { label: 'Thu', value: 704 },
    { label: 'Fri', value: 248 },
    { label: 'Sat', value: 141 },
  ],
  waitTimeByDepartment: [
    { label: 'Pediatrics', value: 41 },
    { label: 'Dermatology', value: 32 },
    { label: 'Orthopedics', value: 28 },
    { label: 'Internal Medicine', value: 24 },
    { label: 'Cardiology', value: 19 },
    { label: 'Dental', value: 15 },
  ],
  noShowsBySpecialty: [
    { label: 'Dental', value: 16.8 },
    { label: 'Dermatology', value: 13.2 },
    { label: 'Orthopedics', value: 11.4 },
    { label: 'Pediatrics', value: 9.7 },
    { label: 'Cardiology', value: 7.1 },
    { label: 'Internal Medicine', value: 6.4 },
  ],
  providerUtilization: [
    { label: 'Dr. A. Hassan', value: 92 },
    { label: 'Dr. L. Farouk', value: 88 },
    { label: 'Dr. M. Said', value: 81 },
    { label: 'Dr. R. Khalil', value: 76 },
    { label: 'Dr. S. Aziz', value: 68 },
    { label: 'Dr. N. Yusuf', value: 61 },
  ],
  peakHourHeatmap: buildHeatmap(),
  appointments: generateAppointments(42),
}

export const PATIENT_FLOW_DEPARTMENTS = DEPARTMENTS
