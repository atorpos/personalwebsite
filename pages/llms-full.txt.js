/** *************************************************************
 * /llms-full.txt (llmstxt.org): the apps' sites from Payload    *
 * CMS in full, in Markdown, for AI assistants and the search   *
 * engines that use them: each app's summary, pages, prices and *
 * questions and answers. public/llms.txt is the short index    *
 * that links here. Made on request, so it follows the CMS.     *
 ****************************************************************/

import { getSiteSettings, isCmsEnabled, loadAppSites } from '@/lib/payload'
import { getSiteMetaData } from '@/utils/site'

// One line of Markdown: no line breaks inside list items
const oneLine = (text) =>
  String(text || '')
    .replace(/\s+/g, ' ')
    .trim()

function appSection(siteUrl, { app, url, pages }) {
  const plans = app.pricing?.plans || []

  return [
    `## ${app.name}`,
    '',
    oneLine(app.aiSummary || app.tagline),
    '',
    `- [${app.name}](${siteUrl}${url}): ${oneLine(app.seo?.description || app.tagline)}`,
    ...pages.map(
      (page) => `- [${page.title}](${siteUrl}${page.url}): ${oneLine(page.description)}`
    ),
    app.appStoreUrl && `- [${app.name} on the App Store](${app.appStoreUrl})`,
    ...(plans.length
      ? [
          '',
          `Pricing: ${plans
            .map((plan) =>
              [plan.name, `${plan.price}${plan.period ? ` ${plan.period}` : ''}`, plan.alternative]
                .filter(Boolean)
                .join(', ')
            )
            .join('; ')}.`,
        ]
      : []),
    ...(app.faq?.length
      ? [
          '',
          `### ${app.name}: questions and answers`,
          '',
          ...app.faq.map(({ question, answer }) => `- **${oneLine(question)}** ${oneLine(answer)}`),
        ]
      : []),
    '',
  ].filter((line) => line !== false && line !== null && line !== undefined)
}

function toText(meta, apps) {
  const { siteUrl, siteName, authorName } = meta

  return [
    `# ${siteName}: apps`,
    '',
    `> The apps ${authorName} makes, in full: what each one does, its pages, prices and questions and answers. The short index of the whole site is ${siteUrl}/llms.txt.`,
    '',
    ...(apps.length
      ? apps.flatMap((app) => appSection(siteUrl, app))
      : ['The apps are listed at ' + siteUrl + '/llms.txt.', '']),
  ].join('\n')
}

export async function getServerSideProps({ res }) {
  const [site, apps] = await Promise.all([
    isCmsEnabled ? getSiteSettings() : null,
    loadAppSites().catch((error) => {
      console.error('Could not load the apps for /llms-full.txt:', error)
      return []
    }),
  ])

  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  // Shared caches (e.g. Cloudflare) may keep it for 10 minutes
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=3600')
  res.end(toText(getSiteMetaData(site), apps))

  return { props: {} }
}

export default function LlmsFullTxt() {
  return null
}
