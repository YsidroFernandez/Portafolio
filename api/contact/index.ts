import type { IncomingMessage, ServerResponse } from 'node:http'
import { createContactHandler } from '../../backend/src/contactService.ts'
import { createSmtpMailer } from '../../backend/src/mailer.ts'
import { setCorsHeaders } from '../../backend/src/cors.ts'

// Vercel serverless function exposing the contact endpoint on the main domain,
// so one deployment serves both the static frontend and the API.
const handleContact = createContactHandler(createSmtpMailer())

export default async function contact(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  setCorsHeaders(req, res)
  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const chunks: Buffer[] = []
  for await (const chunk of req) chunks.push(chunk as Buffer)

  const raw = Buffer.concat(chunks).toString('utf8')
  let body: unknown = null
  if (raw) {
    try {
      body = JSON.parse(raw)
    } catch {
      body = null
    }
  }

  const result = await handleContact(body)
  res.writeHead(result.status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(result.json))
}
