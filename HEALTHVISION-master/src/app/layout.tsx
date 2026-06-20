import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: {
    default: 'HealthVision — Automated Intelligence for Gulf Healthcare',
    template: '%s | HealthVision',
  },
  description:
    'HealthVision connects financial, operational, clinical, marketing, workforce, and chronic disease data into one secure monitoring platform for Gulf clinics and hospitals.',
  metadataBase: new URL('https://healthvision.io'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
