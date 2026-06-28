'use client'

import React, { useId } from 'react'
import { cn } from '@/lib/utils'

type BlurIntensity = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type ShadowIntensity = 'xs' | 'sm' | 'md' | 'lg'
type GlowIntensity = 'xs' | 'sm' | 'md'

interface LiquidGlassCardProps {
  children?: React.ReactNode
  className?: string
  blurIntensity?: BlurIntensity
  shadowIntensity?: ShadowIntensity
  glowIntensity?: GlowIntensity
  borderRadius?: string
  style?: React.CSSProperties
  onClick?: () => void
}

const blurMap: Record<BlurIntensity, string> = {
  xs: '4px',
  sm: '8px',
  md: '14px',
  lg: '20px',
  xl: '32px',
}

const shadowMap: Record<ShadowIntensity, string> = {
  xs: '0 2px 8px rgba(0,0,0,0.15)',
  sm: '0 4px 16px rgba(0,0,0,0.22)',
  md: '0 8px 32px rgba(0,0,0,0.32)',
  lg: '0 16px 56px rgba(0,0,0,0.48)',
}

const glowMap: Record<GlowIntensity, string> = {
  xs: '0 0 24px rgba(255,200,120,0.06)',
  sm: '0 0 40px rgba(255,200,120,0.10)',
  md: '0 0 70px rgba(255,200,120,0.16)',
}

export function LiquidGlassCard({
  children,
  className,
  blurIntensity = 'md',
  shadowIntensity = 'md',
  glowIntensity,
  borderRadius = '20px',
  style,
  onClick,
}: LiquidGlassCardProps) {
  const filterId = useId().replace(/:/g, '')

  const blur = blurMap[blurIntensity]
  const shadow = shadowMap[shadowIntensity]
  const glow = glowIntensity ? glowMap[glowIntensity] : undefined

  const combinedBoxShadow = [shadow, glow].filter(Boolean).join(', ')

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{
        borderRadius,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: `blur(${blur})`,
        WebkitBackdropFilter: `blur(${blur})`,
        border: '1px solid rgba(255,255,255,0.12)',
        boxShadow: combinedBoxShadow,
        ...style,
      }}
      onClick={onClick}
    >
      {/* SVG turbulence filter for liquid glass displacement */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.55,
        }}
      >
        <defs>
          <filter id={`turbulence-${filterId}`} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65 0.75"
              numOctaves="3"
              seed="2"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.04 0"
              in="noise"
              result="tinted"
            />
            <feComposite in="tinted" in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>
        <rect
          width="100%"
          height="100%"
          filter={`url(#turbulence-${filterId})`}
          fill="transparent"
          rx={parseInt(borderRadius) || 20}
        />
      </svg>

      {/* Top highlight */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '12%',
          right: '12%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
          zIndex: 1,
        }}
      />

      {/* Left edge highlight */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '10%',
          bottom: '10%',
          left: 0,
          width: '1px',
          background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.18), transparent)',
          zIndex: 1,
        }}
      />

      {/* Inner glow overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 30% 0%, rgba(255,255,255,0.08) 0%, transparent 60%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, height: '100%' }}>
        {children}
      </div>
    </div>
  )
}
