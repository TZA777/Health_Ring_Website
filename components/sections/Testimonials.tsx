'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'

const TESTIMONIALS = [
  {
    name: 'Kenji Tanaka',
    role: 'Ultra-marathoner',
    location: 'KYOTO, JAPAN',
    locationBadge: 'KYOTO, JAPAN',
    quote:
      'It is the only thing on me that I forget I am wearing. The recovery score has rebuilt how I plan training weeks.',
    initials: 'KT',
    gradient: 'url("/assets/Editorial_testimonial_portrait,_head_and_202606150220.jpeg") center/cover no-repeat',
  },
  {
    name: 'Priya Nair',
    role: 'Chief Operating Officer',
    location: 'LONDON, UK',
    locationBadge: 'LONDON, UK',
    quote:
      'I sleep better now because AURA is honest with me in the morning. No theatrics, just a number that turns out to be right.',
    initials: 'PN',
    gradient: 'url("/assets/Editorial_wellness_portrait,_head_and_202606150219.jpeg") center/cover no-repeat',
  },
  {
    name: 'Henrik Aalbers',
    role: 'Surgeon, retired',
    location: 'UTRECHT, NL',
    locationBadge: 'UTRECHT, NL',
    quote:
      'The stress check caught a bad week before I noticed it. That alone earned its place on my hand.',
    initials: 'HA',
    gradient: 'url("/assets/Cinematic_16_9_lifestyle_vignette_of_202606150219 (1).jpeg") center/cover no-repeat',
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative px-6 md:px-10"
      style={{ paddingTop: '224px', paddingBottom: '128px' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 gap-4">
          <span
            className="cta-pill px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.45)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            Worn By
          </span>
          <h2
            className="display-1 text-dawn-50"
            style={{
              fontSize: 'clamp(40px, 5.5vw, 76px)',
              letterSpacing: '-0.04em',
              lineHeight: '1.05',
              fontFeatureSettings: '"liga","calt","dlig"',
              maxWidth: '640px',
            }}
          >
            People who notice the quiet things.
          </h2>
          <p className="text-dawn-200/55 leading-relaxed max-w-xl">
            Real wearers, real wrists. The kind of people who know the difference
            between a number that sounds right and one that is.
          </p>
        </div>

        {/* 3-column portrait grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <LiquidGlassCard
              key={i}
              borderRadius="20px"
              blurIntensity="md"
              shadowIntensity="lg"
              className="flex flex-col overflow-hidden"
            >
              {/* Portrait area */}
              <div className="relative" style={{ aspectRatio: '4/5' }}>
                {/* Gradient portrait bg */}
                <div
                  className="absolute inset-0"
                  style={{ background: t.gradient }}
                />
                {/* Initials avatar */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{
                      background: 'rgba(201,150,58,0.15)',
                      border: '2px solid rgba(201,150,58,0.3)',
                    }}
                  >
                    <span className="display-1 text-2xl text-[#C9963A]">{t.initials}</span>
                  </div>
                </div>
                {/* Location chip */}
                <div
                  className="absolute top-4 left-4 cta-pill px-2 py-1 rounded-full text-[9px]"
                  style={{
                    background: 'rgba(0,0,0,0.45)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(255,255,255,0.6)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {t.locationBadge}
                </div>
                {/* Bottom fade on portrait */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.25), transparent)' }}
                />
              </div>

              {/* Quote block */}
              <div className="flex flex-col flex-1 p-6 gap-4">
                {/* Open-quote bullet */}
                <div className="flex items-center gap-3">
                  <span
                    className="text-2xl italic text-dawn-300/40"
                    style={{ fontFamily: 'var(--font-display)', lineHeight: 1 }}
                  >
                    &ldquo;
                  </span>
                  <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
                </div>

                {/* Quote text */}
                <p
                  className="italic text-dawn-100/85 leading-relaxed"
                  style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}
                >
                  {t.quote}
                </p>

                {/* Hairline divider */}
                <div className="h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />

                {/* Byline - mt-auto aligns across cards */}
                <div className="mt-auto flex flex-col gap-1">
                  <p
                    className="text-dawn-50 font-medium italic"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-dawn-300/45"
                    style={{ fontSize: '9px', letterSpacing: '0.28em', textTransform: 'uppercase' }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
