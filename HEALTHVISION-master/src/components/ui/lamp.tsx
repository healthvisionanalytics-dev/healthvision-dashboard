'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

function LampBeams() {
  return (
    <div
      className="absolute inset-x-0 top-0 pointer-events-none overflow-hidden"
      style={{ height: '580px' }}
    >
      {/* Diffuse central radial glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 0,
          width: '900px',
          height: '580px',
          background:
            'radial-gradient(ellipse 55% 70% at 50% 0%, rgba(200,168,0,0.22) 0%, rgba(200,168,0,0.06) 55%, transparent 80%)',
        }}
      />

      {/* Left triangular beam */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 1.2, ease: [0.2, 0, 0, 1] }}
        className="absolute"
        style={{
          top: 0,
          right: '50%',
          width: '48%',
          height: '480px',
          background:
            'linear-gradient(to bottom left, rgba(200,168,0,0.32) 0%, transparent 68%)',
          clipPath: 'polygon(100% 0%, 0% 100%, 100% 100%)',
        }}
      />

      {/* Right triangular beam */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 1.2, ease: [0.2, 0, 0, 1] }}
        className="absolute"
        style={{
          top: 0,
          left: '50%',
          width: '48%',
          height: '480px',
          background:
            'linear-gradient(to bottom right, rgba(200,168,0,0.32) 0%, transparent 68%)',
          clipPath: 'polygon(0% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Beam source line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.2, 0, 0, 1] }}
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 0,
          width: '360px',
          height: '2px',
          background:
            'linear-gradient(to right, transparent 0%, #C8A800 28%, #C8A800 72%, transparent 100%)',
          boxShadow:
            '0 0 18px rgba(200,168,0,0.9), 0 0 48px rgba(200,168,0,0.45)',
        }}
      />

      {/* Source orb bloom */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: '-32px',
          width: '200px',
          height: '88px',
          background:
            'radial-gradient(ellipse at center, rgba(200,168,0,0.72) 0%, transparent 70%)',
          filter: 'blur(14px)',
        }}
      />
    </div>
  )
}

export function LampContainer({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ backgroundColor: '#001529' }}
    >
      <LampBeams />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
