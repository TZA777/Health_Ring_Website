# AURA Site

Premium scroll-driven product website for AURA Ring 2.

## Quick start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS v3 with custom design tokens
- GSAP 3 + ScrollTrigger (callback-based)
- @studio-freight/lenis smooth scroll
- @react-three/fiber + @react-three/drei (3D ring)
- motion (Framer Motion v11)
- Radix UI primitives

## 3D Ring

The ring uses a procedural THREE.js TorusGeometry as a fallback. To use the
real GLB, drop `aura-ring.glb` into `public/models/` and update `Ring3D.tsx`
to use `useGLTF('/models/aura-ring.glb')`.

## Deploy

```bash
netlify deploy --build --prod
```
"# Health_Ring_Website" 
