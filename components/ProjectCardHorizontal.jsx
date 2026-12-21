import React from 'react'
import Link from 'next/link'
import Image from '@/components/Image'
import Icon from '@/components/Icon'
import Tag from '@/components/Tag'
import MinimalCard, { MinimalCardImage } from '@/components/cult/MinimalCard'

const sizes = '(min-width: 768px) 560px, 100vw'

const ProjectCardHorizontal = (props) => {
  const { title, logo, images, slug, tags, description, attributes, index } = props
  const href = slug.join('/')
  const [cover] = images || []

  return (
    <MinimalCard className="grid items-center md:grid-cols-2 md:gap-6">
      {cover && (
        // The title links there too: once is enough for the keyboard and screen readers
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <MinimalCardImage image={cover} title={title} sizes={sizes} priority={index === 0}>
            {/* A second picture over the right side of the first */}
            {cover.overlay && (
              <div className="absolute inset-y-6 right-0 left-1/4">
                <Image
                  src={cover.overlay.src}
                  alt={cover.overlay.alt || title}
                  animation="fade-in"
                  wrapperClassName="drop-shadow-2xl"
                  className="object-contain object-right"
                  sizes={sizes}
                  fill
                />
              </div>
            )}
          </MinimalCardImage>
        </Link>
      )}
      <div className="px-4 py-6 text-omega-300 md:py-8 md:pr-8 md:pl-2">
        {logo?.src ? (
          <div className="mb-3 h-10">
            <Icon {...logo} className="h-full w-36 fill-current text-omega-400" />
          </div>
        ) : (
          logo?.alt && <p className="mb-2 text-sm text-omega-400 md:text-sm">{logo.alt}</p>
        )}
        <Link href={href}>
          <h4 className="text-omega-100 transition-colors group-hover:text-alpha">{title}</h4>
        </Link>
        <p className="mt-3 text-base leading-relaxed md:text-base">{description}</p>
        {tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <Tag key={tag.title} slug={tag.slug} className="font-mono text-xs">
                {tag.title}
              </Tag>
            ))}
          </div>
        )}
        {attributes?.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-omega-700/60 pt-5">
            {attributes.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-omega-400">{label}</dt>
                <dd className="mt-0.5 text-omega-100">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </MinimalCard>
  )
}

export default ProjectCardHorizontal
