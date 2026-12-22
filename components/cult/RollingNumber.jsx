import React from 'react'
import { useInView } from 'react-intersection-observer'

// cult-ui's spring: quick at first, then settling without a bounce
const MASS = 0.8
const STIFFNESS = 75
const DAMPING = 15
const STEP = 1 / 240

// "10+" -> 10 and "+"; "1,200" -> 1200 with its comma. Texts that aren't one whole number stay as they are
const parse = (text) => {
  const match = String(text ?? '')
    .trim()
    .match(/^(\D{0,3}?)(\d{1,3}(?:,\d{3})+|\d+)([^\d.,]*)$/)
  if (!match) return null
  const [, before, digits, after] = match
  return { before, value: Number(digits.replace(/,/g, '')), commas: digits.includes(','), after }
}

/**
 * A figure that counts up from 0 when it's first seen (cult-ui's rolling-number). The page has the
 * figure itself, for search engines, screen readers and visitors who asked for less motion.
 */
const RollingNumber = ({ children }) => {
  const text = String(children ?? '')
  const [shown, setShown] = React.useState(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })

  React.useEffect(() => {
    const number = parse(text)
    // 1 has nothing to count
    if (!number || number.value < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { before, value, commas, after } = number
    const show = (n) => setShown(before + (commas ? n.toLocaleString('en-US') : n) + after)
    if (!inView) return show(0)

    let position = 0
    let speed = 0
    let last
    let frame = requestAnimationFrame(function tick(now) {
      // After a pause, e.g. in another tab, go on from where it was
      let time = Math.min((now - (last ?? now)) / 1000, 0.1)
      last = now
      for (; time > 0; time -= STEP) {
        speed += ((STIFFNESS * (value - position) - DAMPING * speed) / MASS) * STEP
        position += speed * STEP
      }
      if (Math.abs(value - position) < 0.5 && Math.abs(speed) < value / 10) return setShown(null)
      show(Math.max(0, Math.min(value, Math.round(position))))
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [text, inView])

  return (
    <span ref={ref} className="tabular-nums text-inherit">
      {shown === null ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">{shown}</span>
        </>
      )}
    </span>
  )
}

export default RollingNumber
