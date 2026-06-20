import type { Metadata } from 'next'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { WorkflowSteps } from '@/components/automation/WorkflowSteps'
import { ConnectionPaths } from '@/components/automation/ConnectionPaths'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'How Automation Works — From Exports to Automated Intelligence',
  description:
    'HealthVision connects your clinic or hospital data through secure upload, SFTP, or API — then refreshes dashboards and alerts automatically.',
}

export default function AutomationPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Automation"
            title="From fragmented exports to automated intelligence."
            subtitle="HealthVision replaces the manual reporting layer between your data systems and your leadership team — so performance visibility is continuous, not monthly."
            light
          />
        </div>
      </div>

      {/* Workflow */}
      <div className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy mb-10 text-center">
            How a HealthVision pilot works
          </h2>
          <WorkflowSteps />
          <p className="mt-10 text-center text-sm text-text-primary/50 max-w-xl mx-auto">
            Demo access can be prepared quickly. Pilot setup typically depends on data access, export quality, and system complexity.
          </p>
        </div>
      </div>

      {/* Connection paths */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Data Connection"
            title="Supported connection paths"
            subtitle="HealthVision meets you where your data already lives — from simple file uploads to read-only API connections and private on-prem connectors."
          />
          <div className="mt-12">
            <ConnectionPaths />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-surface border-t border-gray-200 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Ready to connect your first data source?
          </h2>
          <p className="text-text-primary/60 mb-8">
            Start with the Revenue Cycle pilot — share one sample billing export, and we will show you what automated intelligence looks like for your clinic.
          </p>
          <Button variant="primary" size="lg" href="/contact">
            Book a Discovery Call
          </Button>
        </div>
      </div>
    </div>
  )
}
