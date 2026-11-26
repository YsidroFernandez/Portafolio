import type { IncomingMessage, ServerResponse } from 'node:http'
import { config } from './config.ts'

/**
 * Sets CORS response headers when the request origin is allowed.
 * Shared by the standalone Express app and the Vercel serverless function.
 */
export function setCorsHeaders(req: IncomingMessage, res: ServerResponse): void {
  const origin = req.headers.origin
  if (typeof origin !== 'string' || origin === '') return

  const { allowedOrigins } = config
  if (!allowedOrigins.includes(origin) && !allowedOrigins.includes('*')) return

  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Vary', 'Origin')
}
