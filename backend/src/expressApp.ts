import express from 'express'
import type { Express } from 'express'
import { createContactHandler } from './contactService.ts'
import { createSmtpMailer, type Mailer } from './mailer.ts'
import { config } from './config.ts'
import { setCorsHeaders } from './cors.ts'

export function createApp(mailer?: Mailer): Express {
  const app = express()
  app.use(express.json())

  // CORS: answer preflights (OPTIONS) and attach headers to every response.
  app.use((req, res, next) => {
    setCorsHeaders(req, res)
    if (req.method === 'OPTIONS') {
      res.status(204).end()
      return
    }
    next()
  })

  const handleContact = createContactHandler(mailer ?? createSmtpMailer())
  app.post(config.contactPath, async (req, res) => {
    const result = await handleContact(req.body)
    res.status(result.status).json(result.json)
  })

  app.use((req, res) => {
    setCorsHeaders(req, res)
    res.status(404).json({ error: 'Not found' })
  })

  return app
}
