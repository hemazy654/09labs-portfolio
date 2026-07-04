import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { io } from '../lib/state'
import AICore from './AICore'
import Particles from './Particles'

/** Camera rig: cinematic dolly-in on boot + soft parallax tied to the mouse. */
function Rig({ children }) {
  const ref = useRef()
  const lights = useRef({})

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (io.booted && io.bootT == null) io.bootT = t

    // Dolly from z16 → z11 once booted
    let target = 16
    if (io.bootT != null) {
      const k = Math.min(1, (t - io.bootT) / 2.2)
      target = 16 - 5 * (1 - Math.pow(1 - k, 3))
    }
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, target, 2.5, dt)

    if (ref.current) {
      ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, io.mx * 0.1, 3, dt)
      ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, -io.my * 0.07, 3, dt)
    }

    // Mouse-reactive lighting — the key lights lean toward the cursor
    const { cyan, violet } = lights.current
    if (cyan) {
      cyan.position.x = 5 + io.mx * 2.5
      cyan.position.y = 2.5 - io.my * 2
      cyan.intensity = 2.3 + io.mx * 0.5
    }
    if (violet) {
      violet.position.x = -6 - io.mx * 2
      violet.intensity = 1.7 - io.mx * 0.4
    }
  })

  return (
    <group ref={ref}>
      <ambientLight intensity={0.32} />
      <pointLight ref={(el) => (lights.current.cyan = el)} color="#54c8ff" position={[5, 2.5, 6]} intensity={2.3} decay={0} />
      <pointLight ref={(el) => (lights.current.violet = el)} color="#6f93d6" position={[-6, -2, 4]} intensity={1.6} decay={0} />
      <pointLight color="#dff3ff" position={[0, 5, -7]} intensity={1.0} decay={0} />
      {children}
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 42, position: [0, 0, 16], near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Suspense fallback={null}>
        <Rig>
          <AICore />
          <Particles />
        </Rig>
      </Suspense>
    </Canvas>
  )
}
