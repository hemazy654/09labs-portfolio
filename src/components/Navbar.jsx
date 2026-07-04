import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { io, scrollToId } from '../lib/state'
import { EASE } from '../lib/ui'
import { BRAND } from '../lib/brand'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certs', href: '#credentials' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ start }) {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = 0
    let raf
    const loop = () => {
      const y = io.scroll
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160)
        last = y
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (open) io.lenis?.stop()
    else io.lenis?.start()
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => scrollToId(href))
  }

  return (
    <>
      <motion.header
        className={`nav ${hidden && !open ? 'is-hidden' : ''}`}
        initial={{ y: -90, opacity: 0 }}
        animate={start ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.45, ease: EASE }}
      >
        <nav className="nav-inner" aria-label="Primary">
          <a className="nav-brand" href="#top" onClick={(e) => go(e, '#top')} data-hover aria-label="09LABS — home">
            <img className="brand-logo" src={BRAND.logo} alt="09LABS logo" width="30" height="30" />
            <b>09<i>LABS</i></b>
          </a>
          <ul className="nav-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a className="nav-link" href={l.href} onClick={(e) => go(e, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a
            className="nav-status"
            href={BRAND.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="Open for work — message on WhatsApp"
            data-hover
          >
            <span className="dot" aria-hidden />
            <span>Open for work</span>
          </a>
          <button
            className="nav-burger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i style={{ transform: open ? 'translateY(3.5px) rotate(45deg)' : 'none' }} />
            <i style={{ transform: open ? 'translateY(-3px) rotate(-45deg)' : 'none' }} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 18 }}
                  transition={{ duration: 0.55, delay: 0.08 + i * 0.06, ease: EASE }}
                >
                  <a className="m-link" href={l.href} onClick={(e) => go(e, l.href)}>
                    <span className="idx">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.div>
              ))}
            </nav>
            <a className="m-cta" href={BRAND.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} data-hover>
              <span className="dot" aria-hidden /> Open for work — message on WhatsApp
            </a>
            <div className="m-foot mono">09LABS — BUILDING INTELLIGENT SYSTEMS</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
