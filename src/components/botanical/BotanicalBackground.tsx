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
      className={cn('relative w-full overflow-hidden', className)}
      style={{
        background:
          intensity === 'calm'
            ? 'linear-gradient(180deg, #FFF9EF 0%, #F8F2E7 100%)'
            : 'linear-gradient(135deg, #FFF9EF 0%, #F8F2E7 48%, #E8EEDC 100%)',
      }}
    >
      {/* Layer 4: Soft radial sunlight & bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[560px] h-[560px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242,223,195,0.75) 0%, rgba(199,217,181,0.34) 48%, rgba(255,249,239,0) 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-8%] w-[440px] h-[440px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(199,217,181,0.55) 0%, rgba(242,223,195,0.22) 55%, rgba(255,249,239,0) 80%)',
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
