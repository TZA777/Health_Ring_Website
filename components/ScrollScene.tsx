'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { cn } from '@/lib/utils'
import Ring3D from './Ring3D'
import type { Ring3DHandle } from './Ring3D'

// ─── Poses ──────────────────────────────────────────────────────────
const BASE = 0.40
const HERO_Y = -0.055

type Pose = {
  px: number; py: number; pz: number
  rx: number; rz: number
  scale: number
  staticGlue?: boolean
}

const POSES: Record<string, Pose> = {
  hero:     { px: 0,    py: HERO_Y, pz: 0, rx: 0, rz: 0, scale: BASE },
  about:    { px: 2.8,  py: 0,      pz: 0, rx: 0, rz: 0, scale: BASE * 1.6 },
  benefits: { px: -1.6, py: 0,      pz: 0, rx: 0, rz: 0, scale: BASE * 2.0 },
  app:      { px: 2.4,  py: 0,      pz: 0, rx: 0, rz: 0, scale: BASE * 1.3 },
  buy:      { px: 0,    py: -0.12,  pz: 0, rx: 0, rz: 0, scale: BASE * 0.85 },
}

// ─── Scroll Scene ────────────────────────────────────────────────────
export default function ScrollScene() {
  const canvasWrapRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<Ring3DHandle | null>(null)
  const [interactive, setInteractive] = useState(false)
  const [spinning, setSpinning] = useState(true)
  const [mounted, setMounted] = useState(false)

  const handleRingRef = useCallback((handle: Ring3DHandle | null) => {
    ringRef.current = handle
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    let gsapInstance: any
    let ScrollTriggerInstance: any
    let updateInteractive: () => void

    const init = async () => {
      const g = await import('gsap')
      gsapInstance = g.gsap || g.default
      const st = await import('gsap/ScrollTrigger')
      ScrollTriggerInstance = st.ScrollTrigger
      gsapInstance.registerPlugin(ScrollTriggerInstance)

      // Wait a tick for DOM to settle
      await new Promise(r => setTimeout(r, 300))

      const wrap = canvasWrapRef.current
      if (!wrap) return

      function animateTo(pose: Pose) {
        const group = ringRef.current?.group
        if (!group) return
        const s = pose.scale

        if (pose.staticGlue) {
          gsapInstance.set(group.position, { x: pose.px, y: pose.py, z: pose.pz })
          gsapInstance.set(group.scale,    { x: s, y: s, z: s })
          gsapInstance.set(group.rotation, { x: pose.rx, z: pose.rz })
        } else {
          gsapInstance.to(group.position, { x: pose.px, y: pose.py, z: pose.pz, duration: 0.7, ease: 'power3.inOut', overwrite: true })
          gsapInstance.to(group.scale,    { x: s, y: s, z: s,                   duration: 0.7, ease: 'power3.inOut', overwrite: true })
          gsapInstance.to(group.rotation, { x: pose.rx, z: pose.rz,             duration: 0.7, ease: 'power3.inOut', overwrite: true })
        }
      }

      function fadeCanvas(opacity: number, duration = 0.5) {
        if (!wrap) return
        gsapInstance.to(wrap, { opacity, duration, overwrite: true })
      }

      updateInteractive = () => {
        const hero = document.querySelector('#hero')
        const buy  = document.querySelector('#buy')
        const vhMid = window.innerHeight * 0.5
        const check = (el: Element | null) => {
          if (!el) return false
          const r = el.getBoundingClientRect()
          return r.top < vhMid + window.innerHeight * 0.2 &&
                 r.bottom > vhMid - window.innerHeight * 0.2
        }
        const isInteractive = check(hero) || check(buy)
        setInteractive(isInteractive)
        setSpinning(!isInteractive)
        if (wrap) {
          if (isInteractive) {
            wrap.classList.add('ring-canvas-interactive')
          } else {
            wrap.classList.remove('ring-canvas-interactive')
          }
        }
      }

      // Set initial hero pose after ring mounts
      setTimeout(() => {
        const group = ringRef.current?.group
        if (group) {
          gsapInstance.set(group.position, { x: POSES.hero.px, y: POSES.hero.py, z: POSES.hero.pz })
          gsapInstance.set(group.scale,    { x: BASE, y: BASE, z: BASE })
        }
      }, 800)

      // ─── ScrollTriggers ───────────────────────────────────────────

      ScrollTriggerInstance.create({
        trigger: '#about',
        start: 'top center',
        end: 'bottom center',
        onEnter:     () => animateTo(POSES.about),
        onEnterBack: () => animateTo(POSES.about),
        onLeaveBack: () => animateTo(POSES.hero),
      })

      ScrollTriggerInstance.create({
        trigger: '#benefits',
        start: 'top center',
        end: 'bottom center',
        onEnter:     () => animateTo(POSES.benefits),
        onEnterBack: () => animateTo(POSES.benefits),
        onLeaveBack: () => animateTo(POSES.about),
      })

      ScrollTriggerInstance.create({
        trigger: '#app',
        start: 'top center',
        end: 'bottom center',
        onEnter:     () => animateTo(POSES.app),
        onEnterBack: () => animateTo(POSES.app),
        onLeaveBack: () => animateTo(POSES.benefits),
      })

      ScrollTriggerInstance.create({
        trigger: '#unboxing',
        start: 'top center',
        onEnter:     () => fadeCanvas(0),
        onLeaveBack: () => fadeCanvas(1),
      })

      ScrollTriggerInstance.create({
        trigger: '#buy',
        start: 'top center',
        onEnter: () => {
          fadeCanvas(1)
          animateTo(POSES.buy)
        },
        onLeaveBack: () => {
          fadeCanvas(0)
          animateTo(POSES.app)
        },
      })

      ScrollTriggerInstance.create({
        trigger: '#testimonials',
        start: 'top center',
        onEnter: () => {
          if (wrap) gsapInstance.to(wrap, { opacity: 0, duration: 0.5, overwrite: true })
        },
        onLeaveBack: () => {
          if (wrap) gsapInstance.to(wrap, { opacity: 1, duration: 0.5, overwrite: true })
          animateTo(POSES.buy)
        },
      })

      ScrollTriggerInstance.create({
        trigger: '#premium-banner',
        start: 'top center',
        onEnter:     () => { if (wrap) wrap.style.visibility = 'hidden' },
        onLeaveBack: () => { if (wrap) wrap.style.visibility = 'visible' },
      })

      ScrollTriggerInstance.addEventListener('refresh', updateInteractive)
      window.addEventListener('scroll', updateInteractive, { passive: true })
      updateInteractive()
      ScrollTriggerInstance.refresh()
    }

    init()

    return () => {
      if (updateInteractive) {
        window.removeEventListener('scroll', updateInteractive)
      }
      if (ScrollTriggerInstance) {
        ScrollTriggerInstance.getAll().forEach((t: any) => t.kill())
      }
    }
  }, [mounted])

  if (!mounted) return null

  return (
    <div
      ref={canvasWrapRef}
      className={cn('ring-canvas')}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} />
        <directionalLight position={[-5, -3, -5]} intensity={0.4} color="#7DD3FC" />
        <Ring3D
          ref={handleRingRef}
          spinning={spinning}
          interactive={interactive}
          freeDrift={false}
        />
      </Canvas>
    </div>
  )
}
