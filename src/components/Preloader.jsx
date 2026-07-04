import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BRAND } from '../lib/brand'

const BOOT_LINES = [
  'INITIALIZING 09LABS.OS',
  'CALIBRATING NEURAL LATTICE',
  'LINKING DISTRIBUTED CORES',
  'COMPILING INTERFACE SHADERS',
  'ESTABLISHING SECURE UPLINK',
  'ALL SYSTEMS NOMINAL',
]

const MIN_DURATION = 2200

/** Boot-sequence loading screen — counts to 100 while fonts & the three.js chunk warm up. */
export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [line, setLine] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    const start = performance.now()
    let raf
    let fontsReady = false
    document.fonts?.ready.then(() => { fontsReady = true }).catch(() => { fontsReady = true })

    const tick = (now) => {
      const t = Math.min(1, (now - start) / MIN_DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      // Hold at 99 until fonts resolve, then complete
      const target = t >= 1 && !fontsReady ? 99 : Math.round(eased * 100)
      setPct(target)
      if (t >= 1 && fontsReady && target >= 100) {
        if (!doneRef.current) {
          doneRef.current = true
          setTimeout(onDone, 380)
        }
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const lineTimer = setInterval(() => {
      setLine((l) => Math.min(l + 1, BOOT_LINES.length - 1))
    }, MIN_DURATION / BOOT_LINES.length)

    // Failsafe: never strand the visitor on the boot screen
    const failsafe = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true
        onDone()
      }
    }, MIN_DURATION + 3000)

    return () => { cancelAnimationFrame(raf); clearInterval(lineTimer); clearTimeout(failsafe) }
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      role="status"
      aria-label="Loading"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
    >
      <span className="preloader-corner tl" aria-hidden />
      <span className="preloader-corner tr" aria-hidden />
      <span className="preloader-corner bl" aria-hidden />
      <span className="preloader-corner br" aria-hidden />

      <div className="preloader-brand">
        <span className="dot" />
        <span className="mono">09LABS.OS — v5.2.1</span>
      </div>

      <motion.div className="preloader-center" exit={{ opacity: 0, y: -28, transition: { duration: 0.4 } }}>
        <img className="preloader-logo" src={BRAND.logo} alt="09LABS" width="76" height="76" />
        <div className="preloader-pct">
          {pct}<sup>%</sup>
        </div>
        <div className="preloader-line mono" aria-live="polite">{BOOT_LINES[line]}</div>
        <div className="preloader-bar">
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </motion.div>

      <div className="preloader-foot">
        <span className="mono">SECURE CHANNEL</span>
        <span className="mono">EST. CONNECTION — 09F.4A</span>
      </div>
    </motion.div>
  )
}
