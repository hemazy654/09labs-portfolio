import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { io } from '../lib/state'
import { glowTexture } from './glow'

const smooth = (t) => t * t * (3 - 2 * t)

function Ring({ radius, tilt, speed, color, satellite = true }) {
  const spin = useRef()
  useFrame((_, dt) => { if (spin.current) spin.current.rotation.z += dt * speed })
  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.008, 8, 180]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            userData={{ bo: 0.42 }}
          />
        </mesh>
        {satellite && (
          <group position={[radius, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshBasicMaterial color={color} transparent opacity={1} userData={{ bo: 1 }} />
            </mesh>
            <sprite scale={[0.45, 0.45, 0.45]}>
              <spriteMaterial
                map={glowTexture()}
                transparent
                opacity={0.7}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                userData={{ bo: 0.7 }}
              />
            </sprite>
          </group>
        )}
      </group>
    </group>
  )
}

/**
 * The HEMAZY core — a living AI nucleus:
 * distorted energy sphere, wireframe lattice shell, gyroscopic rings
 * with orbiting satellites, an orbital dust shell, and a soft halo.
 * Boots in cinematically, breathes, and drifts away as you scroll.
 */
export default function AICore() {
  const group = useRef()
  const inner = useRef()
  const wire = useRef()
  const orbit = useRef()
  const { size } = useThree()

  const desktop = size.width > 900
  const baseX = desktop ? 2.1 : 0
  // on small screens the core rises from below the CTAs instead of sitting behind the headline
  const baseY = desktop ? -0.15 : -3.1
  const baseScale = desktop ? 1 : 0.78

  const orbitPositions = useMemo(() => {
    const n = 220
    const pos = new Float32Array(n * 3)
    const v = new THREE.Vector3()
    for (let i = 0; i < n; i++) {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1)
      if (v.lengthSq() < 0.001) v.set(0.5, 0.5, 0.1)
      v.normalize().multiplyScalar(2.55 + Math.random() * 0.5)
      pos.set([v.x, v.y, v.z], i * 3)
    }
    return pos
  }, [])

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime

    // Cinematic boot: scale up with a soft overshoot once the preloader clears
    let boot = 0
    if (io.booted && io.bootT != null) {
      const k = Math.min(1, (t - io.bootT) / 1.7)
      boot = 1 + Math.sin(k * Math.PI * 0.5) * 0.0 // base
      boot = 1 - Math.pow(1 - k, 3)
      boot = boot * (1 + 0.06 * Math.sin(k * Math.PI)) // overshoot breath
    }

    // Scroll: the core drifts upward, shrinks and dissolves past the hero
    const p = smooth(THREE.MathUtils.clamp(io.scroll / (io.vh * 0.92), 0, 1))
    const fade = 1 - p

    const breathe = 1 + Math.sin(t * 1.4) * 0.035
    g.scale.setScalar(Math.max(0.0001, baseScale * boot * breathe * (1 - 0.4 * p)))
    g.position.x = baseX
    g.position.y = baseY + p * 2.6 + Math.sin(t * 0.8) * 0.06
    g.rotation.y = t * 0.06

    if (inner.current) {
      inner.current.rotation.y = t * 0.22
      inner.current.rotation.z = t * 0.07
    }
    if (wire.current) {
      wire.current.rotation.y = -t * 0.12
      wire.current.rotation.x = Math.sin(t * 0.3) * 0.18
    }
    if (orbit.current) {
      orbit.current.rotation.y = -t * 0.1
      orbit.current.rotation.x = t * 0.04
    }

    // Dissolve every material against its stored base opacity
    g.traverse((o) => {
      if (o.material && o.material.userData && o.material.userData.bo != null) {
        o.material.opacity = o.material.userData.bo * fade
      }
    })
    g.visible = fade > 0.01
  })

  return (
    <group ref={group} scale={0.0001}>
      {/* energy nucleus */}
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.05, 24]} />
        <MeshDistortMaterial
          color="#0c1430"
          emissive="#2f7eff"
          emissiveIntensity={1.18}
          roughness={0.2}
          metalness={0.5}
          distort={0.34}
          speed={1.7}
          transparent
          opacity={1}
          userData={{ bo: 1 }}
        />
      </mesh>

      {/* wireframe lattice shell */}
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial
          wireframe
          color="#56ccff"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          userData={{ bo: 0.14 }}
        />
      </mesh>

      {/* gyroscopic rings + satellites */}
      <Ring radius={2.05} tilt={[Math.PI / 2.4, 0.4, 0]} speed={0.5} color="#5bd1ff" />
      <Ring radius={2.35} tilt={[Math.PI / 1.9, -0.55, 0.2]} speed={-0.34} color="#cfe0ff" />
      <Ring radius={1.85} tilt={[0.35, 0.1, 0.5]} speed={0.72} color="#7fdcff" satellite={false} />

      {/* orbital dust */}
      <points ref={orbit}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.028}
          sizeAttenuation
          color="#9adcff"
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          userData={{ bo: 0.75 }}
        />
      </points>

      {/* halo */}
      <sprite scale={[7.5, 7.5, 7.5]}>
        <spriteMaterial
          map={glowTexture('rgba(64, 160, 255, 0.55)')}
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          userData={{ bo: 0.5 }}
        />
      </sprite>
    </group>
  )
}
