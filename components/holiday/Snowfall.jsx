import React, { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/holiday'

/**
 * Snow falling over the page, drawn on one canvas that ignores the pointer. Flakes drift like
 * the app's (SnowfallView in HolidayDecorations.swift): near ones bigger, faster and brighter.
 * Left out for visitors who prefer reduced motion; the browser pauses it in background tabs.
 */

// A small seeded random generator (mulberry32), so the snow is the same on every visit
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const makeFlake = (index) => {
  const random = seeded(index + 1)
  const x = random()
  const startY = random()
  const depth = random()
  return {
    x,
    startY,
    radius: 1 + depth * 2.4,
    speed: 20 + depth * 45,
    opacity: 0.4 + depth * 0.5,
    swayAmplitude: 4 + random() * 14,
    swayPeriod: 3 + random() * 4,
    phase: random(),
  }
}

// About one flake per 11,000 square pixels: ~120 on a laptop, ~30 on a phone
const flakeCountFor = (width, height) =>
  Math.round(Math.min(140, Math.max(30, (width * height) / 11000)))

const Snowfall = () => {
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context) return

    let width = 0
    let height = 0
    let flakes = []
    let frame = 0
    const start = performance.now()

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      flakes = Array.from({ length: flakeCountFor(width, height) }, (_, i) => makeFlake(i))
    }

    const draw = (now) => {
      const seconds = (now - start) / 1000
      context.clearRect(0, 0, width, height)
      context.fillStyle = '#ffffff'

      for (const flake of flakes) {
        const margin = flake.radius * 2
        const travel = height + margin * 2
        const y = ((flake.startY * travel + flake.speed * seconds) % travel) - margin
        const sway =
          Math.sin((seconds / flake.swayPeriod + flake.phase) * 2 * Math.PI) * flake.swayAmplitude
        context.globalAlpha = flake.opacity
        context.beginPath()
        context.arc(flake.x * width + sway, y, flake.radius, 0, 2 * Math.PI)
        context.fill()
      }

      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reducedMotion])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      // Under the menu (z-50), over the page
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  )
}

export default Snowfall
