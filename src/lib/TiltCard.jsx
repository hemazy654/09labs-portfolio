import { useRef, useCallback } from 'react'
import { motion, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion'

/**
 * 3D tilt card with a holographic glare that tracks the cursor.
 * Wrap any glass panel to make it feel physical.
 */
export default function TiltCard({ children, max = 8, glare = true, className = '', style }) {
  const ref = useRef(null)
  const rx = useSpring(0, { stiffness: 160, damping: 18, mass: 0.4 })
  const ry = useSpring(0, { stiffness: 160, damping: 18, mass: 0.4 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)

  const onMove = useCallback((e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set((0.5 - py) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
  }, [max, rx, ry, gx, gy])

  const onLeave = useCallback(() => { rx.set(0); ry.set(0) }, [rx, ry])

  const glareBg = useMotionTemplate`radial-gradient(480px circle at ${gx}% ${gy}%, rgba(124, 200, 255, 0.13), transparent 62%)`

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: 'preserve-3d', ...style }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
      {glare && <motion.div aria-hidden className="tilt-glare" style={{ background: glareBg }} />}
    </motion.div>
  )
}
