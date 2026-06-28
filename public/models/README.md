This directory contains the AURA Ring 3D model.

To use the real model:
1. Download your Meshy AI GLB export as `aura-ring.glb`
2. Place it here: public/models/aura-ring.glb
3. In Ring3D.tsx, replace the procedural geometry with:

   import { useGLTF } from '@react-three/drei'
   const { scene } = useGLTF('/models/aura-ring.glb')
   // Then render: <primitive object={scene} />
