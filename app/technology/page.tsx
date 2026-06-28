import type { Metadata } from 'next'
import AnnouncementBar from '@/components/AnnouncementBar'
import Nav from '@/components/Nav'
import Footer from '@/components/sections/Footer'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { Cpu, Zap, Shield, Activity, Thermometer, Wifi, Battery, Award } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Technology - AURA Ring 2',
  description:
    'Inside AURA Ring 2: the neural chip, bio-sensors, 7-day battery, and titanium materials that power precision wellness.',
}

const SECTIONS = [
  {
    id: 'chip',
    icon: Cpu,
    tag: 'Neural Chip',
    headline: 'Custom silicon, built for the body.',
    body: 'The AURA Bio-Processor handles 500 data points per second from all sensors simultaneously, while using less power than a heartbeat. Built on 4nm architecture.',
    spec: '4nm process',
    specLabel: 'Silicon node',
    color: '#7DD3FC',
  },
  {
    id: 'sensors',
    icon: Activity,
    tag: 'Sensors',
    headline: 'Six sensors. One ring.',
    body: 'Multi-wavelength PPG for heart rate and blood oxygen. Infrared skin temperature. 6-axis accelerometer. Galvanic skin response. Each tuned for continuous passive wear.',
    spec: '6',
    specLabel: 'Sensor types',
    color: '#C9963A',
  },
  {
    id: 'battery',
    icon: Battery,
    tag: 'Battery',
    headline: 'Seven days. Every week.',
    body: 'A 23mAh cell that charges fully in 80 minutes via the magnetic dock. Continuous monitoring, always on. No excuses, no charging anxiety.',
    spec: '7 days',
    specLabel: 'Battery life',
    color: '#86EFAC',
  },
  {
    id: 'materials',
    icon: Shield,
    tag: 'Materials',
    headline: 'Grade 23 titanium. Sapphire glass.',
    body: 'The outer shell is aerospace-grade titanium, lighter than steel and hypoallergenic. Sensor windows use sapphire crystal, scratch-resistant to everyday life.',
    spec: 'Ti-6Al-4V',
    specLabel: 'Alloy grade',
    color: '#F0A858',
  },
]

export default function TechnologyPage() {
  return (
    <div className="bg-ink-900 min-h-screen">
      <AnnouncementBar />
      <Nav />

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-10 text-center">
        <span
          className="inline-block cta-pill px-3 py-1.5 rounded-full mb-6"
          style={{ background: 'rgba(125,211,252,0.1)', color: '#7DD3FC', border: '1px solid rgba(125,211,252,0.2)' }}
        >
          How it works
        </span>
        <h1
          className="display-1 text-dawn-50 mb-6"
          style={{ fontSize: 'clamp(42px, 6vw, 84px)' }}
        >
          Built to an
          <br />
          <em>unreasonable standard.</em>
        </h1>
        <p className="text-dawn-200/60 max-w-lg mx-auto leading-relaxed">
          Every component in AURA Ring 2 was chosen because nothing else would do.
          Here is what is inside.
        </p>
      </section>

      {/* Tech sections */}
      <section className="px-6 md:px-10 pb-24">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          {SECTIONS.map(s => (
            <LiquidGlassCard
              key={s.id}
              borderRadius="24px"
              blurIntensity="md"
              className="p-8 md:p-12 grid grid-cols-12 gap-8 items-center"
            >
              <div className="col-span-12 md:col-span-8">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                  >
                    <s.icon className="w-4 h-4" style={{ color: s.color }} />
                  </div>
                  <span className="cta-pill" style={{ color: s.color, letterSpacing: '0.18em' }}>{s.tag}</span>
                </div>
                <h2 className="display-2 text-dawn-50 mb-3" style={{ fontSize: 'clamp(24px, 3vw, 40px)' }}>
                  {s.headline}
                </h2>
                <p className="text-dawn-200/60 leading-relaxed max-w-lg">{s.body}</p>
              </div>
              <div className="col-span-12 md:col-span-4 flex flex-col items-center md:items-end">
                <LiquidGlassCard borderRadius="16px" className="px-6 py-5 text-center">
                  <p className="display-1 text-2xl" style={{ color: s.color }}>{s.spec}</p>
                  <p className="text-[10px] tracking-[0.14em] text-dawn-300/45 uppercase mt-1">{s.specLabel}</p>
                </LiquidGlassCard>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="px-6 md:px-10 pb-28">
        <div className="max-w-5xl mx-auto text-center">
          <p className="cta-pill tracking-[0.22em] text-dawn-300/40 mb-4">Certifications</p>
          <h2 className="display-1 text-dawn-50 mb-12" style={{ fontSize: 'clamp(28px, 3.5vw, 50px)' }}>
            Cleared for what matters.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['IP68 Water', 'FDA Class II', 'CE Marked', 'RoHS Compliant'].map(cert => (
              <LiquidGlassCard key={cert} borderRadius="14px" className="p-6 flex flex-col items-center gap-2">
                <Award className="w-5 h-5 text-[#F0A858]" />
                <p className="text-sm text-dawn-100/80 font-medium">{cert}</p>
              </LiquidGlassCard>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
