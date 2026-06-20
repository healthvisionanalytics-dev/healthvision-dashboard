import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'

const STEPS = [
  {
    n: '01',
    title: 'Book a discovery call',
    body: 'A 30-minute call to understand your systems, data sources, and main performance gaps — no commitment required.',
  },
  {
    n: '02',
    title: 'Share sample exports',
    body: 'Share one or two data exports — billing, claims, or appointment data. No patient names required for Revenue Cycle pilots.',
  },
  {
    n: '03',
    title: 'HealthVision maps your fields',
    body: 'We map your export structure to the HealthVision data model — payers, departments, doctors, dates, and billing codes.',
  },
  {
    n: '04',
    title: 'Automated sync configured',
    body: 'We configure your ingestion path — secure upload, SFTP, or API — so data flows in automatically.',
  },
  {
    n: '05',
    title: 'Dashboards refresh continuously',
    body: 'Once sync is live, dashboards and alert rules update on every cycle. No manual exports. No spreadsheet formatting.',
  },
  {
    n: '06',
    title: 'Leaders monitor from one portal',
    body: 'Your team logs in to HealthVision and monitors the modules they need — current data, active alerts, decision-ready views.',
  },
]

export function AutomationPreview() {
  return (
    <section className="bg-navy py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="From fragmented exports to automated intelligence."
          subtitle="HealthVision removes the manual reporting layer between your data systems and your leadership team."
          light
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              {/* Step number */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-5xl font-black text-white/10 leading-none select-none">
                  {step.n}
                </span>
                <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center shrink-0 mt-1">
                  <span className="text-gold text-xs font-bold">{parseInt(step.n)}</span>
                </div>
              </div>
              <h3 className="text-white font-semibold text-base mb-2 leading-snug">
                {step.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">
                {step.body}
              </p>
              {/* Subtle connector dot for non-last items */}
              {i < STEPS.length - 1 && (
                <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-navy border-2 border-gold/20 hidden lg:flex items-center justify-center z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/automation"
            className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:text-gold/80 transition-colors group"
          >
            See the full automation details
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  )
}
