import * as THREE from 'three'

const cache = new Map()

/** Soft radial glow texture generated on a canvas — cheap halo without postprocessing. */
export function glowTexture(inner = 'rgba(110, 200, 255, 0.85)', outer = 'rgba(110, 200, 255, 0)') {
  const key = inner + outer
  if (cache.has(key)) return cache.get(key)

  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, inner)
  grad.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.25)'))
  grad.addColorStop(1, outer)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  cache.set(key, tex)
  return tex
}
