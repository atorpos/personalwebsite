import React, { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/lib/holiday'

/**
 * Snow falling over the page, drawn on one canvas that ignores the pointer. Each flake is a
 * six-armed ice crystal that turns slowly as it drifts down, like the app's (SnowfallView in
 * HolidayDecorations.swift): near ones bigger, faster and brighter. Left out for visitors who
 * prefer reduced motion; the browser pauses it in background tabs.
 */

/**
 * Three kinds of crystal, the same as the app's. Every arm has side branches at 60°, each given
 * as [where along the arm, how long], with 1 the length of an arm; some have a hexagon in the middle.
 */
export const SNOWFLAKE_SHAPES = [
  // Fern-like: two pairs of branches
  {
    branches: [
      [0.42, 0.32],
      [0.68, 0.22],
    ],
    hexagon: 0,
  },
  // A plate with one pair of long branches
  { branches: [[0.6, 0.28]], hexagon: 0.28 },
  // A star with short branches near the tips
  {
    branches: [
      [0.55, 0.2],
      [0.8, 0.12],
    ],
    hexagon: 0,
  },
]

const BRANCH_ANGLE = Math.PI / 3

/** A crystal's outline as lines, centered on 0,0 with arms 1 long */
const crystalPath = ({ branches, hexagon }) => {
  const path = new Path2D()

  for (let arm = 0; arm < 6; arm++) {
    const angle = (arm * Math.PI) / 3
    const dx = Math.cos(angle)
    const dy = Math.sin(angle)
    path.moveTo(0, 0)
    path.lineTo(dx, dy)

    for (const [at, length] of branches) {
      for (const side of [-1, 1]) {
        const branchAngle = angle + side * BRANCH_ANGLE
        path.moveTo(dx * at, dy * at)
        path.lineTo(
          dx * at + Math.cos(branchAngle) * length,
          dy * at + Math.sin(branchAngle) * length
        )
      }
    }
  }

  if (hexagon) {
    path.moveTo(hexagon, 0)
    for (let corner = 1; corner < 6; corner++) {
      const angle = (corner * Math.PI) / 3
      path.lineTo(Math.cos(angle) * hexagon, Math.sin(angle) * hexagon)
    }
    path.closePath()
  }

  return path
}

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
    // From the center to the tip of an arm
    radius: 3.5 + depth * 7,
    speed: 20 + depth * 45,
    opacity: 0.45 + depth * 0.5,
    swayAmplitude: 4 + random() * 14,
    swayPeriod: 3 + random() * 4,
    phase: random(),
    shape: Math.floor(random() * SNOWFLAKE_SHAPES.length),
    rotation: random() * 2 * Math.PI,
    // Radians per second, either way round
    spin: (random() - 0.5) * 1.2,
  }
}

// About one flake per 15,000 square pixels: ~85 on a laptop, ~25 on a phone
const flakeCountFor = (width, height) =>
  Math.round(Math.min(100, Math.max(24, (width * height) / 15000)))

const Snowfall = () => {
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) return
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!context) return

    const shapes = SNOWFLAKE_SHAPES.map(crystalPath)
    let width = 0
    let height = 0
    let ratio = 1
    let flakes = []
    let frame = 0
    const start = performance.now()

    const resize = () => {
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      flakes = Array.from({ length: flakeCountFor(width, height) }, (_, i) => makeFlake(i))
    }

    const draw = (now) => {
      const seconds = (now - start) / 1000
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.strokeStyle = '#ffffff'
      context.lineCap = 'round'
      context.lineJoin = 'round'

      for (const flake of flakes) {
        const size = flake.radius
        const margin = size * 2
        const travel = height + margin * 2
        const y = ((flake.startY * travel + flake.speed * seconds) % travel) - margin
        const x =
          flake.x * width +
          Math.sin((seconds / flake.swayPeriod + flake.phase) * 2 * Math.PI) * flake.swayAmplitude
        const angle = flake.rotation + flake.spin * seconds
        const cos = Math.cos(angle) * size * ratio
        const sin = Math.sin(angle) * size * ratio

        // Turned and scaled so the crystal's arms are `size` pixels long; the line width is in
        // the crystal's own units, so it's divided by the size
        context.setTransform(cos, sin, -sin, cos, x * ratio, y * ratio)
        context.globalAlpha = flake.opacity
        context.lineWidth = Math.max(0.9, size * 0.14) / size
        context.stroke(shapes[flake.shape])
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
