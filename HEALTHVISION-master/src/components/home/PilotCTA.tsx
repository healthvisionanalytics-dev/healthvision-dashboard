import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const INCLUDES = [
  'Discovery call to identify your main revenue cycle gaps',
  'Review of one sample billing or claims export',
  'Custom data mapping for your HIS or billing system',
  'Automated sync configuration',
  'Secure Revenue Cycle dashboard — live within your pilot window',
  'Rejection alerts, payer performance tracking, and unpaid aging view',
]

export function PilotCTA() {
  return (
    <section className="bg-surface py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-gold/20 shadow-lg p-10 md:p-14">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                First Pilot
              </p>
              <h2 className="text-3xl font-bold text-navy mb-4">
                Start with a 30-Day Revenue Cycle Automation Pilot.
              </h2>
              <p className="text-text-primary/70 leading-relaxed mb-6">
                Revenue Cycle Intelligence is our first pilot-ready module — built for CFOs, finance managers, and revenue cycle teams at Gulf clinics and hospitals. Start with your billing data and get automated monitoring within your pilot window.
              </p>
              <ul className="space-y-3 mb-8">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-primary/70">
                    <CheckCircle size={16} className="text-gold shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="lg" href="/contact">
                Request Pilot Proposal
              </Button>
              <p className="mt-4 text-xs text-text-primary/40">
                Demo access can be prepared quickly. Pilot setup depends on data access, export quality, and system complexity.
              </p>
            </div>
            <div className="md:w-56 shrink-0 bg-navy/3 rounded-xl p-6 border border-navy/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-navy/50 mb-4">
                Pilot offer
              </p>
              <div className="mb-4">
                <p className="text-3xl font-bold text-navy">$1,500</p>
                <p className="text-sm text-text-primary/50">setup fee</p>
              </div>
              <div className="border-t border-navy/10 pt-4 mb-4">
                <p className="text-2xl font-bold text-navy">$499<span className="text-base font-normal">/mo</span></p>
                <p className="text-sm text-text-primary/50">after pilot, if retained</p>
              </div>
              <p className="text-xs text-text-primary/40">
                Revenue Cycle module · daily automated sync · alert feed · payer performance dashboard
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
