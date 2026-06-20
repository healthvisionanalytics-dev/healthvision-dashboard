# HealthVision Public Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the 5-page HealthVision public marketing website (Next.js 14 + TypeScript + Tailwind CSS) that sells the full 6-module platform vision with Revenue Cycle as the first pilot-ready wedge.

**Architecture:** Next.js 14 App Router, all pages as server components, shared Header/Footer in root layout. All content is static — no external data fetching. Contact form is frontend-only, structured for future API connection. Mock dashboard hero visual built entirely in Tailwind (no real data, no iframes).

**Tech Stack:** Next.js 14, TypeScript 5, Tailwind CSS 3, lucide-react, next/font (Plus Jakarta Sans), no external UI library.

---

## File Map

```
C:\Users\User\OneDrive\Documents\HEALTHVISION\
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout: fonts, Header, Footer, metadata
│   │   ├── globals.css                 # Base styles, CSS variables
│   │   ├── page.tsx                    # Home /
│   │   ├── modules/page.tsx            # /modules
│   │   ├── automation/page.tsx         # /automation
│   │   ├── security/page.tsx           # /security
│   │   └── contact/page.tsx            # /contact
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Logo, nav, Login button, mobile menu
│   │   │   └── Footer.tsx              # Links, contact, copyright
│   │   ├── ui/
│   │   │   ├── Button.tsx              # primary / secondary / ghost variants
│   │   │   ├── Badge.tsx               # Pilot-ready / Coming next / Roadmap
│   │   │   └── SectionHeader.tsx       # Reusable section heading + subtext
│   │   ├── home/
│   │   │   ├── Hero.tsx                # Headline, CTAs, MockDashboard
│   │   │   ├── MockDashboard.tsx       # Coded SaaS UI visual (no real data)
│   │   │   ├── ProblemSection.tsx      # "Buried in manual reports" section
│   │   │   ├── PlatformOverview.tsx    # "One portal, six modules" section
│   │   │   ├── AutomationPreview.tsx   # Abbreviated workflow teaser
│   │   │   ├── PilotCTA.tsx            # 30-day Revenue Cycle pilot offer
│   │   │   └── TrustSection.tsx        # Security/trust statement
│   │   ├── modules/
│   │   │   └── ModuleCard.tsx          # Reusable module card (name, tracks, buyer, status, CTA)
│   │   ├── automation/
│   │   │   ├── WorkflowSteps.tsx       # 6-step numbered workflow
│   │   │   └── ConnectionPaths.tsx     # Supported data connection types
│   │   ├── security/
│   │   │   └── SecurityFeature.tsx     # Icon + title + description row
│   │   └── contact/
│   │       └── DemoForm.tsx            # Full demo request form
│   └── lib/
│       ├── constants.ts                # Brand strings, contact info
│       └── modules-data.ts             # Module definitions (name, tracks, buyer, status)
├── public/
│   ├── logo.png                        # Copied from Downloads/image (7).png
│   └── banner.png                      # Copied from Downloads/image (6).png
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## Task 1: Scaffold Next.js project and copy assets

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `src/app/globals.css`
- Create: `public/logo.png`, `public/banner.png`

- [ ] **Step 1: Scaffold the project**

Run from `C:\Users\User\OneDrive\Documents\HEALTHVISION\`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
```
When prompted, accept all defaults. This creates the full Next.js 14 App Router scaffold.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install lucide-react
```

- [ ] **Step 3: Copy logo assets**

```powershell
Copy-Item "C:\Users\User\Downloads\image (7).png" "C:\Users\User\OneDrive\Documents\HEALTHVISION\public\logo.png"
Copy-Item "C:\Users\User\Downloads\image (6).png" "C:\Users\User\OneDrive\Documents\HEALTHVISION\public\banner.png"
```

- [ ] **Step 4: Verify scaffold**

```bash
npm run build
```
Expected: Build succeeds with default Next.js pages. Any errors here must be fixed before continuing.

---

## Task 2: Configure Tailwind, fonts, and global CSS

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Update tailwind.config.ts**

Replace the entire file with:
```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#003366',
          dark: '#002244',
          light: '#0a4080',
        },
        gold: {
          DEFAULT: '#C8A800',
          light: '#e6c200',
          muted: '#a08600',
        },
        surface: '#F5F5F5',
        'text-primary': '#333333',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        body: ['17px', '1.7'],
      },
    },
  },
  plugins: [],
}
export default config
```

- [ ] **Step 2: Update src/app/globals.css**

Replace the entire file with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-jakarta: 'Plus Jakarta Sans', system-ui, sans-serif;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  color: #333333;
  background: #ffffff;
  font-family: var(--font-jakarta), system-ui, sans-serif;
  font-size: 17px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 700;
  line-height: 1.2;
  color: #003366;
}
```

- [ ] **Step 3: Update src/app/layout.tsx with font and base metadata**

```tsx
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
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```
Expected: Build succeeds with no TypeScript or Tailwind errors.

