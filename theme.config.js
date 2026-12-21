/** *************************************************************
 * Please refer to the Theme Options section in documentation   *
 ****************************************************************/

/**
 * Icons from react-icons: https://react-icons.github.io/react-icons
 */

import { IoLogoGithub, IoLogoYoutube, IoLogoLinkedin } from 'react-icons/io5'
import { TfiHome, TfiPencilAlt } from 'react-icons/tfi'
import { SlUser, SlBriefcase, SlEnvolope, SlTrophy, SlRocket } from 'react-icons/sl'

/**
 * Main Menu Items
 */

export const menu = [
  // {
  //   name: 'Home',
  //   slug: '/',
  //   Icon: TfiHome,
  //   number: 1,
  // },
  // {
  //   name: 'Home (2)',
  //   slug: '/index-2',
  //   Icon: TfiHome,
  //   number: 2,
  // },
  // {
  //   name: 'Home (3)',
  //   slug: '/index-3',
  //   Icon: TfiHome,
  //   number: 3,
  // },
  {
    name: 'Home',
    slug: '/',
    Icon: TfiHome,
    // number: 4,
  },
  {
    name: 'About',
    slug: '/about',
    Icon: SlUser,
  },
  {
    name: 'Services',
    slug: '/services',
    Icon: SlBriefcase,
  },
  // {
  //   name: 'Articles',
  //   slug: '/blog',
  //   Icon: TfiPencilAlt,
  // },
  {
    name: 'Projects',
    slug: '/projects',
    Icon: SlTrophy,
  },
  {
    name: 'Current Projects',
    slug: '/current-projects',
    Icon: SlRocket,
  },
  {
    name: 'Contact',
    slug: '/contact',
    Icon: SlEnvolope,
  },
]

/**
 * Social Links under the Main Menu
 */

export const social = [
  {
    name: 'GitHub',
    url: 'https://www.github.com/atorpos',
    Icon: IoLogoGithub,
  },
  {
    name: 'Youtube',
    url: 'https://www.youtube.com/oskarwong',
    Icon: IoLogoYoutube,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/oskarwong',
    Icon: IoLogoLinkedin,
  },
]

/**
 * General configurations
 */

export const config = {
  dateLocale: 'en-US',
  dateOptions: {
    // dateOptions is passed to JavaScript's toLocaleDateString()
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  },
  convertKit: {
    tipUrl: 'https://www.altawoz.com/',
  },
  // The questions of the Contact page's form. Where its emails go and come from is set on the server:
  // CONTACT_FORM_TO and the SMTP settings (README: "Contact form")
  contactForm: {
    inputs: require('./content/contact-form.json'),
  },
}

/**
 * MDX/Markdown configurations
 */

export const mdxConfig = {
  publicDir: 'public',
  pagesDir: 'content',
  fileExt: '.md',
  collections: ['/blog', '/projects'],
  remarkPlugins: [],
  rehypePlugins: [],
}

/**
 * Global SEO configuration for next-seo plugin
 * https://github.com/garmeeh/next-seo
 */

export const siteMetaData = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_URL || 'https://www.altawoz.com',
  authorName: 'Oskar Wong',
  siteName: 'Oskar Wong',
  defaultTitle: 'Oskar Wong Personal Site',
  titleTemplate: 'Oskar Wong | %s',
  description:
    'Oskar Wong, a software engineer in New York building iOS and watchOS apps, back ends and APIs.',
  jobTitle: 'Software Engineer',
  // Link previews of pages without an image of their own
  image: {
    src: '/og-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Oskar Wong, Software Engineer',
  },
  email: 'oskar.wong@me.com',
  locale: 'en_US',
  twitter: {
    handle: '@atropos',
    cardType: 'summary_large_image',
  },
}
