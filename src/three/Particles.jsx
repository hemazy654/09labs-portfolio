import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { io } from '../lib/state'

const PALETTE = [
  new THREE.Color('#67d4ff'),
  new THREE.Color('#67d4ff'),
  new THREE.Color('#8fb6ff'),
  new THREE.Color('#e9f4ff'),
]

/** Ambient starfield shell that persists behind the whole site with mouse + scroll parallax. */
export default function Particles() {
  const ref = useRef()
  const { size } = useThree()
  const count = size.width < 760 ? 650 : 1500

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const v = new THREE.Vector3()
    for (let i = 0; i < count; i++) {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1)
      if (v.lengthSq() < 0.001) v.set(0.3, 0.7, 0.2)
      v.normalize().multiplyScalar(8 + Math.pow(Math.random(), 0.7) * 14)
      pos.set([v.x, v.y, v.z], i * 3)
      const c = PALETTE[(Math.random() * PALETTE.length) | 0]
      const dim = 0.45 + Math.random() * 0.55
      col.set([c.r * dim, c.g * dim, c.b * dim], i * 3)
    }
    return [pos, col]
  }, [count])

  useFrame((_, dt) => {
    const p = ref.current
    if (!p) return
    p.rotation.y += dt * 0.014
    p.rotation.x = THREE.MathUtils.damp(p.rotation.x, -io.my * 0.06 + io.scroll * 0.00012, 2, dt)
    p.rotation.z = THREE.MathUtils.damp(p.rotation.z, io.mx * 0.03, 2, dt)
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
