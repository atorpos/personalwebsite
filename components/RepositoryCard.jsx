import React from 'react'
import { BiStar, BiGitRepoForked } from 'react-icons/bi'
import TextureCard from '@/components/cult/TextureCard'

const RepositoryCard = ({ stars, forks, name, owner, description, url, language, className }) =>
  name ? (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className="not-prose group block h-full rounded-[24px] no-underline"
    >
      <TextureCard className={`h-full ${className || ''}`} contentClassName="flex flex-col">
        <div className="p-5 md:p-6">
          <h6 className="break-words text-omega-100 transition-colors group-hover:text-alpha">
            <span className="mb-1 block text-sm font-normal text-omega-400">{owner} /</span>
            {name}
          </h6>
          {description && (
            <p className="mt-2 text-base text-omega-300 md:text-base">{description}</p>
          )}
        </div>
        <div className="mt-auto flex items-center gap-5 border-t border-omega-700/60 px-5 py-3 text-sm text-omega-400 md:px-6">
          {language && <span className="mr-auto">{language}</span>}
          <span className="flex items-center">
            <BiStar className="mr-1 text-yellow-500" aria-hidden="true" />
            <span className="sr-only">Stars: </span>
            {stars}
          </span>
          <span className="flex items-center">
            <BiGitRepoForked className="mr-1 text-beta-400" aria-hidden="true" />
            <span className="sr-only">Forks: </span>
            {forks}
          </span>
        </div>
      </TextureCard>
    </a>
  ) : null

export default RepositoryCard
