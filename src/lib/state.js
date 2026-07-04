/**
 * Shared imperative state bus — read inside rAF/useFrame loops
 * without triggering React re-renders.
 */
export const io = {
  mx: 0, // normalized mouse x  [-1, 1]
  my: 0, // normalized mouse y  [-1, 1]
  scroll: 0, // current scroll position (px)
  vh: typeof window !== 'undefined' ? window.innerHeight : 800,
  booted: false, // preloader finished → cinematic entrance begins
  bootT: null, // three.js clock time at boot (set by the Rig)
  lenis: null,
}

export function scrollToId(id) {
  const el = document.querySelector(id)
  if (!el) return
  if (io.lenis) io.lenis.scrollTo(el, { offset: -72, duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
