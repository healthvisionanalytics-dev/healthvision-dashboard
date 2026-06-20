import Link from 'next/link'
import {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  ArrowRight,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { MODULES } from '@/lib/modules-data'

const ICONS: Record<string, React.ElementType> = {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
}

export function PlatformOverview() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Platform"
          title="One portal. Six intelligence modules."
          subtitle="HealthVision gives healthcare operators a single secure platform to monitor financial, operational, clinical, marketing, workforce, and chronic disease performance — all from connected data."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((mod) => {
            const Icon = ICONS[mod.icon]
            return (
              <div
                key={mod.id}
                className="group border border-gray-200 rounded-xl p-6 hover:border-navy/30 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center">
                    <Icon size={20} className="text-navy" />
                  </div>
                  <Badge status={mod.status} />
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">
                  {mod.name}
                </h3>
                <p className="text-sm text-text-primary/60 leading-relaxed">
                  {mod.shortDescription}
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/modules"
            className="inline-flex items-center gap-2 text-navy font-semibold text-sm hover:text-gold transition-colors"
          >
            View all module details <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
