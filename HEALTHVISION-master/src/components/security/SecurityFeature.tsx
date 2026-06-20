import type { LucideIcon } from 'lucide-react'

interface SecurityFeatureProps {
  icon: LucideIcon
  title: string
  description: string
}

export function SecurityFeature({ icon: Icon, title, description }: SecurityFeatureProps) {
  return (
    <div className="flex gap-5">
      <div className="w-10 h-10 rounded-xl bg-navy/5 border border-navy/10 flex items-center justify-center shrink-0">
        <Icon size={19} className="text-navy" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-navy mb-1">{title}</h3>
        <p className="text-sm text-text-primary/65 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
