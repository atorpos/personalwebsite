/** *************************************************************
 * The Christmas look of the LockinMinder pages: snow and a     *
 * tree with blinking lights (components/holiday), the same as  *
 * the app's (HolidaySeason.swift in the app's repository).     *
 ****************************************************************/

import { useEffect, useState } from 'react'

/** December 1 to January 6, in the visitor's own time zone */
export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 6)
}

// NEXT_PUBLIC_HOLIDAY_THEME=on (or off) shows (or hides) it whatever the date; ?holiday=on or
// ?holiday=off in a page's address does the same for one visit, e.g. to preview it in July
function forcedSetting() {
  const fromUrl = new URLSearchParams(window.location.search).get('holiday')
  const value = (fromUrl || process.env.NEXT_PUBLIC_HOLIDAY_THEME || '').toLowerCase()
  return value === 'on' ? true : value === 'off' ? false : null
}

/**
 * Whether to show the Christmas look. Decided in the browser after the page loads, so a page
 * built in November still turns festive on December 1; false while rendering on the server.
 */
export function useChristmas(enabled = true) {
  const [isChristmas, setIsChristmas] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const forced = forcedSetting()
    setIsChristmas(forced ?? isChristmasSeason())
  }, [enabled])

  return enabled && isChristmas
}

/** Whether the visitor asked for less motion (System Settings > Accessibility) */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}
