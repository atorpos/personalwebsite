import classNames from 'clsx'

/**
 * A panel with an edge of five fine lines, dark and light in turn (cult-ui's texture-card). `className`
 * is for the outside, `contentClassName` for the panel itself.
 */
const TextureCard = ({ className, contentClassName, children, ...props }) => (
  <div
    className={classNames(
      'flex rounded-[24px] border border-black/60 bg-gradient-to-b from-omega-800 to-omega-900',
      className
    )}
    {...props}
  >
    <div className="flex min-w-0 grow rounded-[23px] border border-omega-900/80">
      <div className="flex min-w-0 grow rounded-[22px] border border-black/70">
        <div className="flex min-w-0 grow rounded-[21px] border border-omega-900/70">
          <div
            className={classNames(
              'min-w-0 grow rounded-[20px] border border-omega-700/60',
              contentClassName
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default TextureCard
