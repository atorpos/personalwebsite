/** *************************************************************
 * /sitemap-apps.xml: the apps' sites from Payload CMS and      *
 * their pages (/hockolic, /hockolic/terms…), for search        *
 * engines. Made on request, so a page published in the CMS is  *
 * in it right away; listed in robots.txt                       *
 * (next-sitemap.config.js).                                    *
 ****************************************************************/

import { getSiteSettings, isCmsEnabled, loadAppSites } from '@/lib/payload'
import { getSiteMetaData } from '@/utils/site'

const escape = (value) =>
  String(value).replace(
    /[<>&'"]/g,
    (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[char])
  )

function toXml(siteUrl, sites) {
  const url = ({ path, lastmod }) =>
    [
      '<url>',
      `<loc>${escape(siteUrl + path)}</loc>`,
      lastmod && `<lastmod>${escape(lastmod)}</lastmod>`,
      '</url>',
    ]
      .filter(Boolean)
      .join('')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sites.flatMap(({ app, url: path, pages }) => [
      url({ path, lastmod: app.updatedAt }),
      ...pages.map((page) => url({ path: page.url, lastmod: page.updatedAt })),
    ]),
    '</urlset>',
  ].join('\n')
}

export async function getServerSideProps({ res }) {
  if (!isCmsEnabled) return { notFound: true }

  const [site, sites] = await Promise.all([getSiteSettings(), loadAppSites()])

  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  // Shared caches (e.g. Cloudflare) may keep it for 10 minutes
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=3600')
  res.end(toXml(getSiteMetaData(site).siteUrl, sites))

  return { props: {} }
}

export default function AppSitemap() {
  return null
}
