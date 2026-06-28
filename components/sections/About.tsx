'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 md:px-10"
      style={{ minHeight: '80vh' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-center">

        {/* Left: copy */}
        <div className="col-span-12 md:col-span-6 flex flex-col gap-8">
          {/* Eyebrow */}
          <span
            className="cta-pill px-3 py-1.5 rounded-full w-fit"
            style={{
              background: 'rgba(240,168,88,0.08)',
              color: '#F0A858',
              border: '1px solid rgba(240,168,88,0.2)',
            }}
          >
            Our story
          </span>

          <h2
            className="display-1 text-dawn-50"
            style={{ fontSize: 'clamp(36px, 4.5vw, 64px)' }}
          >
            Built for the body
            <br />
            <em>you actually live in.</em>
          </h2>

          <p className="text-dawn-200/65 leading-relaxed max-w-md text-base">
            We started AURA because the wearables industry kept selling noise.
            Pings, badges, streaks. We wanted the opposite: a single ring on your
            finger that quietly notices the things your body tells you, and only
            speaks when it matters.
          </p>

          {/* Founder signature */}
          <div className="flex items-center gap-4 pt-4">
            {/* Portrait placeholder */}
            <div
              className="w-14 h-14 rounded-full flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #2a3a2a 0%, #1a2a1a 100%)',
                border: '2px solid rgba(240,168,88,0.3)',
              }}
            />
            <div>
              <p
                className="display-2 text-dawn-50 text-lg italic"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Sana Okafor
              </p>
              <p className="text-xs tracking-[0.14em] text-dawn-300/50 uppercase">
                Co-founder, AURA
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 pt-2">
            {[
              { value: '50k+',  label: 'Active wearers' },
              { value: '94%',   label: 'Satisfaction' },
              { value: '7 days', label: 'Battery life' },
            ].map(stat => (
              <LiquidGlassCard key={stat.label} borderRadius="12px" className="p-4">
                <p className="display-1 text-dawn-50 text-2xl">{stat.value}</p>
                <p className="text-[10px] tracking-[0.12em] text-dawn-300/50 uppercase mt-1">
                  {stat.label}
                </p>
              </LiquidGlassCard>
            ))}
          </div>
        </div>

        {/* Right: 3D ring placeholder (the actual ring is in ScrollScene) */}
        <div className="col-span-12 md:col-span-6 hidden md:flex items-center justify-center">
          {/* Empty space reserved for the fixed 3D ring to appear at x=+2.8 */}
          <div style={{ height: '480px' }} />
        </div>
      </div>
    </section>
  )
}
