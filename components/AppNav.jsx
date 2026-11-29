import React from 'react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'

/**
 * The menu at the top of an app's site and its pages (lib/payload/apps.js): the app's icon and
 * name (its site), its pages with a menu label (e.g. Story, Terms), and the App Store. Stays at
 * the top while scrolling, below the site's frame.
 */
const AppNav = ({ nav }) => {
  const router = useRouter()

  if (!nav) return null

  const path = router.asPath.split(/[?#]/)[0]
  const linkClass = (href) =>
    `whitespace-nowrap no-underline hover:text-white ${
      path === href ? 'text-white' : 'text-omega-400'
    }`

  return (
    <nav
      aria-label={nav.name}
      className="sticky top-0 z-30 flex items-center gap-5 border-b border-omega-800 bg-omega-900/90 px-5 py-3 backdrop-blur md:px-10 lg:top-4 lg:px-20 xl:top-8"
    >
      <NextLink
        href={nav.href}
        className="flex shrink-0 items-center gap-3 font-bold text-white no-underline"
        aria-current={path === nav.href ? 'page' : undefined}
      >
        {nav.icon?.src && (
          // eslint-disable-next-line @next/next/no-img-element -- a small icon, already sized by the CMS
          <img src={nav.icon.src} alt="" width={28} height={28} className="rounded-[22%]" />
        )}
        {nav.name}
      </NextLink>
      <ul className="m-0 flex min-w-0 flex-1 list-none items-center gap-5 overflow-x-auto p-0 font-mono text-sm">
        {nav.links.map(({ label, href }) => (
          <li key={href} className="m-0 p-0">
            <NextLink
              href={href}
              className={linkClass(href)}
              aria-current={path === href ? 'page' : undefined}
            >
              {label}
            </NextLink>
          </li>
        ))}
      </ul>
      {nav.appStoreUrl && (
        <a
          href={nav.appStoreUrl}
          className="hidden shrink-0 bg-alpha px-4 py-2 font-mono text-sm text-omega-900 no-underline hover:bg-alpha-100 sm:inline-block"
          rel="noopener"
        >
          Get the app
        </a>
      )}
    </nav>
  )
}

export default AppNav
