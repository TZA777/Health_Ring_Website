'use client'

import React, { useRef, forwardRef, useImperativeHandle, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { PresentationControls, Environment, ContactShadows, useGLTF, Bounds } from '@react-three/drei'
import * as THREE from 'three'

export interface Ring3DHandle {
  readonly group: THREE.Group | null
}

interface Ring3DProps {
  spinning?: boolean
  interactive?: boolean
  freeDrift?: boolean
}

const Ring3D = forwardRef<Ring3DHandle, Ring3DProps>(function Ring3D(
  { spinning = true, interactive = false, freeDrift = false },
  ref
) {
  const outerRef = useRef<THREE.Group>(null)
  const middleRef = useRef<THREE.Group>(null)
  const innerRef = useRef<THREE.Group>(null)
  const clockRef = useRef(0)

  useImperativeHandle(ref, () => ({
    get group() { return outerRef.current }
  }))

  useFrame((_, delta) => {
    clockRef.current += delta
    const t = clockRef.current

    if (!middleRef.current) return

    // Ambient idle motion on middle group
    if (spinning) {
      // Outer Y spin
      if (outerRef.current) {
        outerRef.current.rotation.y += delta * 0.4
      }
      // Hover bob
      middleRef.current.position.y = Math.sin(t * 1.2) * 0.072
      // Organic tilt
      middleRef.current.rotation.x = Math.sin(t * 0.7) * 0.06
      middleRef.current.rotation.z = Math.cos(t * 0.5) * 0.04
    }

    // Free drift (currently OFF per spec)
    if (freeDrift && middleRef.current) {
      middleRef.current.position.x =
        Math.sin(t * 0.41) * 0.22 + Math.sin(t * 0.27 + 1.2) * 0.14
      middleRef.current.position.y =
        Math.cos(t * 0.53) * 0.20 + Math.sin(t * 0.31 + 0.7) * 0.12
    }
  })

  // Load the actual GLTF model
  const { scene } = useGLTF('/models/aura-ring.glb')

  return (
    <group ref={outerRef}>
      {/* User interaction layer */}
      <group ref={middleRef}>
        <PresentationControls
          global
          snap
          zoom={1}
          rotation={[0, 0.25, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
          enabled={interactive}
        >
          {/* The real GLB model, scaled to fit 1x1 box so GSAP movements work */}
          <Bounds fit clip observe margin={1} ref={innerRef}>
            <primitive object={scene} />
          </Bounds>
        </PresentationControls>
      </group>

      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.35}
        scale={3}
        blur={2.5}
        far={4}
      />
      <Environment preset="city" />
    </group>
  )
})

Ring3D.displayName = 'Ring3D'
export default Ring3D
