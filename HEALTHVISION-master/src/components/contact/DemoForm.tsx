'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { MODULES } from '@/lib/modules-data'

interface FormData {
  name: string
  clinic: string
  country: string
  role: string
  email: string
  whatsapp: string
  module: string
  his: string
  challenge: string
  message: string
}

const COUNTRIES = [
  'UAE', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Kuwait', 'Oman', 'Other',
]

const ROLES = [
  'CEO / Clinic Owner',
  'CFO / Finance Director',
  'Operations Manager / COO',
  'Medical Director',
  'Marketing Manager',
  'HR Director',
  'Revenue Cycle Manager',
  'IT Manager',
  'Other',
]

export function DemoForm() {
  const [form, setForm] = useState<FormData>({
    name: '', clinic: '', country: '', role: '', email: '',
    whatsapp: '', module: '', his: '', challenge: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // TODO: wire to API route — form data is ready at `form`
    console.log('Demo request:', form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-5">
          <span className="text-3xl">✓</span>
        </div>
        <h3 className="text-2xl font-bold text-navy mb-3">Request received.</h3>
        <p className="text-text-primary/60 max-w-sm mx-auto">
          We will review your details and reach out within one business day to schedule your discovery call.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Full name *" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
        <Field label="Clinic / Hospital *" name="clinic" value={form.clinic} onChange={handleChange} required placeholder="Organization name" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <SelectField label="Country *" name="country" value={form.country} onChange={handleChange} required options={COUNTRIES} />
        <SelectField label="Your role *" name="role" value={form.role} onChange={handleChange} required options={ROLES} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Email *" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@yourorg.com" />
        <Field label="WhatsApp number" name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="+971 XX XXX XXXX" />
      </div>

      <SelectField
        label="Module you are most interested in"
        name="module"
        value={form.module}
        onChange={handleChange}
        options={MODULES.map((m) => m.name)}
      />

      <Field
        label="Current HIS / billing system"
        name="his"
        value={form.his}
        onChange={handleChange}
        placeholder="e.g. Medisoft, Cerner, Oracle Health, custom system"
      />

      <TextareaField
        label="Main challenge"
        name="challenge"
        value={form.challenge}
        onChange={handleChange}
        placeholder="What is the performance problem you most want to solve?"
        rows={3}
      />

      <TextareaField
        label="Additional message"
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Anything else you'd like us to know before the call"
        rows={3}
      />

      <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
        Request Demo
      </Button>
    </form>
  )
}

/* ── field helpers ── */

function Field({
  label, name, value, onChange, required, type = 'text', placeholder,
}: {
  label: string; name: string; value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean; type?: string; placeholder?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      <input
        type={type} name={name} value={value} onChange={onChange}
        required={required} placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition"
      />
    </div>
  )
}

function SelectField({
  label, name, value, onChange, required, options,
}: {
  label: string; name: string; value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  required?: boolean; options: string[]
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      <select
        name={name} value={value} onChange={onChange} required={required}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition"
      >
        <option value="">Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

function TextareaField({
  label, name, value, onChange, placeholder, rows = 4,
}: {
  label: string; name: string; value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string; rows?: number
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy mb-1.5">{label}</label>
      <textarea
        name={name} value={value} onChange={onChange}
        placeholder={placeholder} rows={rows}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy transition resize-y"
      />
    </div>
  )
}
