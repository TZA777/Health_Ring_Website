'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { Package, Zap, Cable, Ruler, ShieldCheck } from 'lucide-react'

const BOX_CONTENTS = [
  { icon: Package,     label: 'AURA Ring',         desc: 'Your primary device, titanium finish' },
  { icon: Zap,         label: 'Charging Dock',      desc: 'Wireless magnetic charging pad' },
  { icon: Cable,       label: 'USB-C Braided Cable',desc: '1.2m premium braided cable' },
  { icon: Ruler,       label: 'Sizing Kit',          desc: 'Set of 7 sizing rings' },
  { icon: ShieldCheck, label: '2-Year Warranty Card',desc: 'Full coverage, worldwide' },
]

export default function Unboxing() {
  return (
    <section
      id="unboxing"
      className="relative py-28 px-6 md:px-10"
      style={{ minHeight: '80vh' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-12 items-center">

        {/* Left: Box visual */}
        <div className="col-span-12 md:col-span-6">
          <LiquidGlassCard
            borderRadius="24px"
            blurIntensity="sm"
            shadowIntensity="lg"
            className="relative overflow-hidden"
            style={{ aspectRatio: '4/5' }}
          >
            {/* Linen box representation */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(160deg, #2a2520 0%, #1a1814 50%, #0e0d0b 100%)',
              }}
            />
            {/* Box texture lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 500">
              {[...Array(20)].map((_, i) => (
                <line key={i} x1="0" y1={i * 26} x2="400" y2={i * 26} stroke="white" strokeWidth="0.5" />
              ))}
            </svg>

            {/* Box front face */}
            <div className="absolute inset-8 flex flex-col items-center justify-center">
              <LiquidGlassCard borderRadius="16px" className="p-8 w-full" blurIntensity="xs">
                {/* AURA wordmark on box */}
                <p
                  className="text-center tracking-[0.28em] text-dawn-50/90 text-lg font-semibold"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  AURA
                </p>
                <p className="text-center tracking-[0.2em] text-dawn-300/40 text-[9px] mt-1 uppercase">
                  Ring 2 . Second Generation
                </p>

                {/* Ring silhouette */}
                <div className="flex items-center justify-center my-8">
                  <svg viewBox="0 0 100 100" width="80" height="80">
                    <circle cx="50" cy="50" r="38" stroke="#C9963A" strokeWidth="5" fill="none" opacity="0.8" />
                    <circle cx="50" cy="50" r="32" stroke="#E8D5A3" strokeWidth="2" fill="none" opacity="0.4" />
                    <circle cx="50" cy="12" r="4" fill="#F0A858" opacity="0.9" />
                  </svg>
                </div>

                <p className="text-center text-[10px] tracking-[0.16em] text-dawn-300/40 uppercase">
                  Wear quietly. Know deeply.
                </p>
              </LiquidGlassCard>
            </div>
          </LiquidGlassCard>
        </div>

        {/* Right: copy + what's in the box */}
        <div className="col-span-12 md:col-span-6 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span
              className="cta-pill px-3 py-1.5 rounded-full w-fit"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              Unboxing
            </span>
            <h2
              className="display-1 text-dawn-50"
              style={{ fontSize: 'clamp(32px, 4vw, 54px)' }}
            >
              In the box.
            </h2>
            <p className="text-dawn-200/55 leading-relaxed">
              Everything you need, nothing you do not. Thoughtfully packed in
              certified-recycled linen board.
            </p>
          </div>

          {/* Items list */}
          <div className="flex flex-col">
            {BOX_CONTENTS.map((item, i) => (
              <div
                key={item.label}
                className="flex items-center gap-5 py-5"
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.07)',
                  borderBottom: i === BOX_CONTENTS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(201,150,58,0.1)',
                    border: '1px solid rgba(201,150,58,0.2)',
                  }}
                >
                  <item.icon className="w-4 h-4 text-[#C9963A]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-dawn-100">{item.label}</p>
                  <p className="text-xs text-dawn-300/45 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
