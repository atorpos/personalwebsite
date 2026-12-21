import classNames from 'clsx'
import Image from '@/components/Image'

// Hairlines of light on the inside, and shadows of 2, 4 and 8 px under it
const LAYERS =
  'shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_0_0_1px_rgba(255,255,255,0.04)_inset,0_0_0_1px_rgba(0,0,0,0.12),0_2px_2px_0_rgba(0,0,0,0.1),0_4px_4px_0_rgba(0,0,0,0.1),0_8px_8px_0_rgba(0,0,0,0.1)]'

/** A soft rounded card for a post or a project (cult-ui's minimal-card) */
const MinimalCard = ({ as: Component = 'div', className, children, ...props }) => (
  <Component
    className={classNames(
      'not-prose group rounded-[24px] bg-omega-800/80 p-2 transition-colors duration-200 hover:bg-omega-800',
      LAYERS,
      className
    )}
    {...props}
  >
    {children}
  </Component>
)

/** Its image, 16:9 like the site's covers, in a frame with a fine double edge */
export const MinimalCardImage = ({ image, title, className, children, ...props }) => (
  <div className={classNames('relative overflow-hidden rounded-[18px] bg-omega-900', className)}>
    {/* With @tailwindcss/aspect-ratio (the theme turns off Tailwind's own aspect-*) */}
    <div className="aspect-w-16 aspect-h-9">
      <div>
        <Image
          src={image.src}
          alt={image.alt || title}
          animation="fade-in"
          wrapperClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          className="object-cover"
          fill
          {...props}
        />
      </div>
    </div>
    {children}
    <div className="pointer-events-none absolute inset-0 rounded-[18px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_0_0_rgba(255,255,255,0.06)]" />
  </div>
)

export default MinimalCard
