'use client'

import React, { useId } from 'react'
import { cn } from '@/lib/utils'

interface DotPatternProps {
  className?: string
  size?: number
  gap?: number
  color?: string
  opacity?: number
}

export function DotPattern({
  className,
  size = 1.5,
  gap = 20,
  color = 'rgba(255,255,255,0.18)',
  opacity = 1,
}: DotPatternProps) {
  const patternId = useId().replace(/:/g, '')

  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={gap}
          height={gap}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={gap / 2} cy={gap / 2} r={size} fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}
