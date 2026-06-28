import type { Metadata } from 'next'
import AnnouncementBar from '@/components/AnnouncementBar'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About - AURA Ring 2',
  description: 'The story behind AURA: how a small team of biologists and engineers set out to build the ring they wanted to wear.',
}

const TIMELINE = [
  { year: '2020', event: 'AURA founded in a rented lab in Zurich. Four people, one idea.' },
  { year: '2021', event: 'First prototype: a chunky wrist-worn sensor that nobody wore twice.' },
  { year: '2022', event: 'Ring form factor locked. Custom silicon tape-out begins.' },
  { year: '2023', event: 'AURA Ring 1 ships to 12,000 early adopters. Sleep data proves the thesis.' },
  { year: '2024', event: 'Pro subscription launches. HRV algorithm published in a peer-reviewed journal.' },
  { year: '2025', event: 'AURA Ring 2. Second-generation chip, 7-day battery, sapphire glass.' },
]

const VALUES = [
  {
    title: 'Signal over noise.',
    body:
      'Every feature we ship must make your health clearer, not louder. If it does not, it does not ship.',
    color: '#7DD3FC',
  },
  {
    title: 'Privacy by design.',
    body:
      'Your biometric data lives on your device and in encrypted storage you control. We do not sell it, ever.',
    color: '#C9963A',
  },
  {
    title: 'Honest science.',
    body:
      'We publish our algorithms. We cite our sources. We admit when something does not work and fix it.',
    color: '#86EFAC',
  },
]

export default function AboutPage() {
  return (
    <div className="bg-ink-900 min-h-screen">
      <AnnouncementBar />
      <Nav />

      {/* Hero */}
      <section id="story" className="relative pt-40 pb-24 px-6 md:px-10">
        <div className="max-w-5xl mx-auto grid grid-cols-12 gap-12 items-center">
          <div className="col-span-12 md:col-span-7 flex flex-col gap-6">
            <span
              className="cta-pill px-3 py-1.5 rounded-full w-fit"
              style={{ background: 'rgba(240,168,88,0.1)', color: '#F0A858', border: '1px solid rgba(240,168,88,0.2)' }}
            >
              Our story
            </span>
            <h1
              className="display-1 text-dawn-50"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              Built for the body
              <br />
              <em>you actually live in.</em>
            </h1>
            <p className="text-dawn-200/65 leading-relaxed max-w-lg">
              We started AURA because the wearables industry kept selling noise.
              Pings, badges, streaks. We wanted the opposite: a single ring on your
              finger that quietly notices the things your body tells you, and only
              speaks when it matters.
            </p>
            <p className="text-dawn-200/55 leading-relaxed max-w-lg">
              Today AURA is worn by over 50,000 people across 68 countries. Athletes,
              surgeons, parents, and people who just want to sleep a little better.
              The ring fits all of them because the body speaks the same language
              everywhere.
            </p>
            <div className="pt-2">
              <GlassButton id="about-order-cta" size="md">
                Order AURA Ring 2 <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
            </div>
          </div>

          {/* Founder portrait */}
          <div className="col-span-12 md:col-span-5">
            <LiquidGlassCard borderRadius="24px" blurIntensity="md" shadowIntensity="lg" className="p-8 flex flex-col items-center gap-5">
              <div
                className="w-32 h-32 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #2a3a2a 0%, #1a2a1a 100%)',
                  border: '3px solid rgba(240,168,88,0.3)',
                }}
              >
                <span className="display-1 text-4xl text-[#C9963A]">SO</span>
              </div>
              <div className="text-center">
                <p className="display-2 text-dawn-50 text-xl italic" style={{ fontFamily: 'var(--font-display)' }}>
                  Sana Okafor
                </p>
                <p className="text-xs tracking-[0.18em] text-dawn-300/45 uppercase mt-1">
                  Co-founder and CEO
                </p>
              </div>
              <blockquote className="text-center italic text-dawn-200/65 text-sm leading-relaxed"
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                "The ring you forget you are wearing is the one that changes everything."
              </blockquote>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="px-6 md:px-10 py-20">
        <div className="max-w-5xl mx-auto">
          <h2
            className="display-1 text-dawn-50 mb-12"
            style={{ fontSize: 'clamp(30px, 4vw, 54px)' }}
          >
            What we stand for.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALUES.map(v => (
              <LiquidGlassCard key={v.title} borderRadius="20px" blurIntensity="md" className="p-7 flex flex-col gap-4">
                <div className="h-px" style={{ background: `linear-gradient(90deg, ${v.color}, transparent)` }} />
                <h3 className="display-2 text-dawn-50 text-xl">{v.title}</h3>
                <p className="text-dawn-200/55 text-sm leading-relaxed">{v.body}</p>
              </LiquidGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="px-6 md:px-10 py-20">
        <div className="max-w-3xl mx-auto">
          <h2
            className="display-1 text-dawn-50 mb-14"
            style={{ fontSize: 'clamp(28px, 3.5vw, 50px)' }}
          >
            Five years of progress.
          </h2>
          <div className="relative flex flex-col gap-0">
            {/* Vertical line */}
            <div
              className="absolute left-[22px] top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, rgba(240,168,88,0.4), rgba(240,168,88,0.05))' }}
            />
            {TIMELINE.map((item, i) => (
              <div key={item.year} className="flex items-start gap-8 py-7"
                style={{ borderBottom: i < TIMELINE.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                {/* Dot */}
                <div className="relative flex-shrink-0">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center"
                    style={{
                      background: i === TIMELINE.length - 1
                        ? 'rgba(240,168,88,0.2)'
                        : 'rgba(255,255,255,0.05)',
                      border: i === TIMELINE.length - 1
                        ? '1px solid rgba(240,168,88,0.4)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <span className="text-xs font-bold" style={{ color: i === TIMELINE.length - 1 ? '#F0A858' : 'rgba(255,255,255,0.35)' }}>
                      {item.year.slice(2)}
                    </span>
                  </div>
                </div>
                <div className="pt-2.5">
                  <p className="text-[10px] tracking-[0.18em] text-dawn-300/40 uppercase mb-1">{item.year}</p>
                  <p className="text-dawn-200/70 leading-relaxed">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section id="team" className="px-6 md:px-10 pb-28">
        <div className="max-w-5xl mx-auto">
          <LiquidGlassCard borderRadius="28px" blurIntensity="md" glowIntensity="xs" className="p-12 md:p-16 text-center flex flex-col items-center gap-6">
            <h2 className="display-1 text-dawn-50" style={{ fontSize: 'clamp(30px, 4vw, 56px)' }}>
              Quietly building something
              <br />
              <em>worth wearing.</em>
            </h2>
            <p className="text-dawn-200/55 max-w-md leading-relaxed">
              We are a team of 34 people, spread across Zurich, Tokyo, and Cape Town.
              If you believe in the same things we do, we would love to hear from you.
            </p>
            <div className="flex items-center gap-4">
              <GlassButton id="about-careers-cta" size="md">
                See open roles <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
              <GlassButton id="about-contact-cta" size="md">
                Say hello <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
            </div>
          </LiquidGlassCard>
        </div>
      </section>

      <Footer />
    </div>
  )
}
