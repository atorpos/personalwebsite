import React from 'react'
import classNames from 'clsx'
import ChristmasTree from '@/components/holiday/ChristmasTree'

/**
 * The app icon, which at Christmas becomes a present under a tree. The tree grows in the same
 * square the icon fills the rest of the year, so nothing around it moves when it appears.
 */
const ChristmasIcon = ({ isChristmas, children }) => (
  <div className="relative">
    {isChristmas && (
      <ChristmasTree className="absolute bottom-0 left-0 h-full w-auto animate-fade-in" />
    )}
    <div
      className={classNames(
        'relative origin-bottom-right transition-transform duration-700 ease-out',
        isChristmas && 'scale-[0.56]'
      )}
    >
      {children}
    </div>
  </div>
)

export default ChristmasIcon
