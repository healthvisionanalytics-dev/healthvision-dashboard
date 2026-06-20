import {
  TrendingUp, Megaphone, Activity, ShieldCheck, Users, HeartPulse,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { Module } from '@/lib/modules-data'

const ICONS: Record<string, React.ElementType> = {
  TrendingUp, Megaphone, Activity, ShieldCheck, Users, HeartPulse,
}

interface ModuleCardProps {
  module: Module
}

export function ModuleCard({ module: mod }: ModuleCardProps) {
  const Icon = ICONS[mod.icon]
  const isPilot = mod.status === 'pilot-ready'

  return (
    <div
      className={`rounded-2xl border p-8 ${
        isPilot
          ? 'border-gold/40 bg-navy/2 ring-1 ring-gold/20'
          : 'border-gray-200 bg-white'
      }`}
    >
      <div className="flex items-start justify-between mb-5">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            isPilot ? 'bg-gold/10' : 'bg-navy/5'
          }`}
        >
          <Icon size={22} className={isPilot ? 'text-gold' : 'text-navy'} />
        </div>
        <Badge status={mod.status} />
      </div>

      <h3 className="text-xl font-bold text-navy mb-2">{mod.name}</h3>
      <p className="text-sm text-text-primary/60 leading-relaxed mb-5">
        {mod.shortDescription}
      </p>

      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-text-primary/40 mb-3">
          Tracks
        </p>
        <ul className="space-y-1.5">
          {mod.tracks.map((t) => (
            <li key={t} className="flex items-center gap-2 text-sm text-text-primary/65">
              <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-text-primary/40 mb-2">
          Primary buyers
        </p>
        <div className="flex flex-wrap gap-1.5">
          {mod.buyers.map((b) => (
            <span
              key={b}
              className="px-2.5 py-1 bg-surface border border-gray-200 rounded-full text-xs text-text-primary/60"
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      {isPilot ? (
        <Button variant="primary" href="/contact" className="w-full justify-center">
          Request Pilot
        </Button>
      ) : (
        <Button variant="secondary" href="/contact" className="w-full justify-center">
          Register Interest
        </Button>
      )}
    </div>
  )
}
