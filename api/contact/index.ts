import type { IncomingMessage, ServerResponse } from 'node:http'
import nodemailer from 'nodemailer'
import validator from 'validator'
import 'dotenv/config'

// Vercel serverless function exposing the contact endpoint on the main domain,
// so one deployment serves both the static frontend and the API.
//
// NOTE: self-contained on purpose. It must not import TypeScript sources from
// `backend/` (e.g. `../../backend/src/contactService.ts`): Vercel compiles this
// function in isolation and those `.ts` files are not shipped inside
// `/var/task`, which causes ERR_MODULE_NOT_FOUND on the serverless runtime.
// The standalone `backend/` Express service keeps its own shared modules.

interface ContactForm {
  name: string
  email: string
  message: string
}

interface ValidationErrors {
  name?: string
  email?: string
  message?: string
}

const toString = (value: unknown): string => (typeof value === 'string' ? value : '')

const parseOrigins = (value: string): string[] =>
  value
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0)

// CORS -----------------------------------------------------------------------

function setCorsHeaders(req: IncomingMessage, res: ServerResponse): void {
  const origin = req.headers.origin
  if (typeof origin !== 'string' || origin === '') return

  const allowedOrigins = parseOrigins(process.env.ALLOWED_ORIGINS ?? '*')
  if (!allowedOrigins.includes(origin) && !allowedOrigins.includes('*')) return

  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Vary', 'Origin')
}

// Validation -----------------------------------------------------------------

function validateContactForm(form: ContactForm): ValidationErrors {
  const errors: ValidationErrors = {}

  if (!validator.isLength(form.name.trim(), { min: 2, max: 100 })) {
    errors.name = 'Please enter a valid name (2-100 characters).'
  }
  if (!validator.isEmail(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!validator.isLength(form.message.trim(), { min: 10, max: 2000 })) {
    errors.message = 'Please write a message of at least 10 characters.'
  }

  return errors
}

function validateContactBody(body: unknown): { form: ContactForm; errors: ValidationErrors } {
  const data = (body ?? {}) as Record<string, unknown>
  const form: ContactForm = {
    name: toString(data.name),
    email: toString(data.email),
    message: toString(data.message),
  }
  return { form, errors: validateContactForm(form) }
}

// SMTP -----------------------------------------------------------------------

function createSmtpTransport() {
  const host = process.env.SMTP_HOST ?? ''
  const port = Number(process.env.SMTP_PORT ?? 587) || 587
  const secure = process.env.SMTP_SECURE === 'true'
  const user = process.env.SMTP_USER ?? ''
  const password = process.env.SMTP_PASSWORD ?? ''

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user ? { user, pass: password } : undefined,
  })
}

// Handler --------------------------------------------------------------------

async function handleContact(body: unknown): Promise<{ status: number; json: Record<string, string> }> {
  const { form, errors } = validateContactBody(body)
  const firstError = Object.values(errors)[0]
  if (firstError) {
    return { status: 400, json: { error: firstError } }
  }

  const from = process.env.CONTACT_FROM ?? process.env.SMTP_USER ?? 'yjfs3012@gmail.com'
  const to = process.env.CONTACT_TO ?? 'ysidrofernandez3012@gmail.com'

  try {
    await createSmtpTransport().sendMail({
      from,
      to,
      subject: `Contact message from ${form.name}`,
      text: [`Name: ${form.name}`, `Email: ${form.email}`, '', 'Message:', form.message].join('\n'),
      html: `<p><strong>${form.name}</strong> (${form.email}) sent you a message:</p><p>${form.message.replace(/\n/g, '<br>')}</p>`,
    })
  } catch (error) {
    console.error('Failed to send contact message:', error)
    return { status: 500, json: { error: 'Failed to send the message. Please try again.' } }
  }

  return { status: 200, json: { message: 'Thanks! Message received.' } }
}

export default async function contact(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  try {
    setCorsHeaders(req, res)

    if (req.method === 'OPTIONS') {
      res.writeHead(204)
      res.end()
      return
    }

    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ error: 'Method not allowed' }))
      return
    }

    // Support both raw-stream bodies and runtimes that pre-parse `req.body`.
    const preParsed = (req as IncomingMessage & { body?: unknown }).body
    let body: unknown = null
    if (preParsed !== undefined && preParsed !== null) {
      body = preParsed
    } else {
      const chunks: Buffer[] = []
      for await (const chunk of req) chunks.push(chunk as Buffer)
      const raw = Buffer.concat(chunks).toString('utf8')
      if (raw) {
        try {
          body = JSON.parse(raw)
        } catch {
          body = null
        }
      }
    }

    const result = await handleContact(body)
    res.writeHead(result.status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result.json))
  } catch (error) {
    console.error('Unexpected error in /api/contact:', error)
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'Failed to send the message. Please try again.' }))
  }
}
