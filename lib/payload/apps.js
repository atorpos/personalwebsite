/** *************************************************************
 * Apps' own sites from Payload CMS (Personal website → App     *
 * sites and App pages): an app's site at /<app>, e.g.          *
 * /hockolic, in the Product layout, and its pages at           *
 * /<app>/<page>, e.g. /hockolic/terms, in the AppDocument      *
 * layout. Both in the same shape as the Markdown pages.        *
 ****************************************************************/

import { findDocs, isCmsEnabled, toImage } from './api'
import { prepareRichText, toPlainText } from './rich-text'

export const APP_SITES = 'personal-apps'
export const APP_PAGES = 'personal-app-pages'

const template = (name, props) => ({ template: name, ...props })

export const appStoreUrl = (id) => (id ? `https://apps.apple.com/app/id${id}` : null)

const pathOf = (...slugs) => `/${slugs.join('/')}`

/** "Terms of Use" for a page of the kind "terms", as the label above its title */
export const APP_PAGE_KINDS = {
  terms: 'Terms of Use',
  privacy: 'Privacy Policy',
  story: 'Story',
  support: 'Support',
  page: null,
}

async function findApp(slug) {
  const [app] = await findDocs(APP_SITES, {
    limit: '1',
    where: JSON.stringify({ slug: { equals: slug } }),
  })
  return app
}

/** The published pages of an app, for its menu and its sitemap, in their order */
async function findAppPages(appId, params = {}) {
  return findDocs(APP_PAGES, {
    depth: '0',
    pagination: 'false',
    sort: 'order',
    where: JSON.stringify({ app: { equals: appId } }),
    'select[content]': 'false',
    ...params,
  })
}

/** The app's name, icon, App Store link and menu, shown at the top of each of its pages */
function toAppNav(app, pages) {
  return {
    name: app.name,
    href: pathOf(app.slug),
    icon: toImage(app.icon),
    appStoreUrl: appStoreUrl(app.appStoreId),
    links: pages
      .filter((page) => page.menuLabel)
      .map((page) => ({ label: page.menuLabel, href: pathOf(app.slug, page.slug) })),
  }
}

/** What search engines and the JSON-LD need to know about the app */
function toAppMeta(app) {
  const image = toImage(app.icon) || toImage(app.heroImage)

  return {
    name: app.name,
    slug: app.slug,
    url: pathOf(app.slug),
    appStoreId: app.appStoreId || null,
    appStoreUrl: appStoreUrl(app.appStoreId),
    ...(image && { image }),
    category: app.category || null,
    operatingSystem: app.operatingSystem || null,
    released: app.released ? app.released.slice(0, 10) : null,
    languages: app.languages || [],
    note: app.priceNote || null,
    summary: app.aiSummary || null,
    keywords: app.keywords || [],
  }
}

/** The page at /<app>: frontmatter and sections as content/lockinminder.md has them */
async function appSitePage(app, pages) {
  const appNav = toAppNav(app, pages)
  const description = app.seo?.description || app.tagline
  const previewImage = toImage(app.seo?.image) || toImage(app.heroImage) || toImage(app.icon)
  const heroImage = toImage(app.heroImage)
  const plans = (app.pricing?.plans || []).map((plan) => ({
    name: plan.name,
    price: plan.price,
    period: plan.period || null,
    alternative: plan.alternative || null,
    features: plan.features || [],
    note: plan.note || null,
    highlighted: Boolean(plan.highlighted),
  }))

  return {
    slug: [app.slug],
    content: null,
    meta: {
      layout: 'Product',
      title: app.name,
      description,
      seo: {
        // The app's name first in search results and browser tabs, without the site's name
        title: app.seo?.title || `${app.name} – ${app.tagline}`,
        titleTemplate: '%s',
        description,
      },
      ...(previewImage && { images: [previewImage] }),
      app: { ...toAppMeta(app), ...(heroImage && { heroImage }) },
      ...(app.offer?.title && {
        offer: {
          title: app.offer.title,
          text: app.offer.text || '',
          label: app.offer.label || 'Learn more',
          href: app.offer.link || appNav.href,
        },
      }),
      appNav,
      featuresTitle: app.featuresTitle || 'What it does',
      stepsTitle: app.stepsTitle || 'How it works',
      faqTitle: app.faqTitle || 'Questions and answers',
      faq: (app.faq || []).map(({ question, answer }) => ({ question, answer })),
      screenshots: (app.screenshots || [])
        .map(({ image, caption }) => {
          const src = toImage(image)
          return src && { ...src, caption: caption || '' }
        })
        .filter(Boolean),
    },
    hero: {
      eyebrow: app.platforms || null,
      content: template('appHero', {
        title: app.name,
        tagline: app.tagline,
        intro: await prepareRichText(app.intro, { anchors: false }),
      }),
    },
    features: (app.features || []).map(({ title, symbol, text }) => ({
      title,
      symbol: symbol || 'check',
      content: template('plainText', { text }),
    })),
    steps: await Promise.all(
      (app.steps || []).map(async ({ title, text, image }) => {
        // Without a picture, no `image` at all: the computed fields of the sections would make
        // null undefined, which a page's props can't have
        const picture = toImage(image)

        return {
          title,
          ...(picture && { image: picture }),
          content: template('richText', { text: await prepareRichText(text, { anchors: false }) }),
        }
      })
    ),
    ...(app.privacy?.content && {
      privacy: {
        title: app.privacy.title || 'Your data',
        content: template('richText', {
          text: await prepareRichText(app.privacy.content, { anchors: false }),
        }),
      },
    }),
    ...((plans.length > 0 || app.pricing?.intro) && {
      pricing: {
        title: app.pricing.title || 'Pricing',
        plans,
        footnote: app.pricing.footnote || null,
        content: template('plainText', { text: app.pricing.intro || '' }),
      },
    }),
    ...((app.download?.title || app.download?.text) && {
      download: {
        content: template('headingText', { title: app.download.title, text: app.download.text }),
      },
    }),
  }
}

