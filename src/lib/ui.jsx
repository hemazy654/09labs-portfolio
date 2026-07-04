import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'

export const EASE = [0.16, 1, 0.3, 1]

/** Fade + rise on scroll into view. */
export function FadeUp({ children, delay = 0, y = 32, className = '', as = 'div', ...rest }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.95, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Cinematic per-line masked reveal with a slight 3D fold. */
export function RevealLines({ lines, className = '', delay = 0, step = 0.11, as: Tag = 'h2' }) {
  return (
    <Tag className={`reveal-lines ${className}`}>
      {lines.map((line, i) => (
        <span className="reveal-mask" key={i}>
          <motion.span
            className="reveal-line"
            initial={{ y: '115%', rotateX: -35, opacity: 0 }}
            whileInView={{ y: '0%', rotateX: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 1.05, delay: delay + i * step, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Section kicker: `01 // IDENTITY` + rule + headline. */
export function SectionHeading({ index, code, lines, blurb, align = 'left' }) {
  return (
    <header className={`sec-head sec-head--${align}`}>
      <FadeUp className="sec-kicker" y={16}>
        <span className="mono sec-kicker-label">{index} <i>//</i> {code}</span>
        <span className="sec-kicker-rule" aria-hidden />
      </FadeUp>
      <RevealLines lines={lines} className="sec-title" />
      {blurb && (
        <FadeUp delay={0.25} y={20}>
          <p className="sec-blurb">{blurb}</p>
        </FadeUp>
      )}
    </header>
  )
}

/** Animated counter — counts up when scrolled into view. */
export function Counter({ to, suffix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return <span ref={ref} className={className}>{val}{suffix}</span>
}
