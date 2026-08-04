import { Component, lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { io } from './lib/state'
import useLenis from './lib/useLenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Capabilities from './components/Capabilities'
import About from './components/About'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FeedbackPrompt from './components/FeedbackPrompt'

// The three.js bundle loads in parallel behind the preloader
const Scene = lazy(() => import('./three/Scene'))

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const webglAvailable = () => {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

/** If the GPU/context dies for any reason, drop the 3D layer instead of the whole site. */
class GlBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const skipBoot = () =>
  typeof window !== 'undefined' && /[?&]instant\b/.test(window.location.search)

export default function App() {
  const [reduced] = useState(prefersReduced)
  const [gl] = useState(webglAvailable)
  const [booted, setBooted] = useState(skipBoot)

  useEffect(() => { if (booted) io.booted = true }, [booted])

  useLenis(!reduced)

  // Global pointer + viewport telemetry for the 3D rig and parallax layers
  useEffect(() => {
    const onMove = (e) => {
      io.mx = (e.clientX / window.innerWidth) * 2 - 1
      io.my = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onResize = () => { io.vh = window.innerHeight }
    onResize()
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Reduced motion: skip the boot sequence entirely
  useEffect(() => {
    if (reduced && !booted) {
      io.booted = true
      setBooted(true)
    }
  }, [reduced, booted])

  const onBootDone = () => {
    io.booted = true
    setBooted(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#about">Skip to content</a>

      {!reduced && gl && (
        <div className="webgl" aria-hidden>
          <GlBoundary>
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </GlBoundary>
        </div>
      )}

      <Cursor />

      <AnimatePresence>
        {!booted && !reduced && <Preloader onDone={onBootDone} />}
      </AnimatePresence>

      <Navbar start={booted} />

      <main>
        <Hero start={booted} />
        <Capabilities />
        <About />
        <Skills />
        <Certifications />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <FeedbackPrompt />
      <div className="grain" aria-hidden />
    </MotionConfig>
  )
}
