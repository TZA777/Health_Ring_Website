'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { ArrowRight } from 'lucide-react'

export default function BuyNow() {
  return (
    <section
      id="buy"
      className="relative flex flex-col items-center justify-between h-screen px-6 md:px-10 py-24"
    >
      {/* Top: headline */}
      <div className="flex flex-col items-center text-center gap-4 pt-8">
        <span
          className="cta-pill px-3 py-1.5 rounded-full"
          style={{
            background: 'rgba(240,168,88,0.1)',
            color: '#F0A858',
            border: '1px solid rgba(240,168,88,0.22)',
          }}
        >
          Pre-order now
        </span>
        <h2
          className="display-1 text-dawn-50"
          style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
        >
          Quietly extraordinary.
        </h2>
        <p className="text-dawn-200/60 max-w-md leading-relaxed">
          One ring. Seven days of battery. A lifetime of insight into the body
          you carry every day.
        </p>
      </div>

      {/* Middle: 3D ring pocket (empty - ring sits here via fixed canvas at x=0) */}
      <div className="flex-1 flex items-center justify-center w-full" style={{ minHeight: '240px' }}>
        {/* Ring rendered by ScrollScene at POSES.buy = { px:0, py:-0.12, scale:BASE*0.85 } */}
      </div>

      {/* Bottom: price pill + CTA */}
      <div className="flex flex-col items-center gap-4 pb-6">
        {/* Price + Buy pill */}
        <LiquidGlassCard
          borderRadius="999px"
          blurIntensity="md"
          glowIntensity="sm"
          className="flex items-center overflow-hidden"
        >
          <div
            className="flex items-center px-8 py-4"
            style={{ borderRight: '1px solid rgba(255,255,255,0.10)' }}
          >
            <span
              className="display-1 text-3xl text-dawn-50"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              $349
            </span>
          </div>
          <button
            id="buy-now-cta"
            className="flex items-center gap-2 px-8 py-4 text-dawn-50 text-sm font-medium tracking-wide transition-all hover:bg-white/5"
          >
            Buy AURA <ArrowRight className="w-4 h-4" />
          </button>
        </LiquidGlassCard>

        {/* Trust line */}
        <p className="text-[11px] tracking-[0.18em] text-dawn-300/40 uppercase flex items-center gap-3">
          <span>Free shipping</span>
          <span className="w-px h-3 bg-white/15" />
          <span>30-day trial</span>
          <span className="w-px h-3 bg-white/15" />
          <span>2-year warranty</span>
        </p>
      </div>
    </section>
  )
}
