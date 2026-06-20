import { Lock, Shield, UserCheck, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const TRUST_ITEMS = [
  {
    icon: Lock,
    title: 'Role-based access control',
    body: 'Every user sees only what their role permits — no shared logins, no cross-organization data exposure.',
  },
  {
    icon: Shield,
    title: 'Organization-level data isolation',
    body: 'Each clinic or hospital account is isolated. Your data is never visible to other organizations on the platform.',
  },
  {
    icon: UserCheck,
    title: 'De-identified pilot support',
    body: 'Revenue Cycle pilots can begin with de-identified billing exports. Patient names are not required for the first module.',
  },
  {
    icon: Building2,
    title: 'Designed for Gulf healthcare workflows',
    body: 'Built around JAWDA, CBAHI, JCI, DHA, and payer-network performance reporting needs.',
  },
]

export function TrustSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
              Security & Trust
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-5">
              Built for secure healthcare data workflows.
            </h2>
            <p className="text-text-primary/70 leading-relaxed mb-8">
              HealthVision is designed around the data sensitivity requirements of Gulf healthcare operators — with role-based access, data isolation, secure upload options, and a private deployment path for enterprise clients.
            </p>
            <Button variant="secondary" href="/security">
              Read our security overview
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-surface rounded-xl p-5 border border-gray-200"
              >
                <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center mb-3">
                  <item.icon size={18} className="text-navy" />
                </div>
                <h3 className="text-sm font-semibold text-navy mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-text-primary/60 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
