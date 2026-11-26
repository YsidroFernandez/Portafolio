import 'dotenv/config'

export interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  password: string
  from: string
  to: string
}

/** Parses a comma-separated env value into a list of origins. */
const parseOrigins = (value: string): string[] =>
  value
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0)

export const config = {
  /** Port the standalone server listens on. */
  port: Number(process.env.PORT ?? 3000),
  /** HTTP path that exposes the contact endpoint. */
  contactPath: '/api/contact',
  /** Origins allowed to call the API from the browser (CORS). `*` allows any. */
  allowedOrigins: parseOrigins(
    process.env.ALLOWED_ORIGINS ?? '*',
  ),
  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER ?? '',
    password: process.env.SMTP_PASSWORD ?? '',
    from: process.env.CONTACT_FROM ?? process.env.SMTP_USER ?? 'yjfs3012@gmail.com',
    to: process.env.CONTACT_TO ?? 'ysidrofernandez3012@gmail.com',
  } satisfies SmtpConfig,
}
