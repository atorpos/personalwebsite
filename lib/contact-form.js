/** *************************************************************
 * The contact form's email: only the questions of              *
 * content/contact-form.json are read from what was sent, each  *
 * checked and shortened, and written out as text and as HTML   *
 * with everything escaped.                                     *
 ****************************************************************/

import { config } from '../theme.config'

const MAX_LENGTH = { message: 5000 }
const DEFAULT_MAX_LENGTH = 200
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/

// Control characters (newlines included, except in the message) could change an email's headers or layout
const clean = (value, { multiline = false } = {}) =>
  String(value)
    .replace(multiline ? /[^\S\n]+/g : /\s+/g, ' ')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '')
    .trim()

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  )

/** The questions of the form, from content/contact-form.json */
export const contactQuestions = () => config.contactForm?.inputs || []

// "project-type[App Development]" is sent as { "project-type": { "App Development": true } }
const checkboxPath = (name) => name.match(/^([^[]+)\[(.+)\]$/)

const titleOf = (name) => name.replace(/[-_]/g, ' ').replace(/^\w/, (c) => c.toUpperCase())

/**
 * The answers to the form's questions in `body`, in the form's order: { answers: [{ label, value }],
 * email, name } or { error } with what to correct.
 */
export function readContactForm(body, questions = contactQuestions()) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please fill in the form.' }
  }

  const answers = []
  const checked = new Map()
  const fields = questions.flatMap((question) => question.fields || [])
  const isRequired = (name) => fields.some((field) => field.name === name && field.required)

  for (const field of fields) {
    const path = field.type === 'checkbox' && checkboxPath(field.name)

    if (path) {
      const [, group, option] = path
      if (body[group]?.[option] === true) {
        if (!checked.has(group)) {
          checked.set(group, [])
          answers.push({ label: titleOf(group), group })
        }
        checked.get(group).push(clean(field.label || option))
      }
      continue
    }

    // Radio buttons and lists: one of the form's own options, or nothing
    if (field.type === 'radio' || field.type === 'select') {
      if (answers.some((answer) => answer.name === field.name)) continue
      const options =
        field.type === 'radio'
          ? fields.filter((other) => other.name === field.name).map((other) => other.value)
          : (field.options || []).filter((option) => !option.disabled).map((option) => option.value)
      const value = body[field.name]
      if (typeof value === 'string' && value && options.includes(value)) {
        answers.push({ name: field.name, label: titleOf(field.name), value })
      } else if (isRequired(field.name)) {
        return { error: `Please choose a ${titleOf(field.name).toLowerCase()}.` }
      }
      continue
    }

    const raw = body[field.name]
    const value =
      typeof raw === 'string' ? clean(raw, { multiline: field.type === 'textarea' }) : ''

    if (!value) {
      if (field.required)
        return { error: `Please fill in "${field.placeholder || titleOf(field.name)}".` }
      continue
    }

    const max = MAX_LENGTH[field.name] || DEFAULT_MAX_LENGTH
    if (value.length > max) {
      return {
        error: `"${
          field.placeholder || titleOf(field.name)
        }" is too long (${max} characters at most).`,
      }
    }

    answers.push({
      name: field.name,
      label: field.placeholder || field.label || titleOf(field.name),
      value,
    })
  }

  for (const answer of answers) {
    if (answer.group) answer.value = checked.get(answer.group).join(', ')
  }

  const email = answers.find((answer) => answer.name === 'email')?.value || ''
  if (!EMAIL.test(email) || email.length > 254) {
    return { error: 'Please enter a correct email address.' }
  }

  const name = ['first-name', 'last-name']
    .map((key) => answers.find((answer) => answer.name === key)?.value)
    .filter(Boolean)
    .join(' ')

  return { answers: answers.map(({ label, value }) => ({ label, value })), email, name }
}

/** The email to the site's owner: { subject, text, html } */
export function contactEmail({ answers, name, email }, { siteName = '' } = {}) {
  const subject = clean(`Contact form: ${name || email}`).slice(0, 120)
  const intro = `A message from the contact form${
    siteName ? ` on ${siteName}` : ''
  }. Reply to answer ${name || email}.`

  const text = [intro, '', ...answers.map(({ label, value }) => `${label}: ${value}`)].join('\n')
  const html = [
    `<p>${escapeHtml(intro)}</p>`,
    '<table cellpadding="6" style="border-collapse:collapse">',
    ...answers.map(
      ({ label, value }) =>
        `<tr><th align="left" valign="top">${escapeHtml(
          label
        )}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
    ),
    '</table>',
  ].join('\n')

  return { subject, text, html }
}
