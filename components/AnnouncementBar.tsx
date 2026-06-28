'use client'

import React, { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const MESSAGES = [
  { tag: 'JUST LAUNCHED',  body: 'AURA Ring 2 is here. Pre-orders shipping in 14 days.', id: 0 },
  { tag: 'LAUNCH OFFER',   body: 'Save 15% on first 1,000 orders with code AURA15.',     id: 1 },
  { tag: 'WORLDWIDE',      body: 'Free shipping on every order, every country.',           id: 2 },
  { tag: 'LIMITED',        body: 'First 500 buyers get a 30-day extended trial.',          id: 3 },
]

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % MESSAGES.length)
    }, 4200)
    return () => clearInterval(id)
  }, [])

  const msg = MESSAGES[index]

  return (
    <div
      id="announcement-bar"
      className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-center h-12 overflow-hidden"
      style={{
        background: 'rgba(14,16,20,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={msg.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="flex items-center gap-3 text-xs"
        >
          <span
            className="cta-pill px-2 py-0.5 rounded-full"
            style={{
              background: 'rgba(240,168,88,0.15)',
              color: '#F0A858',
              border: '1px solid rgba(240,168,88,0.25)',
            }}
          >
            {msg.tag}
          </span>
          <span className="text-dawn-100/80 tracking-wide">{msg.body}</span>
          <ArrowRight className="w-3 h-3 text-dawn-300/60" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
