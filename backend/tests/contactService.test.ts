import test from 'node:test'
import assert from 'node:assert/strict'
import type { SendMailParams } from '../src/mailer.ts'
import { createContactHandler } from '../src/contactService.ts'

function createMockMailer() {
  const sent: SendMailParams[] = []
  const mailer = {
    async send(params: SendMailParams) {
      sent.push(params)
    },
  }
  return { mailer, sent }
}

test('returns 400 when the name is missing or too short', async () => {
  const { mailer, sent } = createMockMailer()
  const handle = createContactHandler(mailer)
  const res = await handle({ name: '', email: 'a@b.com', message: 'A valid message' })
  assert.equal(res.status, 400)
  assert.ok((res.json as { error?: string }).error)
  assert.equal(sent.length, 0)
})

test('returns 400 for an invalid email', async () => {
  const { mailer, sent } = createMockMailer()
  const handle = createContactHandler(mailer)
  const res = await handle({ name: 'Ysidro', email: 'not-an-email', message: 'A valid message' })
  assert.equal(res.status, 400)
  assert.ok((res.json as { error?: string }).error)
  assert.equal(sent.length, 0)
})

test('returns 400 when the message is too short', async () => {
  const { mailer, sent } = createMockMailer()
  const handle = createContactHandler(mailer)
  const res = await handle({ name: 'Ysidro', email: 'a@b.com', message: 'short' })
  assert.equal(res.status, 400)
  assert.equal(sent.length, 0)
})

test('returns 200 and sends the email when the payload is valid', async () => {
  const { mailer, sent } = createMockMailer()
  const handle = createContactHandler(mailer)
  const res = await handle({ name: 'Ysidro Fernández', email: 'ysidro@example.com', message: 'A valid message from a test.' })
  assert.equal(res.status, 200)
  assert.equal(res.json.message, 'Thanks! Message received.')
  assert.equal(sent.length, 1)
  assert.match(sent[0].subject, /Ysidro/)
  assert.match(sent[0].text, /A valid message from a test\./)
})

test('returns 500 when the mailer fails', async () => {
  const mailer = { async send(): Promise<void> { throw new Error('smtp down') } }
  const handle = createContactHandler(mailer)
  const res = await handle({ name: 'Ysidro', email: 'a@b.com', message: 'A valid message' })
  assert.equal(res.status, 500)
  assert.ok((res.json as { error?: string }).error)
})
