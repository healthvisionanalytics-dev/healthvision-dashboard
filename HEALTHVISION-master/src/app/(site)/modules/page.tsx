import type { Metadata } from 'next'
import { MODULES } from '@/lib/modules-data'
import { ModuleCard } from '@/components/modules/ModuleCard'
import { SectionHeader } from '@/components/ui/SectionHeader'

export const metadata: Metadata = {
  title: '6 Intelligence Modules for Gulf Healthcare',
  description:
    'HealthVision offers six intelligence modules covering Revenue Cycle, Patient Flow, Marketing, Clinical Quality, Workforce, and Chronic Disease — built for Gulf clinics and hospitals.',
}

export default function ModulesPage() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-surface border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Platform"
            title="6 Intelligence Modules for Gulf Healthcare"
            subtitle="HealthVision is a full platform — Revenue Cycle is the first pilot-ready module. All six modules are designed to connect, monitor, and alert automatically."
          />
        </div>
      </div>

      {/* Modules grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod) => (
            <ModuleCard key={mod.id} module={mod} />
          ))}
        </div>

        {/* Platform note */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-sm text-text-primary/50 leading-relaxed">
            Module statuses reflect the current build roadmap. Revenue Cycle Intelligence is available for pilot now. Patient Flow is next. Remaining modules will launch as the platform grows.
          </p>
        </div>
      </div>
    </div>
  )
}
