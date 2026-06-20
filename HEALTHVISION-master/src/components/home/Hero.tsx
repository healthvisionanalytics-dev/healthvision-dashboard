'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { LampContainer } from '@/components/ui/lamp'
import { MockDashboard } from './MockDashboard'
import { BRAND } from '@/lib/constants'

export function Hero() {
  return (
    <LampContainer className="pt-24 pb-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.55, ease: [0.2, 0, 0, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-7"
          style={{
            borderColor: 'rgba(200,168,0,0.32)',
            backgroundColor: 'rgba(200,168,0,0.09)',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse"
            style={{ backgroundColor: '#C8A800' }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: '#C8A800' }}
          >
            Healthcare Intelligence Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.7, ease: [0.2, 0, 0, 1] }}
          className="text-4xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.08] tracking-tight max-w-4xl mb-7"
          style={{
            background:
              'linear-gradient(to bottom, #ffffff 40%, rgba(255,255,255,0.36))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Automated intelligence for Gulf healthcare operators.
        </motion.h1>

        {/* Subtagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.76, duration: 0.6, ease: [0.2, 0, 0, 1] }}
          className="max-w-lg text-base md:text-lg leading-relaxed mb-10"
          style={{ color: 'rgba(255,255,255,0.48)' }}
        >
          {BRAND.subtagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.88, duration: 0.5, ease: [0.2, 0, 0, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 mb-5"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-200 hover:brightness-110 hover:scale-105 active:scale-100"
            style={{
              backgroundColor: '#C8A800',
              color: '#001529',
              boxShadow:
                '0 0 32px rgba(200,168,0,0.5), 0 4px 20px rgba(200,168,0,0.3)',
            }}
          >
            Book a Demo
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/modules"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:bg-white/10"
            style={{
              color: 'rgba(255,255,255,0.8)',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            Explore Modules
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        {/* Pilot note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.5 }}
          className="text-xs flex items-center gap-2 mb-16"
          style={{ color: 'rgba(255,255,255,0.28)' }}
        >
          <span
            className="w-1 h-1 rounded-full inline-block"
            style={{ backgroundColor: '#C8A800' }}
          />
          First module: Revenue Cycle Automation — pilot-ready now.
        </motion.p>

        {/* Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.9, ease: [0.2, 0, 0, 1] }}
          className="w-full"
          style={{
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow:
              '0 0 0 1px rgba(200,168,0,0.18), 0 0 64px rgba(200,168,0,0.1), 0 32px 80px rgba(0,0,0,0.7)',
          }}
        >
          <MockDashboard />
        </motion.div>

      </div>
    </LampContainer>
  )
}
