import type { Metadata } from 'next'
import {
  UserCheck, Shield, Lock, Upload, FileX, Building2, ClipboardList, Fingerprint,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SecurityFeature } from '@/components/security/SecurityFeature'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Security & Trust — Built for Secure Healthcare Data Workflows',
  description:
    'HealthVision is built for healthcare data sensitivity with role-based access, organization-level isolation, de-identified pilot support, and secure upload options.',
}

const FEATURES = [
  {
    icon: UserCheck,
    title: 'Role-based access control',
    description:
      'Users are assigned roles — Owner, Admin, Analyst, or Viewer — with permissions scoped to their function. No shared credentials. No over-access.',
  },
  {
    icon: Shield,
    title: 'Organization-level data isolation',
    description:
      'Every data record is tagged to a specific organization. No data is ever visible or accessible across organization boundaries on the platform.',
  },
  {
    icon: FileX,
    title: 'De-identified data support for pilots',
    description:
      'The Revenue Cycle pilot can begin with de-identified billing and claims exports. Patient names, national IDs, and clinical identifiers are not required.',
  },
  {
    icon: Upload,
    title: 'Secure upload, SFTP, and API options',
    description:
      'Data enters HealthVision through encrypted channels — secure browser upload, SFTP, or API connection. No unencrypted transfers.',
  },
  {
    icon: Lock,
    title: 'Module-level access permissions',
    description:
      "Clients are granted access only to modules they have paid for. Each module's data is scoped independently — a Revenue Cycle user cannot view Workforce data.",
  },
  {
    icon: ClipboardList,
    title: 'Audit logs (planned)',
    description:
      'An audit log layer for user actions and data access events is on the roadmap — designed for clients with internal governance and compliance reporting needs.',
  },
  {
    icon: Building2,
    title: 'Private deployment option for enterprise',
    description:
      'Enterprise clients can request a private deployment — HealthVision installed within your own cloud environment or on-premises infrastructure.',
  },
  {
    icon: Fingerprint,
    title: 'Designed for Gulf healthcare workflows',
    description:
      'Built around reporting needs relevant to JAWDA, CBAHI, JCI, DHA, and Gulf payer-network performance workflows.',
  },
]

export default function SecurityPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Security & Trust"
            title="Built for secure healthcare data workflows."
            subtitle="HealthVision is designed around the data sensitivity requirements of Gulf healthcare operators — with access controls, isolation, and a private deployment path for enterprise clients."
            light
          />
        </div>
      </div>

      {/* Features grid */}
      <div className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {FEATURES.map((f) => (
              <SecurityFeature
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Compliance note */}
      <div className="bg-white border-y border-gray-200 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Compliance Language
          </p>
          <p className="text-lg text-navy font-medium leading-relaxed">
            &ldquo;Designed around Gulf healthcare reporting needs, including JAWDA, CBAHI, JCI, DHA, and payer-network performance workflows.&rdquo;
          </p>
          <p className="mt-4 text-sm text-text-primary/45">
            HealthVision does not claim official certification, compliance approval, or regulatory endorsement. We help healthcare teams organize and monitor the data that matters to Gulf reporting frameworks.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-surface py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Questions about how we handle your data?
          </h2>
          <p className="text-text-primary/60 mb-8">
            Book a discovery call and we will walk you through exactly how your data flows, where it is stored, and what access controls are in place.
          </p>
          <Button variant="primary" size="lg" href="/contact">
            Book a Discovery Call
          </Button>
        </div>
      </div>
    </div>
  )
}
