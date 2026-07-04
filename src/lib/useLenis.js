import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { io } from './state'

gsap.registerPlugin(ScrollTrigger)

/** Lenis smooth scroll fused with GSAP's ticker so ScrollTrigger scrubs stay in sync. */
export default function useLenis(enabled) {
  useEffect(() => {
    if (!enabled) {
      const onScroll = () => { io.scroll = window.scrollY }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    io.lenis = lenis
    lenis.on('scroll', (e) => {
      io.scroll = e.scroll
      ScrollTrigger.update()
    })
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      io.lenis = null
    }
  }, [enabled])
}
