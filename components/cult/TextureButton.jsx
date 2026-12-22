import React from 'react'
import classNames from 'clsx'

/**
 * A button of two layers, a thin gradient edge around a gradient face (cult-ui's texture-button).
 * components/Button.jsx is this with the site's props; use that one.
 */

const EDGE = {
  white: 'bg-gradient-to-b from-white to-white/70 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]',
  black: 'bg-gradient-to-b from-omega-600 to-omega-700/60 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)]',
}

const FACE = {
  white:
    'bg-gradient-to-b from-omega-200 to-white text-omega-900 group-hover:from-white group-active:from-omega-300 group-active:to-omega-200',
  black:
    'bg-gradient-to-b from-omega-800 to-omega-700/90 text-omega-100 group-hover:from-omega-700 group-active:from-omega-800 group-active:to-omega-800',
}

const TextureButton = React.forwardRef(
  (
    { as: Component = 'button', variant = 'white', className, faceClassName, children, ...props },
    ref
  ) => (
    <Component
      ref={ref}
      className={classNames(
        'group relative inline-flex cursor-pointer select-none rounded-[12px] p-px no-underline',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-alpha focus-visible:ring-offset-2 focus-visible:ring-offset-omega-900',
        EDGE[variant],
        className
      )}
      {...props}
    >
      <span
        className={classNames(
          'flex h-full w-full items-center justify-center rounded-[11px] font-medium leading-normal',
          'transition-colors duration-200 ease-out',
          FACE[variant],
          faceClassName
        )}
      >
        {children}
      </span>
    </Component>
  )
)

TextureButton.displayName = 'TextureButton'

export default TextureButton
