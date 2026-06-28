'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

// Sparkline SVG path data for each metric
const SPARKLINES = [
  { id: 'hrv',      path: 'M0,30 C20,28 40,18 60,20 S100,8 120,12 S160,22 180,16 S220,5 240,10', viewBox: '0 0 240 40' },
  { id: 'sleep',    path: 'M0,35 C30,32 50,10 80,15 S130,28 160,20 S200,5 240,12',                viewBox: '0 0 240 40' },
  { id: 'recovery', path: 'M0,20 C40,28 70,10 100,14 S150,30 180,18 S210,8 240,16',               viewBox: '0 0 240 40' },
]

const SIGNAL_ROWS = [
  {
    tag: 'HRV',
    headline: 'Your body talks. We listen.',
    description:
      'Heart rate variability measures the beat-to-beat changes in your heart. The number tells you more about your stress and readiness than you might expect.',
    metric: '58ms',
    metricLabel: 'Avg. HRV',
    sparklineId: 'hrv',
    color: '#7DD3FC',
  },
  {
    tag: 'SLEEP',
    headline: 'Every night, decoded.',
    description:
      'Deep sleep, REM, light stages and awakenings mapped with precision. A single score greets you each morning.',
    metric: '94%',
    metricLabel: 'Sleep Quality',
    sparklineId: 'sleep',
    color: '#C9963A',
  },
  {
    tag: 'RECOVERY',
    headline: 'Know before you go.',
    description:
      'Recovery tells you whether today is a day to push or a day to protect. No guesswork. Just a number built from three nights of your own data.',
    metric: '87',
    metricLabel: 'Recovery Score',
    sparklineId: 'recovery',
    color: '#86EFAC',
  },
]

function InlineSVGSparkline({ id, color }: { id: string; color: string }) {
  const sparkline = SPARKLINES.find(s => s.id === id)
  if (!sparkline) return null

  return (
    <svg viewBox={sparkline.viewBox} className="w-full h-10" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d={sparkline.path}
        fill="none"
        stroke={`url(#grad-${id})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Animated dot along path */}
      <circle r="3" fill={color}>
        <animateMotion
          dur="4s"
          repeatCount="indefinite"
          path={sparkline.path}
        />
      </circle>
    </svg>
  )
}

export default function Benefits() {
  return (
    <section
      id="benefits"
      className="relative py-24 px-6 md:px-10"
      style={{ minHeight: '90vh' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col gap-4 mb-16">
          <span
            className="cta-pill px-3 py-1.5 rounded-full w-fit"
            style={{
              background: 'rgba(125,211,252,0.08)',
              color: '#7DD3FC',
              border: '1px solid rgba(125,211,252,0.2)',
            }}
          >
            What AURA measures
          </span>
          <h2
            className="display-1 text-dawn-50"
            style={{ fontSize: 'clamp(32px, 4vw, 58px)' }}
          >
            Three signals.
            <br />
            <em className="text-dawn-300">Infinite clarity.</em>
          </h2>
        </div>

        {/* Signal rows */}
        <div className="flex flex-col">
          {SIGNAL_ROWS.map((row, i) => (
            <div
              key={row.tag}
              className="grid grid-cols-12 gap-8 items-center py-12"
              style={{
                borderTop: '1px solid rgba(255,255,255,0.07)',
                borderBottom: i === SIGNAL_ROWS.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              }}
            >
              {/* Left: eyebrow + headline + description + sparkline */}
              <div className="col-span-12 md:col-span-7 flex flex-col gap-4">
                <span
                  className="cta-pill px-2 py-0.5 rounded w-fit"
                  style={{ color: row.color, borderBottom: `1px solid ${row.color}40`, letterSpacing: '0.2em' }}
                >
                  {row.tag}
                </span>
                <h3
                  className="display-2 text-dawn-50"
                  style={{ fontSize: 'clamp(26px, 3vw, 44px)' }}
                >
                  {row.headline}
                </h3>
                <p className="text-dawn-200/60 leading-relaxed max-w-lg">
                  {row.description}
                </p>
                <div className="mt-2 max-w-xs">
                  <InlineSVGSparkline id={row.sparklineId} color={row.color} />
                </div>
              </div>

              {/* Right: metric pill */}
              <div className="col-span-12 md:col-span-5 flex justify-end">
                <LiquidGlassCard
                  borderRadius="16px"
                  className="px-8 py-6 flex flex-col items-center text-center min-w-[140px]"
                  glowIntensity="xs"
                >
                  <span
                    className="display-1 text-5xl"
                    style={{ color: row.color }}
                  >
                    {row.metric}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] text-dawn-300/50 uppercase mt-2">
                    {row.metricLabel}
                  </span>
                </LiquidGlassCard>
              </div>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <blockquote className="mt-20 text-center">
          <p
            className="display-1 text-dawn-200/70"
            style={{ fontSize: 'clamp(22px, 2.5vw, 34px)', maxWidth: '600px', margin: '0 auto' }}
          >
            "Three numbers do more for daily decisions than thirty."
          </p>
          <footer className="mt-4 text-[10px] tracking-[0.24em] text-dawn-300/40 uppercase">
            AURA RESEARCH, 2025
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
