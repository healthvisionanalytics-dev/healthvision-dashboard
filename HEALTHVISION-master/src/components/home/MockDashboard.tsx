import {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'

const SIDEBAR_MODULES = [
  { icon: TrendingUp, label: 'Revenue Cycle', active: true },
  { icon: Activity, label: 'Patient Flow', active: false },
  { icon: Megaphone, label: 'Marketing', active: false },
  { icon: ShieldCheck, label: 'Clinical Quality', active: false },
  { icon: Users, label: 'Workforce', active: false },
  { icon: HeartPulse, label: 'Chronic Disease', active: false },
]

const KPI_CARDS = [
  {
    label: 'Net Collected',
    value: 'AED 2.4M',
    change: '+8.2%',
    up: true,
    sub: 'vs last month',
  },
  {
    label: 'Rejection Rate',
    value: '12.4%',
    change: '-1.8%',
    up: false,
    sub: '↓ improving',
  },
  {
    label: 'Unpaid Claims',
    value: 'AED 340K',
    change: '+5.1%',
    up: true,
    sub: 'aging >45 days',
  },
  {
    label: 'Avg. Days to Pay',
    value: '18 days',
    change: '-2 days',
    up: false,
    sub: 'vs last quarter',
  },
]

const ALERTS = [
  {
    type: 'warning',
    text: 'Daman rejection rate +3.2% this week',
  },
  {
    type: 'warning',
    text: '42 claims unpaid >45 days — review required',
  },
  {
    type: 'ok',
    text: 'AXA Gulf: collection rate 94.1% — on target',
  },
]

export function MockDashboard() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden select-none pointer-events-none">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-navy border-b border-navy-dark">
        <span className="text-white text-xs font-semibold tracking-wide">
          HealthVision — Al Noor Clinic Group
        </span>
        <div className="flex items-center gap-2 text-white/60 text-xs">
          <RefreshCw size={11} className="text-gold" />
          <span>Updated: Today 06:00 AM</span>
          <span className="ml-2 px-2 py-0.5 rounded-full bg-gold/20 text-gold text-[10px] font-medium">
            Demo Data
          </span>
        </div>
      </div>

      <div className="flex h-[340px]">
        {/* Sidebar */}
        <div className="w-36 bg-navy/5 border-r border-gray-100 py-3 shrink-0">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-text-primary/40 mb-2">
            Modules
          </p>
          {SIDEBAR_MODULES.map((mod) => (
            <div
              key={mod.label}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium ${
                mod.active
                  ? 'bg-navy text-white border-r-2 border-gold'
                  : 'text-text-primary/50'
              }`}
            >
              <mod.icon size={12} />
              <span className="truncate">{mod.label}</span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-hidden p-4 flex flex-col gap-3">
          {/* KPI grid */}
          <div className="grid grid-cols-4 gap-2">
            {KPI_CARDS.map((card) => (
              <div
                key={card.label}
                className="bg-surface rounded-lg p-2.5 border border-gray-100"
              >
                <p className="text-[10px] text-text-primary/50 font-medium uppercase tracking-wide mb-1">
                  {card.label}
                </p>
                <p className="text-base font-bold text-navy leading-tight">
                  {card.value}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {card.up ? (
                    <ArrowUp size={10} className="text-gold" />
                  ) : (
                    <ArrowDown size={10} className="text-navy" />
                  )}
                  <span className="text-[10px] text-text-primary/50">
                    {card.change} {card.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Payer bar chart mock */}
          <div className="flex-1 bg-surface rounded-lg border border-gray-100 p-3">
            <p className="text-[10px] font-semibold text-text-primary/40 uppercase tracking-wide mb-2">
              Rejection Rate by Payer — Last 30 Days
            </p>
            <div className="space-y-2">
              {[
                { payer: 'Daman', rate: 68, value: '18.2%' },
                { payer: 'Bupa Arabia', rate: 45, value: '12.1%' },
                { payer: 'AXA Gulf', rate: 22, value: '5.9%' },
                { payer: 'Tawuniya', rate: 35, value: '9.4%' },
              ].map((row) => (
                <div key={row.payer} className="flex items-center gap-2">
                  <span className="text-[10px] text-text-primary/60 w-20 shrink-0">
                    {row.payer}
                  </span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-navy rounded-full"
                      style={{ width: `${row.rate}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-navy w-8 text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert panel */}
        <div className="w-44 border-l border-gray-100 p-3 flex flex-col gap-2 shrink-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-text-primary/40">
            Alert Feed
          </p>
          {ALERTS.map((alert, i) => (
            <div
              key={i}
              className={`flex gap-2 p-2 rounded-lg text-[10px] leading-tight ${
                alert.type === 'warning'
                  ? 'bg-gold/10 border border-gold/20'
                  : 'bg-navy/5 border border-navy/10'
              }`}
            >
              {alert.type === 'warning' ? (
                <AlertTriangle size={11} className="text-gold shrink-0 mt-0.5" />
              ) : (
                <CheckCircle size={11} className="text-navy shrink-0 mt-0.5" />
              )}
              <span className="text-text-primary/70">{alert.text}</span>
            </div>
          ))}
          <div className="mt-auto pt-2 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] text-text-primary/40">
                Sync active — daily refresh
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
