import React from 'react'
import Head from 'next/head'
import NextLink from 'next/link'
import AppNav from '@/components/AppNav'
import Button from '@/components/Button'
import Image from '@/components/Image'
import JsonLd from '@/components/JsonLd'
import RichText from '@/components/RichText'
import { toAbsoluteUrl } from '@/utils/index'
import { getSiteMetaData } from '@/utils/site'

/**
 * A page of an app's site from Payload CMS (lib/payload/apps.js), e.g. /hockolic/terms or
 * /hockolic/launch: the app's menu, the page with its date, a table of contents for terms and
 * privacy policies, and the app with its App Store link at the end. Search engines get an Article
 * for a story and a WebPage otherwise, about the app, with breadcrumbs.
 */

const LEGAL = ['terms', 'privacy']

// Dates are saved as midnight UTC: shown in UTC, so they're the same day everywhere
const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    : null

const AppDocumentJsonLd = ({
  heading,
  description,
  kind,
  publishedAt,
  updatedAt,
  image,
  app,
  pageUrl,
  site,
}) => {
  const { siteUrl, siteName, authorName } = getSiteMetaData(site)
  const url = pageUrl.split(/[?#]/)[0]
  const appUrl = `${siteUrl}${app.url}`
  const person = { '@type': 'Person', '@id': `${siteUrl}/#person`, name: authorName, url: siteUrl }
  const about = {
    '@type': 'MobileApplication',
    '@id': `${appUrl}#app`,
    name: app.name,
    url: appUrl,
  }
  const imageUrl = image?.src && toAbsoluteUrl(image.src, siteUrl)

  const page =
    kind === 'story'
      ? {
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: heading,
          description,
          url,
          mainEntityOfPage: url,
          ...(publishedAt && { datePublished: publishedAt }),
          ...(updatedAt && { dateModified: updatedAt }),
          ...(imageUrl && { image: imageUrl }),
          author: person,
          publisher: person,
          about,
        }
      : {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          name: heading,
          description,
          url,
          ...(updatedAt && { dateModified: updatedAt }),
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            name: siteName,
            url: siteUrl,
          },
          about,
        }

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: app.name, item: appUrl },
      { '@type': 'ListItem', position: 3, name: heading, item: url },
    ],
  }

  return (
    <JsonLd
      id="app-document"
      data={{ '@context': 'https://schema.org', '@graph': [page, breadcrumbs] }}
    />
  )
}

const Layout = ({
  heading,
  description,
  intro,
  kind,
  kindLabel,
  publishedAt,
  updatedAt,
  readingMinutes,
  toc = [],
  heroImage,
  images,
  richText,
  app = {},
  appTagline,
  appNav,
  siblings = [],
  pageUrl,
  site,
}) => {
  const isStory = kind === 'story'
  const dateLine = isStory
    ? [formatDate(publishedAt), readingMinutes && `${readingMinutes} min read`]
        .filter(Boolean)
        .join(' · ')
    : LEGAL.includes(kind) && updatedAt && `Last updated ${formatDate(updatedAt)}`

  return (
    <>
      <Head>
        {app.appStoreId && (
          <meta
            name="apple-itunes-app"
            content={`app-id=${app.appStoreId}`}
            key="apple-itunes-app"
          />
        )}
      </Head>
      <AppDocumentJsonLd
        heading={heading}
        description={description}
        kind={kind}
        publishedAt={publishedAt}
        updatedAt={updatedAt}
        image={images?.[0]}
        app={app}
        pageUrl={pageUrl}
        site={site}
      />

      <div className="w-full">
        <AppNav nav={appNav} />

        <article className="px-5 pt-10 pb-16 md:px-10 lg:px-20 lg:pt-16">
          <header className="max-w-3xl">
            <p className="mb-4 font-mono text-sm uppercase tracking-widest text-alpha">
              {[app.name, kindLabel].filter(Boolean).join(' · ')}
            </p>
            <h1 className="m-0 text-white">{heading}</h1>
            {intro && <p className="mt-6 mb-0 text-xl text-omega-300 md:text-2xl">{intro}</p>}
            {dateLine && <p className="mt-6 mb-0 font-mono text-sm text-omega-400">{dateLine}</p>}
          </header>

          {heroImage?.src && (
            <figure className="m-0 mt-10 max-w-5xl overflow-hidden">
              <Image
                src={heroImage.src}
                width={heroImage.width}
                height={heroImage.height}
                alt={heroImage.alt || ''}
                className="h-auto w-full"
                sizes="(min-width: 1280px) 1024px, 100vw"
                priority
              />
            </figure>
          )}

          <div
            className={`mt-12 ${
              toc.length > 0 ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16' : ''
            }`}
          >
            <div className="prose prose-invert max-w-3xl prose-headings:scroll-mt-28 prose-h2:mt-14 prose-h2:mb-5 prose-h2:text-3xl prose-h2:text-white prose-h3:text-xl prose-p:text-omega-300 prose-a:text-alpha prose-strong:text-white prose-li:text-omega-300">
              <RichText content={richText} />
            </div>

            {toc.length > 0 && (
              <aside className="order-first mb-12 lg:order-none lg:mb-0">
                <nav
                  aria-label="On this page"
                  className="border-l border-omega-700 pl-5 lg:sticky lg:top-32"
                >
                  <p className="m-0 mb-4 font-mono text-xs uppercase tracking-widest text-omega-400">
                    On this page
                  </p>
                  <ol className="m-0 list-none space-y-3 p-0 text-sm">
                    {toc.map(({ id, title }) => (
                      <li key={id} className="m-0 p-0">
                        <a href={`#${id}`} className="text-omega-300 no-underline hover:text-white">
                          {title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            )}
          </div>
        </article>

        {/* The app, to download or learn more */}
        <section className="mx-5 mb-16 flex flex-col gap-6 border border-omega-700 bg-omega-800/40 p-6 md:mx-10 md:flex-row md:items-center md:p-8 lg:mx-20">
          {app.image?.src && (
            // eslint-disable-next-line @next/next/no-img-element -- a small icon, already sized by the CMS
            <img
              src={app.image.src}
              alt=""
              width={72}
              height={72}
              className="h-[72px] w-[72px] shrink-0 rounded-[22%]"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="m-0 text-2xl font-bold text-white">{app.name}</p>
            {appTagline && <p className="m-0 mt-1 text-omega-300">{appTagline}</p>}
            {siblings.length > 0 && (
              <p className="m-0 mt-3 font-mono text-sm text-omega-400">
                {siblings.map(({ title, href }, i) => (
                  <React.Fragment key={href}>
                    {i > 0 && ' · '}
                    <NextLink href={href} className="text-omega-300 hover:text-white">
                      {title}
                    </NextLink>
                  </React.Fragment>
                ))}
              </p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-6">
            {app.appStoreUrl && (
              <div>
                <Button href={app.appStoreUrl} size="md">
                  Download on the App Store
                </Button>
              </div>
            )}
            <NextLink
              href={app.url}
              className="font-mono text-sm text-alpha underline-offset-4 hover:underline md:text-base"
            >
              About {app.name} →
            </NextLink>
          </div>
        </section>
      </div>
    </>
  )
}

export default Layout
