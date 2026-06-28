'use client'

import React, { useId } from 'react'
import { cn } from '@/lib/utils'

// Base64-inlined WebP displacement map (16x16 noise texture)
const DISPLACEMENT_MAP_B64 =
  'data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoQABAAAkA4JZACdAEO/gHOAAD++f/////7n/////9T////8AAAAAA='

interface GlassButtonProps {
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  id?: string
}

const sizeMap = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export function GlassButton({
  children,
  size = 'md',
  onClick,
  className,
  type = 'button',
  disabled,
  id,
}: GlassButtonProps) {
  const filterId = useId().replace(/:/g, '')

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative group overflow-hidden rounded-full font-sans font-medium',
        'transition-all duration-300 ease-out',
        'hover:scale-[1.02] active:scale-[0.98]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        sizeMap[size],
        className
      )}
      style={{
        background: 'rgba(255,255,255,0.10)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.20)',
        boxShadow:
          '0 0 0 1px rgba(255,255,255,0.06) inset, 0 4px 24px rgba(0,0,0,0.28), 0 0 32px rgba(255,190,90,0.08)',
        color: '#FBF5F1',
        letterSpacing: '0.04em',
      }}
    >
      {/* SVG displacement map filter */}
      <svg aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id={`displacement-${filterId}`}>
            <feImage
              href={DISPLACEMENT_MAP_B64}
              result="map"
              x="0"
              y="0"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Top sheen */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Hover glow */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(255,200,100,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Label */}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
