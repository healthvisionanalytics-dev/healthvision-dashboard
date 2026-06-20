import type { Metadata } from 'next'
import { AppShell } from '@/components/app-shell/AppShell'

export const metadata: Metadata = {
  title: 'HealthVision Workspace',
  description:
    'HealthVision intelligence workspace — automated healthcare analytics across revenue, operations and clinical reporting. Demo workspace with synthetic data.',
}

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppShell>{children}</AppShell>
}
