'use client'

import React from 'react'
import { GlassButton } from '@/components/ui/glass-button'
import { ArrowRight } from 'lucide-react'

export default function PremiumBanner() {
  return (
    <section
      id="premium-banner"
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: '80vh' }}
    >
      {/* Dusk mountain background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 80%, rgba(201,80,20,0.25) 0%, transparent 55%),
            radial-gradient(ellipse at 20% 50%, rgba(80,60,100,0.3) 0%, transparent 50%),
            linear-gradient(180deg, #050708 0%, #0e0c10 30%, #1a0e0a 70%, #0a0505 100%)
          `,
        }}
      />

      {/* Horizon glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, rgba(200,80,20,0.18) 0%, transparent 100%)',
        }}
      />

      {/* Mountain silhouette SVG */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full opacity-60"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0,300 L0,200 L100,140 L200,180 L300,100 L450,160 L550,60 L650,120 L750,40 L850,120 L950,80 L1050,150 L1150,110 L1250,160 L1350,130 L1440,170 L1440,300 Z"
          fill="rgba(10,8,6,0.9)"
        />
        <path
          d="M0,300 L0,240 L120,200 L250,220 L380,160 L500,200 L620,140 L720,180 L820,130 L920,170 L1040,140 L1160,180 L1280,155 L1440,200 L1440,300 Z"
          fill="rgba(14,10,8,0.95)"
        />
      </svg>

      {/* Giant faint AURA wordmark */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span
          className="select-none pointer-events-none"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(80px, 18vw, 260px)',
            fontWeight: 900,
            letterSpacing: '0.12em',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.08)',
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          AURA
        </span>

        <div className="flex flex-col items-center gap-6 mt-8">
          <p
            className="display-2 text-dawn-200/70"
            style={{ fontSize: 'clamp(18px, 2vw, 26px)' }}
          >
            The ring for a quieter life.
          </p>
          <GlassButton id="premium-banner-cta" size="lg">
            Order AURA Ring 2 <ArrowRight className="w-4 h-4" />
          </GlassButton>
        </div>
      </div>
    </section>
  )
}
