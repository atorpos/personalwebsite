import classNames from 'clsx'

/**
 * Soft light behind a section that slowly drifts: radial gradients fading into each other (cult-ui's
 * bg-animated-gradient). Put it first in a `relative` parent; it fades out towards the bottom.
 */
const GradientAnimation = ({ className }) => (
  <div
    aria-hidden="true"
    className={classNames(
      'pointer-events-none absolute inset-x-0 top-0 overflow-hidden',
      '[-webkit-mask-image:linear-gradient(to_bottom,black,transparent)] [mask-image:linear-gradient(to_bottom,black,transparent)]',
      className
    )}
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(var(--color-alpha-500)_/_0.22),transparent_55%)]" />
    <div className="absolute inset-0 animate-gradient-fade bg-[radial-gradient(circle_at_72%_30%,rgb(var(--color-beta-500)_/_0.3),transparent_55%)] motion-reduce:animate-none" />
    <div className="absolute inset-0 animate-gradient-fade bg-[radial-gradient(circle_at_45%_5%,rgb(var(--color-alpha-400)_/_0.18),transparent_45%)] [animation-delay:-7s] motion-reduce:animate-none" />
  </div>
)

export default GradientAnimation
