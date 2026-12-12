import React, { useId } from 'react'
import classNames from 'clsx'

/**
 * A Christmas tree with a gold star and three strings of blinking lights: the same drawing as
 * the LockinMinder app's (ChristmasTreeDrawing in HolidayDecorations.swift), 120 × 160 units.
 * The lights hold still, all on, for visitors who prefer reduced motion. Decoration only.
 */

const CENTER_X = 60

// Red, gold, blue, pink and warm white bulbs, in turn along each string
const BULB_COLORS = ['#FF4B4B', '#FFD25A', '#4EA8FF', '#FF7BC8', '#FFF3C4']

// Bottom first, so each tier overlaps the one below
const TIERS = [
  { apexY: 72, baseY: 136, halfWidth: 52, light: '#2E9A5E', dark: '#175C38' },
  { apexY: 46, baseY: 98, halfWidth: 38, light: '#36A867', dark: '#1A6640' },
  { apexY: 24, baseY: 62, halfWidth: 24, light: '#41B572', dark: '#1E7047' },
]

const STRINGS = [
  { start: [47, 44], control: [60, 56], end: [75, 50], bulbs: 4 },
  { start: [37, 76], control: [58, 94], end: [84, 82], bulbs: 6 },
  { start: [28, 110], control: [56, 134], end: [94, 118], bulbs: 8 },
]

// A point a fraction t of the way along a string's curve
const pointOn = ({ start, control, end }, t) => {
  const u = 1 - t
  return [0, 1].map((axis) => u * u * start[axis] + 2 * u * t * control[axis] + t * t * end[axis])
}

const BULBS = STRINGS.flatMap((string) =>
  Array.from({ length: string.bulbs }, (_, i) => pointOn(string, (i + 0.5) / string.bulbs))
)

// Each bulb blinks at its own pace, like the app's lights
const blinkTiming = (index) => {
  const period = 1.1 + (index % 4) * 0.35
  const phase = ((index * 7) % 11) / 11
  return { animationDuration: `${period}s`, animationDelay: `${-(phase * period).toFixed(2)}s` }
}

const STAR = Array.from({ length: 10 }, (_, corner) => {
  const radius = corner % 2 === 0 ? 11 : 4.6
  const angle = -Math.PI / 2 + (corner * Math.PI) / 5
  return `${(CENTER_X + Math.cos(angle) * radius).toFixed(2)},${(
    16 +
    Math.sin(angle) * radius
  ).toFixed(2)}`
}).join(' ')

const ChristmasTree = ({ className }) => {
  const id = useId().replace(/:/g, '')

  return (
    <svg
      viewBox="0 0 120 160"
      className={classNames('overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {TIERS.map(({ apexY, baseY, halfWidth, light, dark }, i) => (
          <linearGradient
            key={i}
            id={`${id}-tier${i}`}
            gradientUnits="userSpaceOnUse"
            x1={CENTER_X - halfWidth}
            y1={apexY}
            x2={CENTER_X + halfWidth}
            y2={baseY}
          >
            <stop offset="0" stopColor={light} />
            <stop offset="1" stopColor={dark} />
          </linearGradient>
        ))}
        {BULB_COLORS.map((color, i) => (
          <radialGradient key={color} id={`${id}-glow${i}`}>
            <stop offset="0" stopColor={color} stopOpacity="0.75" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        ))}
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#FFE08A" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Trunk */}
      <rect x={CENTER_X - 8} y="130" width="16" height="22" rx="3" fill="#7B4B2A" />

      {/* Tiers, each with a bottom edge that droops like a branch */}
      {TIERS.map(({ apexY, baseY, halfWidth }, i) => (
        <path
          key={i}
          d={`M${CENTER_X} ${apexY} L${CENTER_X - halfWidth} ${baseY} Q${CENTER_X} ${baseY + 9} ${
            CENTER_X + halfWidth
          } ${baseY} Z`}
          fill={`url(#${id}-tier${i})`}
        />
      ))}

      {/* The strings' wire */}
      {STRINGS.map(({ start, control, end }, i) => (
        <path
          key={i}
          d={`M${start[0]} ${start[1]} Q${control[0]} ${control[1]} ${end[0]} ${end[1]}`}
          fill="none"
          stroke="#F2D28B"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
      ))}

      {/* Bulbs: a glow that blinks, and the bulb itself, which never goes fully dark */}
      {BULBS.map(([x, y], i) => {
        const colorIndex = i % BULB_COLORS.length
        const timing = blinkTiming(i)
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="7"
              fill={`url(#${id}-glow${colorIndex})`}
              className="animate-twinkle motion-reduce:animate-none"
              style={timing}
            />
            <circle
              cx={x}
              cy={y}
              r="2.4"
              fill={BULB_COLORS[colorIndex]}
              className="animate-twinkle-bulb motion-reduce:animate-none"
              style={timing}
            />
          </g>
        )
      })}

      {/* The star, glowing gently */}
      <circle
        cx={CENTER_X}
        cy="16"
        r="17"
        fill={`url(#${id}-halo)`}
        className="animate-star-glow motion-reduce:animate-none"
      />
      <polygon points={STAR} fill="#FFD45C" stroke="#E9A023" strokeWidth="0.8" />
    </svg>
  )
}

export default ChristmasTree
