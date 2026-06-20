'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react'
import {
  AppStateProvider,
  useAppState,
} from '@/components/app-shell/AppState'

function LoginInner() {
  const { login } = useAppState()
  const router = useRouter()
  const [email, setEmail] = useState('o.almansoori@meridian-demo.health')
  const [password, setPassword] = useState('demo-access')
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit() {
    setSubmitting(true)
    login()
    router.push('/app')
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface lg:flex-row">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between bg-navy px-12 py-10 text-white lg:flex lg:w-1/2">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="HealthVision"
            width={40}
            height={40}
            className="rounded"
          />
          <span className="text-lg font-bold tracking-tight">
            Health<span className="text-gold">Vision</span>
          </span>
        </Link>
        <div className="max-w-md">
          <h1 className="text-3xl font-semibold leading-tight">
            Healthcare intelligence, automated end to end.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            One workspace for revenue cycle, operations and clinical reporting.
            Your source data flows in through automated sync — no manual
            exports, no Power BI licences to manage.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-white/80">
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-gold" />
              Role-based access for every team
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-gold" />
              Automated sync with data-quality checks
            </li>
            <li className="flex items-center gap-2.5">
              <ShieldCheck size={16} className="text-gold" />
              Built around Gulf payer and reporting workflows
            </li>
          </ul>
        </div>
        <p className="text-xs text-white/40">
          Demo workspace · synthetic data only
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="HealthVision"
                width={36}
                height={36}
                className="rounded"
              />
              <span className="text-lg font-bold tracking-tight text-navy">
                Health<span className="text-gold">Vision</span>
              </span>
            </Link>
          </div>

          <h2 className="text-2xl font-semibold text-navy">
            Sign in to your workspace
          </h2>
          <p className="mt-1.5 text-sm text-text-primary/55">
            Enter the demo workspace to explore the dashboards.
          </p>

          <div className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-text-primary/70"
              >
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-text-primary/70"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm text-text-primary shadow-sm focus:border-navy focus:ring-1 focus:ring-navy focus:outline-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-dark disabled:opacity-70"
            >
              {submitting ? 'Opening workspace…' : 'Sign in'}
              {!submitting && <ArrowRight size={16} />}
            </button>
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-md border border-gray-200 bg-white px-3 py-2.5">
            <Lock size={14} className="mt-0.5 shrink-0 text-text-primary/40" />
            <p className="text-xs text-text-primary/55">
              This is a demo workspace pre-filled with sample credentials. Any
              sign-in opens synthetic data — no real patient information is
              present.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-text-primary/45">
            <Link href="/" className="hover:text-navy">
              ← Back to healthvision.health
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <AppStateProvider>
      <LoginInner />
    </AppStateProvider>
  )
}
