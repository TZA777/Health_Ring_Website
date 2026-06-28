'use client'

import dynamic from 'next/dynamic'
import AnnouncementBar from '@/components/AnnouncementBar'
import Nav from '@/components/Nav'
import Hero from '@/components/sections/Hero'
import PressStrip from '@/components/sections/PressStrip'
import About from '@/components/sections/About'
import Benefits from '@/components/sections/Benefits'
import CompanionApp from '@/components/sections/CompanionApp'
import Unboxing from '@/components/sections/Unboxing'
import BuyNow from '@/components/sections/BuyNow'
import Testimonials from '@/components/sections/Testimonials'
import PremiumBanner from '@/components/sections/PremiumBanner'
import Footer from '@/components/sections/Footer'

// Dynamic import prevents SSR for 3D canvas
const ScrollScene = dynamic(() => import('@/components/ScrollScene'), { ssr: false })

export default function HomePage() {
  return (
    <main className="relative bg-ink-900">
      {/* Fixed UI layer */}
      <AnnouncementBar />
      <Nav />

      {/* Pinned 3D ring canvas */}
      <ScrollScene />

      {/* Page sections in spec order */}
      <Hero />
      <PressStrip />
      <About />
      <Benefits />
      <CompanionApp />
      <Unboxing />
      <BuyNow />
      <Testimonials />
      <PremiumBanner />
      <Footer />
    </main>
  )
}
