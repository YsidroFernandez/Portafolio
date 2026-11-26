import type { Mailer, SendMailParams } from './mailer.ts'
import { validateContactBody } from './validation.ts'

export interface ContactResponse {
  status: number
  json: Record<string, string>
}

export interface ContactForm {
  name: string
  email: string
  message: string
}

export function createContactHandler(mailer: Mailer) {
  return async function handleContact(body: unknown): Promise<ContactResponse> {
    const { form, errors } = validateContactBody(body)
    const firstError = Object.values(errors)[0]
    if (firstError) {
      return { status: 400, json: { error: firstError } }
    }

    const params: SendMailParams = {
      subject: `Contact message from ${form.name}`,
      text: [`Name: ${form.name}`, `Email: ${form.email}`, '', 'Message:', form.message].join('\n'),
      html: `<p><strong>${form.name}</strong> (${form.email}) sent you a message:</p><p>${form.message.replace(/\n/g, '<br>')}</p>`,
    }

    try {
      await mailer.send(params)
    } catch (error) {
      console.error('Failed to send contact message:', error)
      return { status: 500, json: { error: 'Failed to send the message. Please try again.' } }
    }

    return { status: 200, json: { message: 'Thanks! Message received.' } }
  }
}
