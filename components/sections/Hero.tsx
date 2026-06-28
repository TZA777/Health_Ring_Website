'use client'

import React from 'react'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { DotPattern } from '@/components/ui/dot-pattern'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { ArrowRight, Star } from 'lucide-react'

// Instagram mini-feed placeholder images (using gradient placeholders)
const IG_IMAGES = [
  { bg: 'url("/assets/Editorial_wellness_portrait,_head_and_202606150219.jpeg") center/cover no-repeat', label: 'Trail morning' },
  { bg: 'url("/assets/Editorial_testimonial_portrait,_head_and_202606150220.jpeg") center/cover top no-repeat', label: 'Sleep insights' },
  { bg: 'url("/assets/Cinematic_16_9_lifestyle_vignette_of_202606150219.jpeg") center/cover no-repeat', label: 'Recovery day' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden"
      style={{ paddingTop: '96px' }}
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://res.cloudinary.com/dfxouqfaf/video/upload/v1781469183/Alpine_sunrise_loop_202606150202_aycv2d.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85"
        style={{ filter: 'contrast(1.18) saturate(1.12) brightness(1.02)' }}
      />

      {/* Content grid */}
      <div className="relative z-20 grid grid-cols-12 gap-4 min-h-screen px-6 md:px-10 items-center">

        {/* LEFT: col 1-5 */}
        <div className="col-span-12 md:col-span-5 flex flex-col gap-6 py-16">
          {/* Eyebrow pill */}
          <div className="inline-flex">
            <span
              className="cta-pill px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(240,168,88,0.12)',
                color: '#F0A858',
                border: '1px solid rgba(240,168,88,0.25)',
              }}
            >
              Introducing AURA Ring 2
            </span>
          </div>

          {/* Headline */}
          <h1
            className="display-1 text-dawn-50"
            style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
          >
            <AnimatedShinyText shimmerWidth={200}>
              Wellness inspired
            </AnimatedShinyText>
            <br />
            <span className="text-dawn-100">by nature.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-dawn-200/70 text-base leading-relaxed max-w-sm">
            A smart ring engineered with nano-precision sensors for sleep, stress
            and recovery. Worn so quietly you forget it is there.
          </p>

          {/* IG mini-feed */}
          <div className="flex items-end gap-1" style={{ height: '88px' }}>
            {IG_IMAGES.map((img, i) => (
              <LiquidGlassCard
                key={i}
                borderRadius="10px"
                blurIntensity="sm"
                className="flex-shrink-0"
                style={{
                  width: '72px',
                  height: `${64 + i * 8}px`,
                  background: img.bg,
                  marginBottom: i === 1 ? '8px' : '0',
                }}
              >
                <span className="sr-only">{img.label}</span>
              </LiquidGlassCard>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <GlassButton id="hero-shop-cta" size="md">
              Shop now <ArrowRight className="w-3.5 h-3.5" />
            </GlassButton>
            <button
              id="hero-why-aura"
              className="text-sm text-dawn-200/60 hover:text-dawn-100 transition-colors flex items-center gap-1"
            >
              Why AURA <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* CENTER: col 6-8, empty - 3D ring sits here via fixed canvas */}
        <div className="col-span-12 md:col-span-3 hidden md:block" />

        {/* RIGHT: col 9-12 */}
        <div className="col-span-12 md:col-span-4 py-16">
          <LiquidGlassCard
            borderRadius="24px"
            blurIntensity="md"
            glowIntensity="xs"
            shadowIntensity="lg"
            className="aspect-[4/5] relative overflow-hidden"
          >
            {/* Nature image fill */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'url("/assets/Full-bleed_cinematic_lifestyle_still_life._202606150219.jpeg") center/cover no-repeat',
              }}
            />

            {/* Dot pattern overlay */}
            <DotPattern opacity={0.35} />

            {/* Legibility gradient */}
            <div
              className="absolute inset-x-0 bottom-0 h-2/3"
              style={{
                background:
                  'linear-gradient(to top, rgba(10,14,10,0.92) 0%, transparent 100%)',
              }}
            />

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h2 className="display-1 text-dawn-50 text-3xl mb-4">
                Closer to nature.
              </h2>

              {/* Avatars + count */}
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-2">
                  {['#C9963A', '#7C8FA8', '#D4A5A5'].map((c, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-ink-900 flex items-center justify-center text-[9px] font-bold text-white"
                      style={{ background: c }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-dawn-200/70">+ 50k wearing AURA</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F0A858] text-[#F0A858]" />
                ))}
                <span className="text-xs text-dawn-200/60 ml-1">4.9 / 5.0</span>
              </div>

              {/* Shipping info */}
              <div className="flex items-center gap-4 text-[10px] text-dawn-300/50 cta-pill">
                <span>Ships in 14 days</span>
                <span className="w-px h-3 bg-white/15" />
                <span>Free worldwide</span>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </section>
  )
}
