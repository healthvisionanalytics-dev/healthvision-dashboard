const STEPS = [
  {
    n: 1,
    title: 'Book a discovery call',
    body: 'We start with a 30-minute call to understand your systems, data sources, and main performance gaps.',
  },
  {
    n: 2,
    title: 'Share sample exports or system details',
    body: 'You share one or two sample data exports — billing, claims, appointment, or whatever is most relevant to your pain. No patient names required for most pilots.',
  },
  {
    n: 3,
    title: 'HealthVision maps your data fields',
    body: 'Our team reviews your export structure and maps your fields to the HealthVision data model — payers, departments, doctors, dates, and billing codes.',
  },
  {
    n: 4,
    title: 'Automated sync is configured',
    body: 'We configure the ingestion path — secure upload, scheduled folder, SFTP, or API — so your data flows into HealthVision without manual intervention.',
  },
  {
    n: 5,
    title: 'Dashboards and alerts refresh continuously',
    body: 'Once sync is live, your dashboards and alert rules update automatically on each sync cycle. No manual exports. No spreadsheet formatting.',
  },
  {
    n: 6,
    title: 'Leaders monitor performance from one portal',
    body: 'Your team logs in to HealthVision and monitors the modules they pay for — with current data, active alerts, and decision-ready views.',
  },
]

export function WorkflowSteps() {
  return (
    <div className="relative">
      {/* Connector line desktop */}
      <div className="hidden lg:block absolute top-5 left-5 right-5 h-px bg-navy/10" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STEPS.map((step) => (
          <div key={step.n} className="relative bg-white rounded-xl p-6 border border-gray-200">
            <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white text-sm font-bold mb-4 relative z-10">
              {step.n}
            </div>
            <h3 className="text-base font-semibold text-navy mb-2">{step.title}</h3>
            <p className="text-sm text-text-primary/60 leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
