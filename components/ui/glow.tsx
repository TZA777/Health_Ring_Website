'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface GlowProps {
  className?: string
  color?: string
  size?: number
  opacity?: number
}

export function Glow({ className, color = 'hsl(35,85%,65%)', size = 400, opacity = 0.15 }: GlowProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity,
        filter: 'blur(40px)',
        transform: 'translate(-50%, -50%)',
      }}
    />
  )
}
