import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { ProblemSection } from '@/components/home/ProblemSection'
import { PlatformOverview } from '@/components/home/PlatformOverview'
import { AutomationPreview } from '@/components/home/AutomationPreview'
import { PilotCTA } from '@/components/home/PilotCTA'
import { TrustSection } from '@/components/home/TrustSection'

export const metadata: Metadata = {
  title: 'HealthVision — Automated Intelligence for Gulf Healthcare',
  description:
    'HealthVision connects financial, operational, clinical, marketing, workforce, and chronic disease data into one secure monitoring platform for Gulf clinics and hospitals.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <PlatformOverview />
      <AutomationPreview />
      <PilotCTA />
      <TrustSection />
    </>
  )
}
