'use client'

import React from 'react'

// Six real publication logos as styled SVG text marks
const PUBS = [
  { name: 'Bloomberg',  color: '#6CB2F5', style: { fontWeight: 700, fontSize: '15px', letterSpacing: '-0.02em' } },
  { name: 'CNBC',       color: '#ffffff', style: { fontWeight: 900, fontSize: '22px', letterSpacing: '0.08em' } },
  { name: 'BBC',        color: '#BB1919', style: { fontWeight: 700, fontSize: '20px', letterSpacing: '0.06em', background: '#BB1919', color: 'white', padding: '2px 8px', borderRadius: '3px' } },
  { name: 'CNN',        color: '#CC0000', style: { fontWeight: 900, fontSize: '22px', letterSpacing: '0.06em' } },
  { name: 'WIRED',      color: '#ffffff', style: { fontWeight: 900, fontSize: '18px', letterSpacing: '0.12em' } },
  { name: 'Fox News',   color: '#0085CA', style: { fontWeight: 700, fontSize: '15px', letterSpacing: '0.02em' } },
]

export default function PressStrip() {
  const doubled = [...PUBS, ...PUBS]

  return (
    <section
      id="press"
      className="relative py-10 overflow-hidden marquee-fade"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Eyebrow */}
      <p className="text-center text-[10px] tracking-[0.22em] text-dawn-300/40 mb-6 uppercase">
        As seen in
      </p>

      {/* Marquee track */}
      <div className="overflow-hidden marquee-fade">
        <div
          className="flex items-center gap-16 animate-marquee whitespace-nowrap"
          style={{ width: 'max-content' }}
        >
          {doubled.map((pub, i) => (
            <div
              key={i}
              className="flex items-center flex-shrink-0"
              style={{ height: '44px' }}
            >
              <span
                className="font-sans select-none"
                style={{
                  color: pub.color,
                  opacity: 0.6,
                  ...pub.style,
                  background: (pub.style as any).background || undefined,
                  padding: (pub.style as any).padding || undefined,
                  borderRadius: (pub.style as any).borderRadius || undefined,
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.6')}
              >
                {pub.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
