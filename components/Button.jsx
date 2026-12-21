import classNames from 'clsx'
import React from 'react'
import LoadingDots from '@/components/LoadingDots'
import TextureButton from '@/components/cult/TextureButton'

const SIZES = {
  xs: 'px-4 py-2 text-sm',
  sm: 'px-6 py-3 text-sm',
  md: 'px-8 py-4 text-base',
  lg: 'px-10 py-5 text-lg',
  xl: 'px-12 py-6 text-xl',
}

/** The site's button, a link unless `as` says otherwise. While `disabled`, dots show it's busy */
const Button = React.forwardRef((props, ref) => {
  const {
    variant = 'white',
    size = 'md',
    disabled = false,
    className,
    as = 'a',
    children,
    ...rest
  } = props

  return (
    <TextureButton
      ref={ref}
      as={as}
      variant={variant}
      className={classNames(
        'not-prose peer md:peer-even:ml-6',
        disabled && 'pointer-events-none',
        className
      )}
      faceClassName={SIZES[size] || SIZES.md}
      disabled={disabled}
      {...rest}
    >
      <span className={classNames('text-center', { invisible: disabled })}>{children}</span>
      {disabled && <LoadingDots className="absolute left-0 top-0 h-full w-full" />}
    </TextureButton>
  )
})

Button.displayName = 'Button'

export default Button
