'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface AnimatedShinyTextProps {
  children: React.ReactNode
  className?: string
  shimmerWidth?: number
}

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
}: AnimatedShinyTextProps) {
  return (
    <span
      className={cn('animate-shiny-text bg-clip-text', className)}
      style={
        {
          '--shiny-width': `${shimmerWidth}px`,
          backgroundImage: `linear-gradient(
            90deg,
            currentColor calc(var(--shiny-width) * -1),
            rgba(255,255,255,0.85) 0,
            currentColor var(--shiny-width)
          )`,
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
        } as React.CSSProperties
      }
    >
      {children}
    </span>
  )
}