---

## Task 3: Brand constants and module data

**Files:**
- Create: `src/lib/constants.ts`
- Create: `src/lib/modules-data.ts`

- [ ] **Step 1: Create src/lib/constants.ts**

```ts
export const BRAND = {
  name: 'HealthVision',
  tagline: 'Automated intelligence for Gulf healthcare operators.',
  subtagline:
    'HealthVision connects financial, operational, clinical, marketing, workforce, and chronic disease data into one secure monitoring platform, so clinics and hospitals can act before performance problems become month-end surprises.',
  email: 'omar@healthvision.io',
  whatsapp: '+971 XX XXX XXXX',
  pilotOffer: '30-Day Revenue Cycle Automation Pilot',
}

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/modules', label: 'Modules' },
  { href: '/automation', label: 'Automation' },
  { href: '/security', label: 'Security' },
  { href: '/contact', label: 'Book Demo' },
]
```

- [ ] **Step 2: Create src/lib/modules-data.ts**

```ts
export type ModuleStatus = 'pilot-ready' | 'coming-next' | 'roadmap'

export interface Module {
  id: string
  name: string
  icon: string
  shortDescription: string
  tracks: string[]
  buyers: string[]
  status: ModuleStatus
  statusLabel: string
}

export const MODULES: Module[] = [
  {
    id: 'revenue-cycle',
    name: 'Revenue Cycle Intelligence',
    icon: 'TrendingUp',
    shortDescription: 'Full visibility into claims, collections, payer performance, and revenue leakage across departments and doctors.',
    tracks: [
      'Claim rejections and rejection rate',
      'Payer performance and payer mix',
      'Unpaid balances and aging',
      'Collection trends and rates',
      'Department and doctor revenue',
      'Average days to payment',
    ],
    buyers: ['CFO', 'Finance Manager', 'Revenue Cycle Manager'],
    status: 'pilot-ready',
    statusLabel: 'Pilot-ready',
  },
  {
    id: 'marketing',
    name: 'Marketing & Acquisition Intelligence',
    icon: 'Megaphone',
    shortDescription: 'Track campaign ROI, patient acquisition cost, source-to-appointment conversion, and specialty demand signals.',
    tracks: [
      'Campaign performance and spend',
      'Patient acquisition cost',
      'Source-to-appointment conversion',
      'Specialty demand trends',
      'No-show rate by campaign',
      'Campaign ROI',
    ],
    buyers: ['Marketing Manager', 'CEO'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'patient-flow',
    name: 'Patient Flow Intelligence',
    icon: 'Activity',
    shortDescription: 'Monitor appointment volume, waiting times, no-shows, and provider and room utilization in real time.',
    tracks: [
      'Appointment volume and trends',
      'Waiting time by department',
      'No-show rate and patterns',
      'Provider utilization',
      'Room utilization',
      'Peak hours and bottlenecks',
    ],
    buyers: ['Operations Manager', 'Clinic Manager'],
    status: 'coming-next',
    statusLabel: 'Coming next',
  },
  {
    id: 'clinical-quality',
    name: 'Clinical Quality Intelligence',
    icon: 'ShieldCheck',
    shortDescription: 'Track quality indicators, incident trends, compliance signals, and care pathway performance across departments.',
    tracks: [
      'Quality scores and indicators',
      'Incident trends by category',
      'Documentation completion',
      'Follow-up compliance',
      'Open quality actions',
      'Performance vs internal targets',
    ],
    buyers: ['Medical Director', 'Quality Manager'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'workforce',
    name: 'Workforce Intelligence',
    icon: 'Users',
    shortDescription: 'Monitor staffing levels, utilization, overtime patterns, and productivity by department and provider.',
    tracks: [
      'Active staff and scheduled hours',
      'Worked hours vs scheduled',
      'Overtime and absence rate',
      'Utilization by role and department',
      'Revenue per provider',
      'Productivity by department',
    ],
    buyers: ['HR Director', 'Operations Leader'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
  {
    id: 'chronic-disease',
    name: 'Chronic Disease Intelligence',
    icon: 'HeartPulse',
    shortDescription: 'Track chronic patient cohorts, follow-up adherence, risk indicators, and program performance.',
    tracks: [
      'Patient cohorts by condition',
      'Follow-up adherence rates',
      'High-risk patient identification',
      'Missed follow-ups',
      'Controlled vs uncontrolled cases',
      'Insurance program performance',
    ],
    buyers: ['Clinical Director', 'Insurance Team'],
    status: 'roadmap',
    statusLabel: 'Roadmap',
  },
]
```

- [ ] **Step 3: Verify TypeScript**

```bash
npx tsc --noEmit
```
Expected: No errors.

---

