import { useRef, useCallback } from 'react'
import { motion, useSpring } from 'framer-motion'

/** Magnetic wrapper — children gravitate toward the cursor and spring back on leave. */
export default function Magnetic({ children, strength = 0.32, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.25 })
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.25 })

  const onMove = useCallback((e) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }, [strength, x, y])

  const onLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x, y, display: 'inline-block' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}
