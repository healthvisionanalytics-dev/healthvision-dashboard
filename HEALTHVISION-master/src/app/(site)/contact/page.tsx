import type { Metadata } from 'next'
import { Mail, MessageCircle } from 'lucide-react'
import { DemoForm } from '@/components/contact/DemoForm'
import { BRAND } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Book a HealthVision Demo',
  description:
    'Request a HealthVision demo — share your clinic details and we will prepare a Revenue Cycle demonstration tailored to your data.',
}

export default function ContactPage() {
  return (
    <div className="bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Left: info */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
              Book a Demo
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-navy mb-5">
              Book a HealthVision Demo
            </h1>
            <p className="text-text-primary/65 leading-relaxed mb-8">
              Fill in the form and we will reach out within one business day to schedule a discovery call. Share your current HIS or billing system and we will tailor the demo to your data setup.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 text-sm text-text-primary/70 hover:text-navy transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-navy" />
                </div>
                {BRAND.email}
              </a>
              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-text-primary/70 hover:text-navy transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center shrink-0">
                  <MessageCircle size={16} className="text-navy" />
                </div>
                {BRAND.whatsapp}
              </a>
            </div>

            <div className="mt-10 p-5 bg-white border border-gold/20 rounded-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                First pilot
              </p>
              <p className="text-sm text-navy font-medium mb-1">
                30-Day Revenue Cycle Automation Pilot
              </p>
              <p className="text-xs text-text-primary/55 leading-relaxed">
                Share one billing or claims export and we will show you exactly where your rejection, collection, and aging gaps are — automatically.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <DemoForm />
          </div>
        </div>
      </div>
    </div>
  )
}
