'use client'

import { ReactNode } from 'react'
import { FloatingLeaves } from './FloatingLeaves'
import { OrganicLightWaves } from './OrganicLightWaves'
import { cn } from '@/lib/utils'

interface BotanicalBackgroundProps {
  children: ReactNode
  intensity?: 'hero' | 'section' | 'calm'
  className?: string
}

export function BotanicalBackground({
  children,
  intensity = 'section',
  className,
}: BotanicalBackgroundProps) {
  return (
    <div
      className={cn('relative w-full overflow-hidden transition-colors duration-300', className)}
      style={{
        background:
          intensity === 'calm'
            ? 'var(--gradient-calm)'
            : intensity === 'hero'
            ? 'var(--gradient-hero)'
            : 'var(--gradient-section)',
      }}
    >
      {/* Layer 4: Soft radial sunlight & bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[560px] h-[560px] rounded-full opacity-75 blur-3xl transition-all duration-500"
        style={{
          background:
            'radial-gradient(circle, var(--glow-1) 0%, var(--glow-2) 50%, transparent 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-8%] w-[440px] h-[440px] rounded-full opacity-60 blur-3xl transition-all duration-500"
        style={{
          background:
            'radial-gradient(circle, var(--glow-2) 0%, var(--glow-1) 55%, transparent 80%)',
        }}
      />

      {intensity !== 'calm' && (
        <OrganicLightWaves subtle={intensity === 'section'} />
      )}

      <FloatingLeaves
        density={
          intensity === 'hero'
            ? 'hero'
            : intensity === 'section'
            ? 'section'
            : 'minimal'
        }
      />

      <div className="relative z-10 w-full">{children}</div>
    </div>
  )
}
