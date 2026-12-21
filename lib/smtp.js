/** *************************************************************
 * Sends email over SMTP, e.g. Amazon SES, with the same        *
 * settings as the CMS, awoz-api and the Vigor website:         *
 *                                                              *
 *   SMTP_HOST           e.g. email-smtp.us-east-1.amazonaws.com *
 *   SMTP_USERNAME       the SMTP credentials SES creates        *
 *   SMTP_PASSWORD       (not AWS access keys)                   *
 *   EMAIL_FROM_ADDRESS  on a domain verified with the service   *
 *   EMAIL_FROM_NAME     optional                                *
 *   SMTP_PORT           optional, 587 by default                *
 *   SMTP_SECURITY       optional: starttls (default, port 587), *
 *                       tls (port 465) or none (only for a      *
 *                       mail server on the same machine)        *
 *                                                              *
 * The connection is encrypted and the server's certificate     *
 * checked unless SMTP_SECURITY=none; starttls never falls back *
 * to plain text.                                               *
 ****************************************************************/

import nodemailer from 'nodemailer'

/** { settings } when email is set up, { problem } with what to fix, or {} when it isn't set up at all */
export function readSmtpSettings(env = process.env) {
  const host = env.SMTP_HOST?.trim() || ''
  const fromAddress = env.EMAIL_FROM_ADDRESS?.trim() || ''
  if (!host && !fromAddress) return {}
  if (!host) return { problem: 'set SMTP_HOST' }
  if (!fromAddress) return { problem: 'set EMAIL_FROM_ADDRESS' }

  const security = env.SMTP_SECURITY?.trim().toLowerCase() || 'starttls'
  if (!['starttls', 'tls', 'none'].includes(security)) {
    return { problem: `SMTP_SECURITY must be starttls, tls or none, not "${security}"` }
  }

  const port = Number(env.SMTP_PORT?.trim() || 587)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return { problem: `SMTP_PORT must be a port number, not "${env.SMTP_PORT}"` }
  }

  return {
    settings: {
      host,
      port,
      security,
      username: env.SMTP_USERNAME?.trim() || '',
      password: env.SMTP_PASSWORD?.trim() || '',
      fromAddress,
      fromName: env.EMAIL_FROM_NAME?.trim() || '',
    },
  }
}

let transport
let transportKey

/** One SMTP connection setup per server process, made again if the settings change */
export function smtpTransport(settings) {
  const key = JSON.stringify(settings)
  if (!transport || key !== transportKey) {
    transport = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.security === 'tls',
      requireTLS: settings.security === 'starttls',
      ignoreTLS: settings.security === 'none',
      auth: settings.username ? { user: settings.username, pass: settings.password } : undefined,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 15000,
    })
    transportKey = key
  }
  return transport
}

/** Mail servers quote addresses in their answers (e.g. SES: "Email address is not verified …") */
export const withoutAddresses = (text) =>
  String(text)
    .replace(/[\w.%+-]+@[\w-]+(\.[\w-]+)+/g, '<address>')
    .slice(0, 500)