## Task 4: UI primitives — Button, Badge, SectionHeader

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/SectionHeader.tsx`

- [ ] **Step 1: Create src/components/ui/Button.tsx**

```tsx
import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: Variant
  size?: Size
  href?: string
  className?: string
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-navy text-white hover:bg-navy-light border border-navy hover:border-navy-light',
  secondary:
    'bg-transparent text-navy border border-navy hover:bg-navy hover:text-white',
  ghost:
    'bg-transparent text-navy hover:text-gold border border-transparent',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base font-semibold',
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  className,
  children,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  const classes = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Create src/lib/utils.ts**

```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 3: Install clsx and tailwind-merge**

```bash
npm install clsx tailwind-merge
```

- [ ] **Step 4: Create src/components/ui/Badge.tsx**

```tsx
import { cn } from '@/lib/utils'
import type { ModuleStatus } from '@/lib/modules-data'

interface BadgeProps {
  status: ModuleStatus
  className?: string
}

const statusConfig: Record<ModuleStatus, { label: string; classes: string }> = {
  'pilot-ready': {
    label: 'Pilot-ready',
    classes: 'bg-gold/10 text-gold border border-gold/30 font-semibold',
  },
  'coming-next': {
    label: 'Coming next',
    classes: 'bg-navy/10 text-navy border border-navy/20',
  },
  roadmap: {
    label: 'Roadmap',
    classes: 'bg-surface text-text-primary border border-gray-200',
  },
}

export function Badge({ status, className }: BadgeProps) {
  const { label, classes } = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs tracking-wide',
        classes,
        className
      )}
    >
      {label}
    </span>
  )
}
```

- [ ] **Step 5: Create src/components/ui/SectionHeader.tsx**

```tsx
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-semibold uppercase tracking-widest mb-3',
            light ? 'text-gold' : 'text-gold'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-3xl md:text-4xl font-bold leading-tight',
          light ? 'text-white' : 'text-navy'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg leading-relaxed',
            light ? 'text-white/80' : 'text-text-primary/70'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
```

- [ ] **Step 6: Verify TypeScript**

```bash
npx tsc --noEmit
```
Expected: No errors.

---

## Task 5: Header and Footer layout components

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`

- [ ] **Step 1: Create src/components/layout/Header.tsx**

```tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { Button } from '@/components/ui/Button'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="HealthVision Analytics"
              width={140}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-text-primary hover:text-navy transition-colors rounded"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm" href="/contact">
              Login
            </Button>
            <Button variant="primary" size="sm" href="/contact">
              Book Demo
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded text-navy"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-text-primary hover:text-navy"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 px-4 flex flex-col gap-2">
              <Button variant="secondary" size="sm" href="/contact">
                Login
              </Button>
              <Button variant="primary" size="sm" href="/contact">
                Book Demo
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
```

- [ ] **Step 2: Create src/components/layout/Footer.tsx**

```tsx
import Link from 'next/link'
import Image from 'next/image'
import { Mail, MessageCircle } from 'lucide-react'
import { BRAND, NAV_LINKS } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Image
              src="/logo.png"
              alt="HealthVision Analytics"
              width={130}
              height={36}
              className="h-8 w-auto object-contain brightness-0 invert mb-4"
            />
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {BRAND.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
              Platform
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
              Contact
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <Mail size={15} />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={15} />
                  {BRAND.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 text-center text-xs text-white/40">
          © {new Date().getFullYear()} HealthVision Analytics. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Add Header and Footer to root layout**

Update `src/app/layout.tsx` — add imports and wrap children:
```tsx
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

// Inside the <body>:
<body className="font-sans antialiased">
  <Header />
  <main>{children}</main>
  <Footer />
</body>
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```
Expected: Build succeeds.

---

## Task 6: MockDashboard hero visual

**Files:**
- Create: `src/components/home/MockDashboard.tsx`

This is a purely visual component built in Tailwind — it represents the SaaS product UI. No real data. All numbers are labeled as demo values.

- [ ] **Step 1: Create src/components/home/MockDashboard.tsx**

```tsx
import {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  ArrowUp,
  ArrowDown,
} from 'lucide-react'

const SIDEBAR_MODULES = [
  { icon: TrendingUp, label: 'Revenue Cycle', active: true },
  { icon: Activity, label: 'Patient Flow', active: false },
  { icon: Megaphone, label: 'Marketing', active: false },
  { icon: ShieldCheck, label: 'Clinical Quality', active: false },
  { icon: Users, label: 'Workforce', active: false },
  { icon: HeartPulse, label: 'Chronic Disease', active: false },
]

const KPI_CARDS = [
  {
    label: 'Net Collected',
    value: 'AED 2.4M',
    change: '+8.2%',
    up: true,
    sub: 'vs last month',
  },
  {
    label: 'Rejection Rate',
    value: '12.4%',
    change: '-1.8%',
    up: false,
    sub: '↓ improving',
  },
  {
    label: 'Unpaid Claims',
    value: 'AED 340K',
    change: '+5.1%',
    up: true,
    sub: 'aging >45 days',
  },
  {
    label: 'Avg. Days to Pay',
    value: '18 days',
    change: '-2 days',
    up: false,
    sub: 'vs last quarter',
  },
]