/** The h2 headings of rich text, for a table of contents */
function toTableOfContents(richText) {
  const text = (node) => node.text ?? (node.children || []).map(text).join('')

  return (richText?.root?.children || [])
    .filter((node) => node.type === 'heading' && node.tag === 'h2' && node.anchor)
    .map((node) => ({ id: node.anchor, title: text(node) }))
}

/** A page at /<app>/<page>, e.g. the Terms of Use */
async function appDocumentPage(app, page, pages) {
  const richText = await prepareRichText(page.content)
  const words = toPlainText(page.content).split(' ').filter(Boolean).length
  const image = toImage(page.heroImage)
  const previewImage = toImage(page.seo?.image) || image || toImage(app.icon)
  const description = page.seo?.description || page.description

  return {
    slug: [app.slug, page.slug],
    content: null,
    richText,
    meta: {
      layout: 'AppDocument',
      title: page.seo?.title || page.title,
      heading: page.title,
      description,
      intro: page.description,
      ...(previewImage && { images: [previewImage] }),
      ...(image && { heroImage: image }),
      kind: page.kind || 'page',
      kindLabel: APP_PAGE_KINDS[page.kind] || null,
      publishedAt: page.publishedAt || page.createdAt || null,
      updatedAt: page.effectiveDate || page.updatedAt || null,
      readingMinutes: Math.max(1, Math.round(words / 230)),
      toc: page.kind === 'terms' || page.kind === 'privacy' ? toTableOfContents(richText) : [],
      app: toAppMeta(app),
      appTagline: app.tagline || '',
      appNav: toAppNav(app, pages),
      siblings: pages
        .filter((other) => other.slug !== page.slug)
        .map((other) => ({ title: other.title, href: pathOf(app.slug, other.slug) })),
    },
  }
}

/**
 * The page at `slug` if it's an app's site or one of its pages in the CMS, in the shape of
 * lib/mdx.js getPageBySlug(), or undefined
 */
export async function getAppPage(slug) {
  if (!isCmsEnabled || slug.length < 1 || slug.length > 2) return

  const app = await findApp(slug[0])
  if (!app) return

  const pages = await findAppPages(app.id)

  if (slug.length === 1) return appSitePage(app, pages)

  const [page] = await findDocs(APP_PAGES, {
    limit: '1',
    where: JSON.stringify({ and: [{ app: { equals: app.id } }, { slug: { equals: slug[1] } }] }),
  })

  return page ? appDocumentPage(app, page, pages) : undefined
}

/**
 * Every published app with its published pages, for the sitemap, /llms.txt and revalidation:
 * { app: <App site>, url, pages: [{ ...page, url }] }
 */
export async function loadAppSites() {
  if (!isCmsEnabled) return []

  const [apps, pages] = await Promise.all([
    findDocs(APP_SITES, { pagination: 'false', sort: 'name' }),
    findDocs(APP_PAGES, {
      depth: '0',
      pagination: 'false',
      sort: 'order',
      'select[content]': 'false',
    }),
  ])

  return apps.map((app) => ({
    app: { ...app, ...toAppMeta(app) },
    url: pathOf(app.slug),
    pages: pages
      .filter((page) => page.app === app.id)
      .map((page) => ({ ...page, url: pathOf(app.slug, page.slug) })),
  }))
}

/** Paths of the published apps and their pages, e.g. ['hockolic'] and ['hockolic', 'terms'] */
export async function getAppPaths() {
  const sites = await loadAppSites()

  return sites.flatMap(({ app, pages }) => [
    [app.slug],
    ...pages.map((page) => [app.slug, page.slug]),
  ])
}
