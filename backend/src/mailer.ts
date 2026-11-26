import nodemailer from 'nodemailer'
import { config } from './config.ts'

export interface SendMailParams {
  subject: string
  text: string
  html: string
}

export interface Mailer {
  send(params: SendMailParams): Promise<void>
}

export function createSmtpMailer(): Mailer {
  const transport = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: config.smtp.user ? { user: config.smtp.user, pass: config.smtp.password } : undefined,
  })

  return {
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
}
