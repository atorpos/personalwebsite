/** *************************************************************
 * POST /api/contact-form: emails the contact form to the site's *
 * owner over SMTP (e.g. Amazon SES; lib/smtp.js), with the      *
 * visitor's address as Reply-To. README: "Contact form".        *
 *                                                              *
 *   CONTACT_FORM_TO   where the messages go; default: the      *
 *                     site's email in theme.config.js          *
 ****************************************************************/

import { contactEmail, readContactForm } from '@/lib/contact-form'
import { readSmtpSettings, smtpTransport, withoutAddresses } from '@/lib/smtp'
import { siteMetaData } from '../../theme.config'

export const config = {
  api: { bodyParser: { sizeLimit: '32kb' } },
}

// A hidden field people never see, so never fill in (layouts/Contact.jsx); bots that fill in every field do
const HONEYPOT = 'fax'

// At most 5 messages from one address in 15 minutes, and 50 in all, so a bot can't use up the sending quota
const WINDOW_MS = 15 * 60 * 1000
const PER_ADDRESS = 5
const IN_ALL = 50
const sent = new Map()
let sentInAll = []

// The address the reverse proxy saw: the last one in X-Forwarded-For (a visitor can only add ones before it)
const clientAddress = (req) =>
  String(req.headers['x-forwarded-for'] || '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .pop() ||
  req.socket?.remoteAddress ||
  'unknown'

function isLimited(address, now = Date.now()) {
  sentInAll = sentInAll.filter((time) => now - time < WINDOW_MS)
  const times = (sent.get(address) || []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= PER_ADDRESS || sentInAll.length >= IN_ALL) return true

  times.push(now)
  sent.set(address, times)
  sentInAll.push(now)
  if (sent.size > 10000) {
    for (const [key, list] of sent)
      if (!list.some((time) => now - time < WINDOW_MS)) sent.delete(key)
  }
  return false
}

const unavailable = (recipient) =>
  `Your message couldn't be sent right now. Please try again later${
    recipient ? `, or email me at ${recipient}` : ''
  }.`

export default async function contactForm(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Request method is not allowed.' })
  }

  const recipient = process.env.CONTACT_FORM_TO?.trim() || siteMetaData.email

  // A bot: answer as if it worked, and send nothing
  if (req.body?.[HONEYPOT]) {
    return res.status(200).json({ ok: true })
  }

  const form = readContactForm(req.body)
  if (form.error) {
    return res.status(400).json({ error: form.error })
  }

  const { settings, problem } = readSmtpSettings()
  if (!settings || !recipient) {
    console.error(
      `Contact form: can't send emails: ${
        problem || (settings ? 'set CONTACT_FORM_TO' : 'set SMTP_HOST and EMAIL_FROM_ADDRESS')
      } (README: "Contact form")`
    )
    return res.status(503).json({ error: unavailable(siteMetaData.email) })
  }

  if (isLimited(clientAddress(req))) {
    return res.status(429).json({
      error: 'You have sent several messages in a short time. Please try again in a few minutes.',
    })
  }

  // "A message from the contact form on www.altawoz.com"
  const siteHost = (() => {
    try {
      return new URL(siteMetaData.siteUrl).host
    } catch {
      return siteMetaData.siteName
    }
  })()
  const { subject, text, html } = contactEmail(form, { siteName: siteHost })

  try {
    await smtpTransport(settings).sendMail({
      from: { name: settings.fromName || siteMetaData.siteName, address: settings.fromAddress },
      to: recipient,
      replyTo: form.name ? { name: form.name, address: form.email } : form.email,
      subject,
      text,
      html,
    })
  } catch (error) {
    // Without the addresses the mail server's answer may quote
    console.error(
      `Contact form: the mail server didn't take the email: ${withoutAddresses(
        error?.message || error
      )}`
    )
    return res.status(502).json({ error: unavailable(siteMetaData.email) })
  }

  return res.status(200).json({ ok: true })
}
