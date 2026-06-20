import { FileX, Clock, Database, AlertOctagon } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'

const PROBLEMS = [
  {
    icon: FileX,
    title: 'Manual reports, every month',
    body: 'Finance and operations teams spend days pulling exports, reformatting data, and building reports that are outdated before they are shared.',
  },
  {
    icon: Clock,
    title: "Decisions made on last month's data",
    body: 'By the time leadership sees the numbers, the problems are weeks old. Rejection spikes, revenue dips, and staffing gaps stay invisible until month-end.',
  },
  {
    icon: Database,
    title: 'Data locked in disconnected systems',
    body: 'HIS, billing, CRM, appointment, and HR systems each hold part of the picture. No single view connects financial, clinical, operational, and workforce performance.',
  },
  {
    icon: AlertOctagon,
    title: 'No early warning layer',
    body: 'Without automated monitoring, leaders cannot act before problems compound. Payer rejection patterns, collection slowdowns, and utilization gaps go undetected.',
  },
]

export function ProblemSection() {
  return (
    <section className="bg-surface py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Problem"
          title="Healthcare leaders are flying blind."
          subtitle="Gulf clinics and hospitals run complex operations — but most leadership teams still rely on delayed exports, fragmented spreadsheets, and manual reporting cycles."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROBLEMS.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-navy/30 hover:shadow-md transition-all duration-200 cursor-default"
            >
              <div className="w-10 h-10 rounded-lg bg-navy/[0.08] flex items-center justify-center mb-4 group-hover:bg-navy/[0.12] transition-colors">
                <item.icon size={20} className="text-navy" />
              </div>
              <h3 className="text-base font-semibold text-navy mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-text-primary/65 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
