import { useEffect, useRef } from 'react'

/**
 * Custom cursor (dot + trailing ring) and the global ambient light
 * that follows the pointer. Renders nothing on touch devices.
 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const lightRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let tx = innerWidth / 2, ty = innerHeight / 2
    let rx = tx, ry = ty
    let lx = tx, ly = ty
    let raf

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      const hot = e.target.closest?.('a, button, [data-hover]')
      ringRef.current?.classList.toggle('is-hover', !!hot)
    }

    const loop = () => {
      rx += (tx - rx) * 0.16
      ry += (ty - ry) * 0.16
      lx += (tx - lx) * 0.06
      ly += (ty - ly) * 0.06
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      if (lightRef.current) lightRef.current.style.transform = `translate3d(${lx}px, ${ly}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={lightRef} className="ambient-light" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  )
}
