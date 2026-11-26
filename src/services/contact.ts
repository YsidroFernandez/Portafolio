const API_URL = import.meta.env.VITE_CONTACT_API_URL || '/api/contact'
// const API_URL =  'http://localhost:3000/api/contact'
export interface ContactPayload {
  name: string
  email: string
  message: string
}

export class ContactServiceError extends Error {
  readonly status?: number

  constructor(message: string, status?: number) {
    super(message)
    this.name = 'ContactServiceError'
    this.status = status
  }
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  console.log(response)

  if (!response.ok) {
    const data: { error?: string } = await response.json().catch(() => ({}))
    throw new ContactServiceError(
      data.error ?? `Request failed with status ${response.status}`,
      response.status,
    )
  }
}
