import React from 'react'
import Link from 'next/link'
import classNames from 'clsx'
import Tag from '@/components/Tag'
import Date from '@/components/Date'
import MinimalCard, { MinimalCardImage } from '@/components/cult/MinimalCard'

/** A post in the lists of the blog, and with `compact`, without its description, on the home page */
const BlogCardVertical = (props) => {
  const { className, title, images, slug, description, date, tags, compact = false } = props
  const href = slug.join('/')

  return (
    <MinimalCard className={classNames('flex flex-col', className)}>
      {images?.[0] && (
        // The title links there too: once is enough for the keyboard and screen readers
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <MinimalCardImage
            image={images[0]}
            title={title}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 45vw, 100vw"
          />
        </Link>
      )}
      <div className="flex grow flex-col px-3 pt-5 pb-3 text-left">
        <Link href={href}>
          <h5
            className={classNames(
              'leading-snug text-omega-100 transition-colors group-hover:text-alpha',
              compact ? 'text-lg md:text-lg' : 'text-xl md:text-xl'
            )}
          >
            {title}
          </h5>
        </Link>
        {!compact && description && (
          <p className="mt-3 overflow-hidden text-sm leading-relaxed text-omega-400 [-webkit-box-orient:vertical] [-webkit-line-clamp:4] [display:-webkit-box] md:text-base">
            {description}
          </p>
        )}
        <div className="mt-auto pt-5">
          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Tag key={tag.title} slug={tag.slug} className="font-mono text-xs">
                  {tag.title}
                </Tag>
              ))}
            </div>
          )}
          {date && <Date className="mt-4 block text-sm text-omega-400" date={date} />}
        </div>
      </div>
    </MinimalCard>
  )
}

export default BlogCardVertical
