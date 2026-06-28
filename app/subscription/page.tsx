import type { Metadata } from 'next'
import AnnouncementBar from '@/components/AnnouncementBar'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { Check, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Subscription - AURA Ring 2',
  description: 'Choose your AURA plan: Basic, Pro, or Lifetime. Unlock deeper insights and advanced analytics.',
}

const TIERS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'Free',
    period: 'with ring',
    tagline: 'Essential health at a glance.',
    color: '#7DD3FC',
    features: [
      'Sleep score, daily HRV, recovery',
      '30-day history',
      'Morning digest',
      'Companion app access',
    ],
    cta: 'Included with ring',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$12',
    period: 'per month',
    tagline: 'For people who want the whole picture.',
    color: '#C9963A',
    features: [
      'Everything in Basic',
      'Unlimited history and trends',
      'Workout detection and load score',
      'Weekly body report',
      'AI-driven coaching nudges',
      'Priority support',
    ],
    cta: 'Start 30-day free trial',
    highlighted: true,
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '$249',
    period: 'one payment',
    tagline: 'Once. Forever.',
    color: '#86EFAC',
    features: [
      'Everything in Pro',
      'Lifetime access, no renewals',
      'Early access to new features',
      'Founding member badge',
    ],
    cta: 'Get Lifetime',
    highlighted: false,
  },
]

const FAQ = [
  { q: 'Can I switch plans later?', a: 'Yes. You can upgrade or downgrade at any time from the app.' },
  { q: 'What happens if I cancel Pro?', a: 'Your data is preserved and you revert to Basic on the next billing date.' },
  { q: 'Is the Lifetime plan really forever?', a: 'Yes. One payment covers all future Pro features, no exceptions.' },
  { q: 'Does Basic have ads?', a: 'No. AURA will never show you ads in any plan.' },
]

export default function SubscriptionPage() {
  return (
    <div className="bg-ink-900 min-h-screen">
      <AnnouncementBar />
      <Nav />

      {/* Hero */}
      <section className="relative pt-40 pb-20 px-6 md:px-10 text-center">
        <span
          className="inline-block cta-pill px-3 py-1.5 rounded-full mb-6"
          style={{ background: 'rgba(240,168,88,0.1)', color: '#F0A858', border: '1px solid rgba(240,168,88,0.2)' }}
        >
          Plans
        </span>
        <h1
          className="display-1 text-dawn-50 mb-5"
          style={{ fontSize: 'clamp(38px, 5.5vw, 76px)' }}
        >
          Choose your depth.
        </h1>
        <p className="text-dawn-200/55 max-w-md mx-auto leading-relaxed">
          Basic is free with every ring. Pro unlocks the full picture.
          Lifetime means it is yours, forever.
        </p>
      </section>

      {/* Tier cards */}
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map(tier => (
            <LiquidGlassCard
              key={tier.id}
              borderRadius="24px"
              blurIntensity={tier.highlighted ? 'lg' : 'md'}
              glowIntensity={tier.highlighted ? 'sm' : undefined}
              shadowIntensity={tier.highlighted ? 'lg' : 'md'}
              className="flex flex-col p-8"
              style={tier.highlighted ? { border: `1px solid ${tier.color}35` } : {}}
            >
              <div className="flex flex-col gap-2 mb-8">
                {tier.highlighted && (
                  <span
                    className="cta-pill px-2.5 py-1 rounded-full w-fit text-[9px] mb-2"
                    style={{ background: `${tier.color}18`, color: tier.color, border: `1px solid ${tier.color}30` }}
                  >
                    Most popular
                  </span>
                )}
                <h2 className="display-2 text-dawn-50 text-2xl">{tier.name}</h2>
                <p className="text-dawn-300/50 text-sm">{tier.tagline}</p>
              </div>

              <div className="mb-8">
                <span className="display-1 text-5xl" style={{ color: tier.color }}>{tier.price}</span>
                <span className="text-dawn-300/45 text-sm ml-2">{tier.period}</span>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-dawn-200/70">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: tier.color }} />
                    {f}
                  </li>
                ))}
              </ul>

              <GlassButton id={`tier-${tier.id}-cta`} size="md" className="w-full justify-center">
                {tier.cta} <ArrowRight className="w-3.5 h-3.5" />
              </GlassButton>
            </LiquidGlassCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 md:px-10 pb-28">
        <div className="max-w-2xl mx-auto">
          <h2 className="display-1 text-dawn-50 text-center mb-12" style={{ fontSize: 'clamp(26px, 3vw, 44px)' }}>
            Common questions.
          </h2>
          <div className="flex flex-col">
            {FAQ.map((item, i) => (
              <div
                key={i}
                className="py-6"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
              >
                <p className="font-medium text-dawn-100 mb-2">{item.q}</p>
                <p className="text-dawn-200/55 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
