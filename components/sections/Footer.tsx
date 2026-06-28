'use client'

import React from 'react'
import Link from 'next/link'
import { Instagram, Twitter, Linkedin } from 'lucide-react'

const LINKS = {
  Shop: [
    { label: 'Buy AURA Ring 2', href: '#buy' },
    { label: 'Subscription Plans', href: '/subscription' },
    { label: 'Sizing Guide', href: '#' },
    { label: 'Compare Rings', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Technology', href: '/technology' },
    { label: 'Research', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Shipping Info', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Contact', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer
      className="relative border-t px-6 md:px-10 pt-16 pb-8"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-8 mb-16">

          {/* Brand column */}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-5">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="rgba(240,168,88,0.25)" strokeWidth="0.5" />
                <circle cx="16" cy="16" r="11" stroke="#C9963A" strokeWidth="1.5" fill="none" />
                <circle cx="16" cy="5"  r="2" fill="#F0A858" />
              </svg>
              <span
                className="text-base font-semibold tracking-[0.18em] text-dawn-50"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                AURA
              </span>
            </div>

            <p className="text-sm text-dawn-200/50 leading-relaxed max-w-xs">
              A smart ring built for the body you actually live in. Sleep, stress,
              and recovery, quietly observed.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: Twitter,   label: 'X / Twitter', href: '#' },
                { icon: Linkedin,  label: 'LinkedIn',    href: '#' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <s.icon className="w-3.5 h-3.5 text-dawn-300/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading} className="col-span-6 md:col-span-2 col-start-auto flex flex-col gap-4">
              <p className="cta-pill text-dawn-300/40 tracking-[0.16em]">{heading}</p>
              <ul className="flex flex-col gap-2">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-dawn-200/55 hover:text-dawn-100 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs text-dawn-300/35">
            2025 AURA Health Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-dawn-300/30">
            <Link href="#" className="hover:text-dawn-200/60 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-dawn-200/60 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-dawn-200/60 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
