import { Upload, RefreshCw, Server, Webhook, Building2 } from 'lucide-react'

const PATHS = [
  {
    icon: Upload,
    label: 'Secure CSV / XLSX upload',
    description: 'Upload exports directly through the HealthVision portal over an encrypted connection.',
  },
  {
    icon: RefreshCw,
    label: 'Scheduled export ingestion',
    description: 'HealthVision polls a designated export folder at your configured schedule — hourly, daily, or custom.',
  },
  {
    icon: Server,
    label: 'SFTP',
    description: 'Drop files into a secure SFTP location. HealthVision picks them up and processes them automatically.',
  },
  {
    icon: Webhook,
    label: 'API / database connector',
    description: 'For clients with system access, connect directly via read-only API, SQL view, or database credential.',
  },
  {
    icon: Building2,
    label: 'Private / on-prem connector',
    description: 'Enterprise option: install a lightweight connector inside your network. Only approved fields leave your environment.',
  },
]

export function ConnectionPaths() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {PATHS.map((path) => (
        <div
          key={path.label}
          className="bg-white rounded-xl p-6 border border-gray-200 flex gap-4"
        >
          <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center shrink-0">
            <path.icon size={18} className="text-navy" />
          </div>
          <div>
            <p className="text-sm font-semibold text-navy mb-1">{path.label}</p>
            <p className="text-xs text-text-primary/60 leading-relaxed">{path.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
