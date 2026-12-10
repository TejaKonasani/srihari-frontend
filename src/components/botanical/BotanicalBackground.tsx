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
      className={cn('relative overflow-hidden', className)}
      style={{
        background:
          intensity === 'calm'
            ? 'linear-gradient(180deg, #FFF9EF 0%, #F8F2E7 100%)'
            : 'linear-gradient(135deg, #FFF9EF 0%, #F8F2E7 55%, #E8EEDC 100%)',
      }}
    >
      {/* Layer 4: Soft radial sunlight & bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242,223,195,0.65) 0%, rgba(199,217,181,0.28) 50%, rgba(255,249,239,0) 75%)',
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
      <div className="relative z-10">{children}</div>
    </div>
  )
}
