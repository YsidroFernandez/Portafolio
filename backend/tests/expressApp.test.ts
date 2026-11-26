import test from 'node:test'
import assert from 'node:assert/strict'
import type { AddressInfo } from 'node:net'
import nodemailer from 'nodemailer'
import { SMTPServer } from 'smtp-server'
import { createApp } from '../src/expressApp.ts'
import { config } from '../src/config.ts'
import type { Mailer } from '../src/mailer.ts'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

test('express app: POST /api/contact returns 400 for invalid data, 200 + delivery for valid data', async () => {
  // Real SMTP sink so the success path runs through nodemailer end to end.
  const messages: Array<{ subject: string; to: string }> = []
  const smtp = new SMTPServer({
    authOptional: true,
    onData: (stream, session, callback) => {
      let raw = ''
      stream.on('data', (chunk) => {
        raw += chunk.toString()
      })
      stream.on('end', () => {
        messages.push({
          subject: /Subject:\s*(.*)\r?\n/m.exec(raw)?.[1] ?? '',
          to: session.envelope.rcptTo[0]?.address ?? '',
        })
        callback()
      })
    },
  })
  await new Promise<void>((resolve) => smtp.listen(0, '127.0.0.1', () => resolve(undefined)))
  const smtpAddress = smtp.server.address() as AddressInfo

  // Nodemailer transport pointed at the sink. `ignoreTLS` keeps it in
  // plaintext (the sink's built-in certificate is expired by design).
  const transport = nodemailer.createTransport({
    host: '127.0.0.1',
    port: smtpAddress.port,
    secure: false,
    ignoreTLS: true,
  })
  const mailer: Mailer = {
    async send(params) {
      await transport.sendMail({
        from: config.smtp.from,
        to: config.smtp.to,
        subject: params.subject,
        text: params.text,
        html: params.html,
      })
    },
  }

  config.smtp.from = 'noreply@portfolio.local'
  config.smtp.to = 'ysidrofernandez3012@gmail.com'

  const server = createApp(mailer).listen(0)
  await new Promise<void>((resolve) => server.once('listening', () => resolve(undefined)))
  const baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`

  try {
    // Invalid payload -> 400, nothing sent
    const invalidRes = await fetch(`${baseUrl}${config.contactPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: 'not-an-email', message: 'short' }),
    })
    assert.equal(invalidRes.status, 400)
    assert.ok(((await invalidRes.json()) as { error?: string }).error)
    assert.equal(messages.length, 0)

    // CORS preflight with allowed origin -> 204 + ACAO headers
    const preflight = await fetch(`${baseUrl}${config.contactPath}`, {
      method: 'OPTIONS',
      headers: { Origin: 'http://localhost:5173' },
    })
    assert.equal(preflight.status, 204)
    assert.equal(preflight.headers.get('access-control-allow-origin'), 'http://localhost:5173')
    assert.equal(preflight.headers.get('access-control-allow-methods'), 'GET, POST, OPTIONS')
    assert.equal(preflight.headers.get('access-control-allow-headers'), 'Content-Type')

    // With the default ALLOWED_ORIGINS (`*`), any origin is allowed
    const anyOrigin = await fetch(`${baseUrl}${config.contactPath}`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://any-origin.example.com' },
    })
    assert.equal(anyOrigin.status, 204)
    assert.equal(
      anyOrigin.headers.get('access-control-allow-origin'),
      'https://any-origin.example.com',
    )

    // With a restricted ALLOWED_ORIGINS, other origins are blocked
    config.allowedOrigins = ['http://localhost:5173']
    const disallowed = await fetch(`${baseUrl}${config.contactPath}`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://evil.example.com' },
    })
    assert.equal(disallowed.status, 204)
    assert.equal(disallowed.headers.get('access-control-allow-origin'), null)
    config.allowedOrigins = ['*']

    // Valid payload -> 200 + ACAO header + the sink receives the email
    const res = await fetch(`${baseUrl}${config.contactPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:5173' },
      body: JSON.stringify({
        name: 'Ysidro Fernández',
        email: 'ysidro@example.com',
        message: 'A valid message from the integration test.',
      }),
    })
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:5173')
    assert.equal((await res.json()).message, 'Thanks! Message received.')

    await wait(300)
    assert.equal(messages.length, 1)
    assert.match(messages[0].subject, /Ysidro/)
    assert.equal(messages[0].to, 'ysidrofernandez3012@gmail.com')

    // Unknown routes -> 404
    const notFound = await fetch(`${baseUrl}/nope`)
    assert.equal(notFound.status, 404)
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve(undefined)))
    await new Promise<void>((resolve) => smtp.close(() => resolve(undefined)))
  }
})