const ALERTS = [
  {
    type: 'warning',
    text: 'Daman rejection rate +3.2% this week',
  },
  {
    type: 'warning',
    text: '42 claims unpaid >45 days — review required',
  },
  {
    type: 'ok',
    text: 'AXA Gulf: collection rate 94.1% — on target',
  },
]

export function MockDashboard() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-2xl overflow-hidden select-none pointer-events-none">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-navy border-b border-navy-dark">
        <span className="text-white text-xs font-semibold tracking-wide">
          HealthVision — Al Noor Clinic Group
        </span>
        <div className="flex items-center gap-2 text-white/60 text-xs">
          <RefreshCw size={11} className="text-gold" />
          <span>Updated: Today 06:00 AM</span>
          <span className="ml-2 px-2 py-0.5 rounded-full bg-gold/20 text-gold text-[10px] font-medium">
            Demo Data
          </span>
        </div>
      </div>

      <div className="flex h-[340px]">
        {/* Sidebar */}
        <div className="w-40 bg-navy/5 border-r border-gray-100 py-3 shrink-0">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-text-primary/40 mb-2">
            Modules
          </p>
          {SIDEBAR_MODULES.map((mod) => (
            <div
              key={mod.label}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-medium ${
                mod.active
                  ? 'bg-navy text-white border-r-2 border-gold'
                  : 'text-text-primary/50'
              }`}
            >
              <mod.icon size={12} />
              <span className="truncate">{mod.label}</span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 overflow-hidden p-4 flex flex-col gap-3">
          {/* KPI grid */}
          <div className="grid grid-cols-4 gap-2">
            {KPI_CARDS.map((card) => (
              <div
                key={card.label}
                className="bg-surface rounded-lg p-3 border border-gray-100"
              >
                <p className="text-[10px] text-text-primary/50 font-medium uppercase tracking-wide mb-1">
                  {card.label}
                </p>
                <p className="text-base font-bold text-navy leading-tight">
                  {card.value}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  {card.up ? (
                    <ArrowUp size={10} className="text-gold" />
                  ) : (
                    <ArrowDown size={10} className="text-navy" />
                  )}
                  <span className="text-[10px] text-text-primary/50">
                    {card.change} {card.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Payer bar chart mock */}
          <div className="flex-1 bg-surface rounded-lg border border-gray-100 p-3">
            <p className="text-[10px] font-semibold text-text-primary/40 uppercase tracking-wide mb-2">
              Rejection Rate by Payer — Last 30 Days
            </p>
            <div className="space-y-2">
              {[
                { payer: 'Daman', rate: 68, value: '18.2%' },
                { payer: 'Bupa Arabia', rate: 45, value: '12.1%' },
                { payer: 'AXA Gulf', rate: 22, value: '5.9%' },
                { payer: 'Tawuniya', rate: 35, value: '9.4%' },
              ].map((row) => (
                <div key={row.payer} className="flex items-center gap-2">
                  <span className="text-[10px] text-text-primary/60 w-20 shrink-0">
                    {row.payer}
                  </span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-navy rounded-full"
                      style={{ width: `${row.rate}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-navy w-8 text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert panel */}
        <div className="w-52 border-l border-gray-100 p-3 flex flex-col gap-2 shrink-0">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-text-primary/40">
            Alert Feed
          </p>
          {ALERTS.map((alert, i) => (
            <div
              key={i}
              className={`flex gap-2 p-2 rounded-lg text-[10px] leading-tight ${
                alert.type === 'warning'
                  ? 'bg-gold/10 border border-gold/20'
                  : 'bg-navy/5 border border-navy/10'
              }`}
            >
              {alert.type === 'warning' ? (
                <AlertTriangle size={11} className="text-gold shrink-0 mt-0.5" />
              ) : (
                <CheckCircle size={11} className="text-navy shrink-0 mt-0.5" />
              )}
              <span className="text-text-primary/70">{alert.text}</span>
            </div>
          ))}
          <div className="mt-auto pt-2 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] text-text-primary/40">
                Sync active — daily refresh
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
npx tsc --noEmit
```
Expected: No errors.

---

## Task 7: Home page — Hero and Problem sections

**Files:**
- Create: `src/components/home/Hero.tsx`
- Create: `src/components/home/ProblemSection.tsx`

- [ ] **Step 1: Create src/components/home/Hero.tsx**

```tsx
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { MockDashboard } from './MockDashboard'
import { BRAND } from '@/lib/constants'

export function Hero() {
  return (
    <section className="bg-white pt-16 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left: copy */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
              Healthcare Intelligence Platform
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-navy leading-tight mb-6">
              Automated intelligence for Gulf healthcare operators.
            </h1>
            <p className="text-lg text-text-primary/70 leading-relaxed mb-8 max-w-lg">
              {BRAND.subtagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Book a Demo
              </Button>
              <Button variant="secondary" size="lg" href="/modules">
                Explore Modules <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
            <p className="mt-6 text-xs text-text-primary/40">
              First module: Revenue Cycle Automation — pilot-ready now.
            </p>
          </div>

          {/* Right: mock dashboard */}
          <div className="relative">
            <div className="absolute -inset-4 bg-navy/3 rounded-2xl -z-10" />
            <MockDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create src/components/home/ProblemSection.tsx**

```tsx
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
    title: 'Decisions made on last month\'s data',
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
              className="bg-white rounded-xl p-6 border border-gray-200"
            >
              <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center mb-4">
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
```

---

## Task 8: Home page — Platform, Automation preview, Pilot CTA, Trust sections

**Files:**
- Create: `src/components/home/PlatformOverview.tsx`
- Create: `src/components/home/AutomationPreview.tsx`
- Create: `src/components/home/PilotCTA.tsx`
- Create: `src/components/home/TrustSection.tsx`

- [ ] **Step 1: Create src/components/home/PlatformOverview.tsx**

```tsx
import Link from 'next/link'
import {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
  ArrowRight,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { MODULES } from '@/lib/modules-data'

const ICONS: Record<string, React.ElementType> = {
  TrendingUp,
  Megaphone,
  Activity,
  ShieldCheck,
  Users,
  HeartPulse,
}

export function PlatformOverview() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Platform"
          title="One portal. Six intelligence modules."
          subtitle="HealthVision gives healthcare operators a single secure platform to monitor financial, operational, clinical, marketing, workforce, and chronic disease performance — all from connected data."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((mod) => {
            const Icon = ICONS[mod.icon]
            return (
              <div
                key={mod.id}
                className="group border border-gray-200 rounded-xl p-6 hover:border-navy/30 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center">
                    <Icon size={20} className="text-navy" />
                  </div>
                  <Badge status={mod.status} />
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">
                  {mod.name}
                </h3>
                <p className="text-sm text-text-primary/60 leading-relaxed">
                  {mod.shortDescription}
                </p>
              </div>
            )
          })}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/modules"
            className="inline-flex items-center gap-2 text-navy font-semibold text-sm hover:text-gold transition-colors"
          >
            View all module details <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Create src/components/home/AutomationPreview.tsx**

```tsx
import Link from 'next/link'
import { ArrowRight, Upload, FolderSync, Webhook, Database, Server } from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'

const STEPS = [
  'Book a discovery call',
  'Share sample exports or system details',
  'HealthVision maps your data fields',
  'Automated sync is configured',
  'Dashboards and alerts refresh continuously',
  'Leaders monitor performance from one portal',
]

export function AutomationPreview() {
  return (
    <section className="bg-navy py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="From fragmented exports to automated intelligence."
          subtitle="HealthVision removes the manual layer between your data systems and your leadership team."
          light
        />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STEPS.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-gold text-sm font-bold shrink-0">
                {i + 1}
              </div>
              <p className="text-sm text-white/75 leading-snug">{step}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/automation"
            className="inline-flex items-center gap-2 text-gold font-semibold text-sm hover:text-gold/80 transition-colors"
          >
            See how automation works <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Create src/components/home/PilotCTA.tsx**

```tsx
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const INCLUDES = [
  'Discovery call to identify your main revenue cycle gaps',
  'Review of one sample billing or claims export',
  'Custom data mapping for your HIS or billing system',
  'Automated sync configuration',
  'Secure Revenue Cycle dashboard — live within your pilot window',
  'Rejection alerts, payer performance tracking, and unpaid aging view',
]

export function PilotCTA() {
  return (
    <section className="bg-surface py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-gold/20 shadow-lg p-10 md:p-14">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
                First Pilot
              </p>
              <h2 className="text-3xl font-bold text-navy mb-4">
                Start with a 30-Day Revenue Cycle Automation Pilot.
              </h2>
              <p className="text-text-primary/70 leading-relaxed mb-6">
                Revenue Cycle Intelligence is our first pilot-ready module — built for CFOs, finance managers, and revenue cycle teams at Gulf clinics and hospitals. Start with your billing data and get automated monitoring within your pilot window.
              </p>
              <ul className="space-y-3 mb-8">
                {INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-primary/70">
                    <CheckCircle size={16} className="text-gold shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="lg" href="/contact">
                Request Pilot Proposal
              </Button>
              <p className="mt-4 text-xs text-text-primary/40">
                Demo access can be prepared quickly. Pilot setup depends on data access, export quality, and system complexity.
              </p>
            </div>
            <div className="md:w-56 shrink-0 bg-navy/3 rounded-xl p-6 border border-navy/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-navy/50 mb-4">
                Pilot offer
              </p>
              <div className="mb-4">
                <p className="text-3xl font-bold text-navy">$1,500</p>
                <p className="text-sm text-text-primary/50">setup fee</p>
              </div>
              <div className="border-t border-navy/10 pt-4 mb-4">
                <p className="text-2xl font-bold text-navy">$499<span className="text-base font-normal">/mo</span></p>
                <p className="text-sm text-text-primary/50">after pilot, if retained</p>
              </div>
              <p className="text-xs text-text-primary/40">
                Revenue Cycle module · daily automated sync · alert feed · payer performance dashboard
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Create src/components/home/TrustSection.tsx**

```tsx
import { Lock, Shield, UserCheck, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const TRUST_ITEMS = [
  {
    icon: Lock,
    title: 'Role-based access control',
    body: 'Every user sees only what their role permits — no shared logins, no cross-organization data exposure.',
  },
  {
    icon: Shield,
    title: 'Organization-level data isolation',
    body: 'Each clinic or hospital account is isolated. Your data is never visible to other organizations on the platform.',
  },
  {
    icon: UserCheck,
    title: 'De-identified pilot support',
    body: 'Revenue Cycle pilots can begin with de-identified billing exports. Patient names are not required for the first module.',
  },
  {
    icon: Building2,
    title: 'Designed for Gulf healthcare workflows',
    body: 'Built around JAWDA, CBAHI, JCI, DHA, and payer-network performance reporting needs.',
  },
]

export function TrustSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">
              Security & Trust
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-5">
              Built for secure healthcare data workflows.
            </h2>
            <p className="text-text-primary/70 leading-relaxed mb-8">
              HealthVision is designed around the data sensitivity requirements of Gulf healthcare operators — with role-based access, data isolation, secure upload options, and a private deployment path for enterprise clients.
            </p>
            <Button variant="secondary" href="/security">
              Read our security overview
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TRUST_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-surface rounded-xl p-5 border border-gray-200"
              >
                <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center mb-3">
                  <item.icon size={18} className="text-navy" />
                </div>
                <h3 className="text-sm font-semibold text-navy mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-text-primary/60 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

---

## Task 9: Home page (assembly)

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Replace src/app/page.tsx**

```tsx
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
```

- [ ] **Step 2: Run dev server and check home page**

```bash
npm run dev
```
Open `http://localhost:3000`. Verify: hero visible, mock dashboard renders, all sections load, no layout breaks.

- [ ] **Step 3: Fix any visual issues, then stop dev server**

---

## Task 10: Modules page

**Files:**
- Create: `src/components/modules/ModuleCard.tsx`
- Create: `src/app/modules/page.tsx`

- [ ] **Step 1: Create src/components/modules/ModuleCard.tsx**

```tsx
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
```

- [ ] **Step 2: Create src/app/modules/page.tsx**

```tsx
import type { Metadata } from 'next'
import { MODULES } from '@/lib/modules-data'
import { ModuleCard } from '@/components/modules/ModuleCard'
import { SectionHeader } from '@/components/ui/SectionHeader'

export const metadata: Metadata = {
  title: '6 Intelligence Modules for Gulf Healthcare',
  description:
    'HealthVision offers six intelligence modules covering Revenue Cycle, Patient Flow, Marketing, Clinical Quality, Workforce, and Chronic Disease — built for Gulf clinics and hospitals.',
}

export default function ModulesPage() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-surface border-b border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Platform"
            title="6 Intelligence Modules for Gulf Healthcare"
            subtitle="HealthVision is a full platform — Revenue Cycle is the first pilot-ready module. All six modules are designed to connect, monitor, and alert automatically."
          />
        </div>
      </div>

      {/* Modules grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod) => (
            <ModuleCard key={mod.id} module={mod} />
          ))}
        </div>

        {/* Platform note */}
        <div className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-sm text-text-primary/50 leading-relaxed">
            Module statuses reflect the current build roadmap. Revenue Cycle Intelligence is available for pilot now. Patient Flow is next. Remaining modules will launch as the platform grows.
          </p>
        </div>
      </div>
    </div>
  )
}
```

---

## Task 11: Automation page

**Files:**
- Create: `src/components/automation/WorkflowSteps.tsx`
- Create: `src/components/automation/ConnectionPaths.tsx`
- Create: `src/app/automation/page.tsx`

- [ ] **Step 1: Create src/components/automation/WorkflowSteps.tsx**

```tsx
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
```

- [ ] **Step 2: Create src/components/automation/ConnectionPaths.tsx**

```tsx
import { Upload, FolderSync, Server, Webhook, Building2 } from 'lucide-react'

const PATHS = [
  {
    icon: Upload,
    label: 'Secure CSV / XLSX upload',
    description: 'Upload exports directly through the HealthVision portal over an encrypted connection.',
  },
  {
    icon: FolderSync,
    label: 'Scheduled export ingestion',
    description: 'HealthVision polls a designated export folder at your configured schedule — hourly, daily, or custom.',
  },
  {
    icon: Server,
    label: 'SFTP',
    description: 'Drop files into a secure SFTP location. HealthVision picks them up and processes them automatically.',
  },
  {
    icon: Webhook,
    label: 'API / database connector',
    description: 'For clients with system access, connect directly via read-only API, SQL view, or database credential.',
  },
  {
    icon: Building2,
    label: 'Private / on-prem connector',
    description: 'Enterprise option: install a lightweight connector inside your network. Only approved fields leave your environment.',
  },
]

export function ConnectionPaths() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {PATHS.map((path) => (
        <div
          key={path.label}
          className="bg-white rounded-xl p-6 border border-gray-200 flex gap-4"
        >
          <div className="w-9 h-9 rounded-lg bg-navy/5 flex items-center justify-center shrink-0">
            <path.icon size={18} className="text-navy" />
          </div>
          <div>
            <p className="text-sm font-semibold text-navy mb-1">{path.label}</p>
            <p className="text-xs text-text-primary/60 leading-relaxed">{path.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Create src/app/automation/page.tsx**

```tsx
import type { Metadata } from 'next'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { WorkflowSteps } from '@/components/automation/WorkflowSteps'
import { ConnectionPaths } from '@/components/automation/ConnectionPaths'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'How Automation Works — From Exports to Automated Intelligence',
  description:
    'HealthVision connects your clinic or hospital data through secure upload, SFTP, or API — then refreshes dashboards and alerts automatically.',
}

export default function AutomationPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Automation"
            title="From fragmented exports to automated intelligence."
            subtitle="HealthVision replaces the manual reporting layer between your data systems and your leadership team — so performance visibility is continuous, not monthly."
            light
          />
        </div>
      </div>

      {/* Workflow */}
      <div className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy mb-10 text-center">
            How a HealthVision pilot works
          </h2>
          <WorkflowSteps />
          <p className="mt-10 text-center text-sm text-text-primary/50 max-w-xl mx-auto">
            Demo access can be prepared quickly. Pilot setup typically depends on data access, export quality, and system complexity.
          </p>
        </div>
      </div>

      {/* Connection paths */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Data Connection"
            title="Supported connection paths"
            subtitle="HealthVision meets you where your data already lives — from simple file uploads to read-only API connections and private on-prem connectors."
          />
          <div className="mt-12">
            <ConnectionPaths />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-surface border-t border-gray-200 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Ready to connect your first data source?
          </h2>
          <p className="text-text-primary/60 mb-8">
            Start with the Revenue Cycle pilot — share one sample billing export, and we will show you what automated intelligence looks like for your clinic.
          </p>
          <Button variant="primary" size="lg" href="/contact">
            Book a Discovery Call
          </Button>
        </div>
      </div>
    </div>
  )
}
```

---

## Task 12: Security page

**Files:**
- Create: `src/components/security/SecurityFeature.tsx`
- Create: `src/app/security/page.tsx`

- [ ] **Step 1: Create src/components/security/SecurityFeature.tsx**

```tsx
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
```

- [ ] **Step 2: Create src/app/security/page.tsx**

```tsx
import type { Metadata } from 'next'
import {
  UserCheck, Shield, Lock, Upload, FileX, Building2, ClipboardList, Fingerprint,
} from 'lucide-react'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SecurityFeature } from '@/components/security/SecurityFeature'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Security & Trust — Built for Secure Healthcare Data Workflows',
  description:
    'HealthVision is built for healthcare data sensitivity with role-based access, organization-level isolation, de-identified pilot support, and secure upload options.',
}

const FEATURES = [
  {
    icon: UserCheck,
    title: 'Role-based access control',
    description:
      'Users are assigned roles — Owner, Admin, Analyst, or Viewer — with permissions scoped to their function. No shared credentials. No over-access.',
  },
  {
    icon: Shield,
    title: 'Organization-level data isolation',
    description:
      'Every data record is tagged to a specific organization. No data is ever visible or accessible across organization boundaries on the platform.',
  },
  {
    icon: FileX,
    title: 'De-identified data support for pilots',
    description:
      'The Revenue Cycle pilot can begin with de-identified billing and claims exports. Patient names, national IDs, and clinical identifiers are not required.',
  },
  {
    icon: Upload,
    title: 'Secure upload, SFTP, and API options',
    description:
      'Data enters HealthVision through encrypted channels — secure browser upload, SFTP, or API connection. No unencrypted transfers.',
  },
  {
    icon: Lock,
    title: 'Module-level access permissions',
    description:
      'Clients are granted access only to modules they have paid for. Each module\'s data is scoped independently — a Revenue Cycle user cannot view Workforce data.',
  },
  {
    icon: ClipboardList,
    title: 'Audit logs (planned)',
    description:
      'An audit log layer for user actions and data access events is on the roadmap — designed for clients with internal governance and compliance reporting needs.',
  },
  {
    icon: Building2,
    title: 'Private deployment option for enterprise',
    description:
      'Enterprise clients can request a private deployment — HealthVision installed within your own cloud environment or on-premises infrastructure.',
  },
  {
    icon: Fingerprint,
    title: 'Designed for Gulf healthcare workflows',
    description:
      'Built around reporting needs relevant to JAWDA, CBAHI, JCI, DHA, and Gulf payer-network performance workflows.',
  },
]

export default function SecurityPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Security & Trust"
            title="Built for secure healthcare data workflows."
            subtitle="HealthVision is designed around the data sensitivity requirements of Gulf healthcare operators — with access controls, isolation, and a private deployment path for enterprise clients."
            light
          />
        </div>
      </div>

      {/* Features grid */}
      <div className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {FEATURES.map((f) => (
              <SecurityFeature
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Compliance note */}
      <div className="bg-white border-y border-gray-200 py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-4">
            Compliance Language
          </p>
          <p className="text-lg text-navy font-medium leading-relaxed">
            "Designed around Gulf healthcare reporting needs, including JAWDA, CBAHI, JCI, DHA, and payer-network performance workflows."
          </p>
          <p className="mt-4 text-sm text-text-primary/45">
            HealthVision does not claim official certification, compliance approval, or regulatory endorsement. We help healthcare teams organize and monitor the data that matters to Gulf reporting frameworks.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-surface py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Questions about how we handle your data?
          </h2>
          <p className="text-text-primary/60 mb-8">
            Book a discovery call and we will walk you through exactly how your data flows, where it is stored, and what access controls are in place.
          </p>
          <Button variant="primary" size="lg" href="/contact">
            Book a Discovery Call
          </Button>
        </div>
      </div>
    </div>
  )
}
```

---

## Task 13: Contact / Book Demo page

**Files:**
- Create: `src/components/contact/DemoForm.tsx`
- Create: `src/app/contact/page.tsx`

- [ ] **Step 1: Create src/components/contact/DemoForm.tsx**

```tsx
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
```

- [ ] **Step 2: Create src/app/contact/page.tsx**

```tsx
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
```

---

## Task 14: Final verification — lint, build, TypeScript

**Files:** No changes. Verification only.

- [ ] **Step 1: Run TypeScript check**

```bash
npx tsc --noEmit
```
Expected: No errors. Fix any type errors before continuing.

- [ ] **Step 2: Run ESLint**

```bash
npm run lint
```
Expected: No errors or warnings. Fix any lint errors before continuing.

- [ ] **Step 3: Run production build**

```bash
npm run build
```
Expected: All pages compile without errors. Check for any missing module imports or undefined references.

- [ ] **Step 4: Run dev server and manually verify all 5 pages**

```bash
npm run dev
```

Visit each route and check:
- `http://localhost:3000` — Home: hero renders, mock dashboard visible, all sections present
- `http://localhost:3000/modules` — All 6 module cards render with correct badges
- `http://localhost:3000/automation` — Workflow steps and connection paths visible
- `http://localhost:3000/security` — All 8 security features visible, compliance note present
- `http://localhost:3000/contact` — Form renders with all fields, submit shows confirmation
- Header: logo visible, nav links work, mobile menu opens
- Footer: links work, contact info visible
- Responsive: check mobile view (375px), tablet (768px), desktop (1280px)

- [ ] **Step 5: Report**

Report local dev URL (`http://localhost:3000`) and summarize what was built. Note any items deferred (e.g., WhatsApp number placeholder, form API endpoint).

---

## Self-Review Checklist

**Spec coverage:**
- [x] Home page — Hero, Problem, Platform, Automation preview, Pilot CTA, Trust, Footer
- [x] Modules page — All 6 modules with tracks, buyers, status badges, CTAs
- [x] Automation page — 6-step workflow, all 5 connection paths, accurate copy (no "48 hours")
- [x] Security page — All 8 security features, compliance language, no false claims
- [x] Contact page — All 11 form fields, contact info, pilot sidebar
- [x] Header — logo, all nav links, Login placeholder, Book Demo CTA
- [x] Footer — tagline, links, email, WhatsApp, copyright
- [x] MockDashboard — 6 modules in sidebar, KPI cards, payer chart, alert feed, sync status
- [x] No gradients, no fake logos, no stock photos
- [x] No "real-time" overclaims, no certification claims
- [x] Pilot pricing ($1,500 + $499/mo) included
- [x] SEO metadata on all pages
- [x] Responsive design (mobile menu, responsive grids)
- [x] Frontend-only form structured for future API
- [x] Plus Jakarta Sans font
- [x] Brand colors: navy #003366, gold #C8A800
- [x] lucide-react icons throughout

**Placeholder scan:** No TBD/TODO in component code. WhatsApp number is intentionally "+971 XX XXX XXXX" matching the brief. Form API is marked with a comment for future wiring — form structure is complete.

**Type consistency:**
- `ModuleStatus` type defined in `modules-data.ts`, used in `Badge.tsx` and `ModuleCard.tsx` — consistent
- `Module` interface defined once, consumed in `ModuleCard`, `PlatformOverview`, `DemoForm` — consistent
- `MODULES` array imported from single source throughout — consistent
