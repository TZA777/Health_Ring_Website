'use client'

import React from 'react'

const METRICS = [
  { label: 'Readiness',     value: '87',  unit: '/100', color: '#86EFAC' },
  { label: 'Sleep Quality', value: '94',  unit: '%',    color: '#7DD3FC' },
  { label: 'HRV',           value: '58',  unit: 'ms',   color: '#C9963A' },
  { label: 'Stress Level',  value: 'Low', unit: '',     color: '#86EFAC' },
]

// HRV bar chart data (7 days)
const HRV_BARS = [48, 52, 55, 51, 60, 58, 62]

export default function CompanionApp() {
  return (
    <section
      id="app"
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{ minHeight: '80vh' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10 items-center">

        {/* Left: 2x2 metric grid + copy */}
        <div className="col-span-12 md:col-span-6 flex flex-col gap-10">
          {/* Header */}
          <div className="flex flex-col gap-4">
            <span
              className="cta-pill px-3 py-1.5 rounded-full w-fit"
              style={{
                background: 'rgba(134,239,172,0.08)',
                color: '#86EFAC',
                border: '1px solid rgba(134,239,172,0.2)',
              }}
            >
              Companion App
            </span>
            <h2
              className="display-1 text-dawn-50"
              style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
            >
              Your day,
              <br />
              <em>at a glance.</em>
            </h2>
            <p className="text-dawn-200/60 leading-relaxed max-w-sm">
              Three numbers, every morning. Readiness, sleep quality, and the
              one thing your body would change today.
            </p>
          </div>

          {/* 2x2 hairline metric grid */}
          <div
            className="grid grid-cols-2"
            style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', overflow: 'hidden' }}
          >
            {METRICS.map((m, i) => (
              <div
                key={m.label}
                className="p-6 flex flex-col gap-1"
                style={{
                  borderRight:  (i % 2 === 0) ? '1px solid rgba(255,255,255,0.07)' : 'none',
                  borderBottom: (i < 2)        ? '1px solid rgba(255,255,255,0.07)' : 'none',
                }}
              >
                <p className="text-[10px] tracking-[0.14em] text-dawn-300/50 uppercase">{m.label}</p>
                <p className="flex items-baseline gap-1">
                  <span
                    className="display-1 text-3xl"
                    style={{ color: m.color }}
                  >
                    {m.value}
                  </span>
                  {m.unit && (
                    <span className="text-xs text-dawn-300/40">{m.unit}</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: SVG phone mockup */}
        <div className="col-span-12 md:col-span-6 flex justify-center md:justify-end">
          <div style={{ width: '280px', flexShrink: 0 }}>
            <svg
              viewBox="0 0 280 590"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: 'auto' }}
              aria-label="AURA companion app dashboard"
            >
              {/* Phone shell */}
              <rect x="1" y="1" width="278" height="588" rx="36" fill="#0e1014" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
              {/* Status bar */}
              <rect x="100" y="12" width="80" height="6" rx="3" fill="rgba(255,255,255,0.08)" />

              {/* App header */}
              <text x="28" y="70" fontFamily="Inter, sans-serif" fontSize="11" fill="rgba(255,255,255,0.4)" letterSpacing="2">AURA</text>
              <text x="28" y="95" fontFamily="Cormorant Garamond, serif" fontSize="22" fill="white" fontWeight="300">Good morning.</text>
              <text x="28" y="115" fontFamily="Inter, sans-serif" fontSize="10" fill="rgba(255,255,255,0.35)">Thursday, Jun 2025</text>

              {/* Sleep ring circle (94%) */}
              <circle cx="140" cy="220" r="68" stroke="rgba(255,255,255,0.06)" strokeWidth="14" />
              <circle
                cx="140" cy="220" r="68"
                stroke="url(#sleepGrad)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${0.94 * 427} 427`}
                transform="rotate(-90 140 220)"
              />
              <text x="140" y="213" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize="36" fill="white" fontWeight="300">94</text>
              <text x="140" y="233" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="9" fill="rgba(255,255,255,0.4)" letterSpacing="1.5">SLEEP SCORE</text>

              {/* Readiness bar */}
              <text x="28" y="325" fontFamily="Inter, sans-serif" fontSize="9" fill="rgba(255,255,255,0.4)" letterSpacing="1">READINESS</text>
              <rect x="28" y="335" width="224" height="6" rx="3" fill="rgba(255,255,255,0.08)" />
              <rect x="28" y="335" width={`${0.87 * 224}`} height="6" rx="3" fill="url(#readinessGrad)" />
              <text x="252" y="343" fontFamily="Inter, sans-serif" fontSize="10" fill="rgba(134,239,172,0.9)">87</text>

              {/* HRV bar chart */}
              <text x="28" y="380" fontFamily="Inter, sans-serif" fontSize="9" fill="rgba(255,255,255,0.4)" letterSpacing="1">7-DAY HRV</text>
              {HRV_BARS.map((val, i) => {
                const maxVal = 70
                const barH = (val / maxVal) * 60
                const x = 28 + i * 32
                const isLatest = i === HRV_BARS.length - 1
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y={448 - barH}
                      width="20"
                      height={barH}
                      rx="4"
                      fill={isLatest ? 'url(#hrvLatest)' : 'rgba(255,255,255,0.08)'}
                    />
                    <text x={x + 10} y="460" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="7" fill="rgba(255,255,255,0.25)">
                      {['M','T','W','T','F','S','S'][i]}
                    </text>
                  </g>
                )
              })}

              {/* Stress dot */}
              <circle cx="140" cy="510" r="4" fill="#86EFAC">
                <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x="152" y="514" fontFamily="Inter, sans-serif" fontSize="10" fill="rgba(134,239,172,0.8)">Stress: Low</text>

              {/* Bottom home indicator */}
              <rect x="100" y="570" width="80" height="4" rx="2" fill="rgba(255,255,255,0.12)" />

              <defs>
                <linearGradient id="sleepGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="100%" stopColor="#C9963A" />
                </linearGradient>
                <linearGradient id="readinessGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#86EFAC" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#86EFAC" />
                </linearGradient>
                <linearGradient id="hrvLatest" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#C9963A" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#F0A858" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
