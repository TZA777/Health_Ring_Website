'use client'

import React from 'react'
import Link from 'next/link'
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Cpu, Zap, Shield, Activity, Users, BookOpen, CreditCard, Package } from 'lucide-react'

const technologyLinks = [
  { href: '/technology#chip',      icon: Cpu,      title: 'Neural Chip',    desc: 'Custom bio-signal processor' },
  { href: '/technology#sensors',   icon: Activity, title: 'Sensors',        desc: 'PPG, temperature, accelerometer' },
  { href: '/technology#battery',   icon: Zap,      title: 'Battery',        desc: 'Seven days per charge' },
  { href: '/technology#materials', icon: Shield,   title: 'Materials',      desc: 'Titanium and sapphire glass' },
]

const aboutLinks = [
  { href: '/about#story',    icon: BookOpen, title: 'Our Story',   desc: 'How AURA started' },
  { href: '/about#values',   icon: Shield,   title: 'Values',      desc: 'What we stand for' },
  { href: '/about#team',     icon: Users,    title: 'Team',        desc: 'The people behind AURA' },
  { href: '/about#timeline', icon: Activity, title: 'Timeline',    desc: 'Five years of progress' },
]

const subscriptionLinks = [
  { href: '/subscription#basic',    icon: Package,    title: 'Basic',    desc: 'Core health metrics' },
  { href: '/subscription#pro',      icon: Activity,   title: 'Pro',      desc: 'Advanced analytics' },
  { href: '/subscription#lifetime', icon: CreditCard, title: 'Lifetime', desc: 'One payment, forever' },
  { href: '/subscription#faq',      icon: BookOpen,   title: 'FAQ',      desc: 'Common questions' },
]

function DropdownLinks({ links }: { links: typeof technologyLinks }) {
  return (
    <ul className="grid grid-cols-2 gap-1 p-3 w-[420px]">
      {links.map(link => (
        <li key={link.href}>
          <NavigationMenuLink asChild>
            <Link
              href={link.href}
              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/5 group"
            >
              <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(240,168,88,0.12)', border: '1px solid rgba(240,168,88,0.2)' }}>
                <link.icon className="w-3.5 h-3.5 text-[#F0A858]" />
              </span>
              <span>
                <span className="block text-sm font-medium text-dawn-100 group-hover:text-dawn-50">
                  {link.title}
                </span>
                <span className="block text-xs text-dawn-200/50 mt-0.5">{link.desc}</span>
              </span>
            </Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  )
}

export default function Nav() {
  return (
    <nav
      id="main-nav"
      className="fixed top-12 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-14"
      style={{ pointerEvents: 'auto' }}
    >
      <LiquidGlassCard
        className="w-full flex items-center justify-between px-5 h-12"
        borderRadius="999px"
        blurIntensity="lg"
        shadowIntensity="md"
      >
        {/* Brand Logo */}
        <Link href="/" id="nav-logo" className="flex items-center gap-3 flex-shrink-0">
          {/* SVG Logo mark */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-label="AURA logo">
            {/* Outer radiance arc */}
            <circle cx="16" cy="16" r="15" stroke="rgba(240,168,88,0.3)" strokeWidth="0.5" />
            {/* Inner ring */}
            <circle cx="16" cy="16" r="11" stroke="#C9963A" strokeWidth="1.5" fill="none" />
            {/* Gold sensor pip at 12 o'clock */}
            <circle cx="16" cy="5" r="2" fill="#F0A858" />
            {/* Small accent pips */}
            <circle cx="27" cy="16" r="1" fill="rgba(240,168,88,0.5)" />
            <circle cx="5"  cy="16" r="1" fill="rgba(240,168,88,0.5)" />
            <circle cx="16" cy="27" r="1" fill="rgba(240,168,88,0.5)" />
          </svg>
          <span className="flex flex-col leading-none">
            <span
              className="text-base font-semibold tracking-[0.18em] text-dawn-50"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              AURA
            </span>
            <span className="text-[9px] tracking-[0.22em] text-dawn-300/60 uppercase">
              RING . 2ND GEN
            </span>
          </span>
        </Link>

        {/* Radix Navigation Menu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Technology</NavigationMenuTrigger>
              <NavigationMenuContent>
                <DropdownLinks links={technologyLinks} />
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>About</NavigationMenuTrigger>
              <NavigationMenuContent>
                <DropdownLinks links={aboutLinks} />
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Subscription</NavigationMenuTrigger>
              <NavigationMenuContent>
                <DropdownLinks links={subscriptionLinks} />
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
          <NavigationMenuIndicator />
        </NavigationMenu>

        {/* CTA */}
        <GlassButton id="nav-buy-cta" size="sm">
          Buy AURA
        </GlassButton>
      </LiquidGlassCard>
    </nav>
  )
}
