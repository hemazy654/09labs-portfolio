import { useEffect } from 'react'
import { motion, useSpring } from 'framer-motion'
import Magnetic from '../lib/Magnetic'
import { EASE } from '../lib/ui'
import { scrollToId } from '../lib/state'

/** Glass telemetry panel that drifts with the mouse at its own parallax depth. */
function HoloPanel({ className, depth = 14, delay = 0, floatDelay = '0s', start, children }) {
  const x = useSpring(0, { stiffness: 50, damping: 18 })
  const y = useSpring(0, { stiffness: 50, damping: 18 })

  useEffect(() => {
    const onMove = (e) => {
      x.set(((e.clientX / innerWidth) * 2 - 1) * depth)
      y.set(((e.clientY / innerHeight) * 2 - 1) * depth)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [depth, x, y])

  return (
    <motion.div
      className={`holo ${className}`}
      style={{ x, y }}
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={start ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 1.1, delay, ease: EASE }}
      aria-hidden
    >
      <div className="holo-float" style={{ animationDelay: floatDelay }}>{children}</div>
    </motion.div>
  )
}

const titleLine = {
  hidden: { y: '118%', rotateX: -32, opacity: 0 },
  show: (i) => ({
    y: '0%', rotateX: 0, opacity: 1,
    transition: { duration: 1.15, delay: 0.25 + i * 0.13, ease: EASE },
  }),
}

export default function Hero({ start }) {
  const anim = start ? 'show' : 'hidden'

  return (
    <section className="hero" id="top" aria-label="Intro">
      <div className="hero-inner container">
        <motion.p
          className="hero-kicker mono"
          variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.15, ease: EASE } } }}
          initial="hidden"
          animate={anim}
        >
          <span className="tick" aria-hidden />
          09LABS <i>//</i> SOFTWARE &amp; AI STUDIO
        </motion.p>

        <h1 className="hero-title reveal-lines">
          {['Building', 'Intelligent', <>Software <span className="grad-text">&amp; AI</span></>, <span className="grad-text" key="s">Systems</span>].map((line, i) => (
            <span className="reveal-mask" key={i}>
              <motion.span className="reveal-line" custom={i} variants={titleLine} initial="hidden" animate={anim}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.85, ease: EASE } } }}
          initial="hidden"
          animate={anim}
        >
          09LABS is a software &amp; AI studio. We turn hard problems into scalable apps,
          smart automation, and AI-powered systems that feel like the future.
        </motion.p>

        <motion.div
          className="hero-cta"
          variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 1, delay: 1.05, ease: EASE } } }}
          initial="hidden"
          animate={anim}
        >
          <Magnetic>
            <button className="btn btn--primary" onClick={() => scrollToId('#contact')} data-hover>
              <span className="btn-dot" aria-hidden /> Start a project
            </button>
          </Magnetic>
          <Magnetic>
            <button className="btn btn--ghost" onClick={() => scrollToId('#work')} data-hover>
              See our work
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Floating holographic telemetry */}
      <HoloPanel className="holo--a" depth={20} delay={1.25} start={start}>
        <div className="holo-head">
          <span className="mono">Neural core</span>
          <span className="dot" />
        </div>
        <div className="wave" aria-hidden>
          {Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ '--i': i }} />)}
        </div>
        <div className="holo-row" style={{ marginTop: 12 }}>
          <span className="mono">Throughput</span><b className="mono">1.21 GB/S</b>
        </div>
      </HoloPanel>

      <HoloPanel className="holo--b" depth={30} delay={1.4} floatDelay="-2.4s" start={start}>
        <div className="holo-head">
          <span className="mono">Sys.metrics</span>
          <span className="dot" />
        </div>
        <div className="holo-rows">
          <div className="holo-row ok"><span className="mono">Uptime</span><b>99.98%</b></div>
          <div className="holo-row"><span className="mono">Latency</span><b>38 MS</b></div>
          <div className="holo-row"><span className="mono">Agents</span><b>07 ACTIVE</b></div>
        </div>
      </HoloPanel>

      <HoloPanel className="holo--c" depth={42} delay={1.55} floatDelay="-4s" start={start}>
        <div className="holo-steps">
          <div className="holo-step done"><span className="st">✓</span> BUILD</div>
          <div className="holo-step done"><span className="st">✓</span> TEST</div>
          <div className="holo-step live"><span className="st">●</span> SHIP</div>
        </div>
      </HoloPanel>

      <motion.div
        className="hero-readout"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.2, delay: 1.6 } } }}
        initial="hidden"
        animate={anim}
        aria-hidden
      >
        <span className="mono">STUDIO: 09LABS <i>//</i> SOFTWARE &amp; AI</span>
        <span className="mono">FOUNDER: OBI EMMANUEL</span>
        <span className="mono">ORBIT: REMOTE / WORLDWIDE</span>
      </motion.div>

      <motion.div
        className="hero-meta"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1.2, delay: 1.7 } } }}
        initial="hidden"
        animate={anim}
      >
        <div className="hero-scroll" aria-hidden>
          <span className="lane"><i /></span>
          <span className="mono">Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  )
}
