import { createApp } from './expressApp.ts'
import { config } from './config.ts'

/**
 * Warns when the SMTP credentials are not configured: without them the
 * contact messages can never be sent (the real error is logged on send).
 */
function warnIfSmtpMissing(): void {
  if (!config.smtp.host || !config.smtp.user) {
    console.warn(
      '[contact-service] ⚠️ SMTP no configurado — los mensajes de contacto fallarán. ' +
        'Define SMTP_HOST, SMTP_USER y SMTP_PASSWORD en backend/.env (ver backend/.env.example).',
    )
  }
}

createApp().listen(config.port, () => {
  warnIfSmtpMissing()
  console.log(`Contact service listening on http://localhost:${config.port}${config.contactPath}`)
})
