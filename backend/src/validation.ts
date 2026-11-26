import validator from 'validator'
import type { ContactForm } from './contactService.ts'

export interface ValidationErrors {
  name?: string
  email?: string
  message?: string
}

function toString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export function validateContactForm(form: ContactForm): ValidationErrors {
  const errors: ValidationErrors = {}

  if (!validator.isLength(form.name.trim(), { min: 2, max: 100 })) {
    errors.name = 'Please enter a valid name (2-100 characters).'
  }
  if (!validator.isEmail(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!validator.isLength(form.message.trim(), { min: 10, max: 2000 })) {
    errors.message = 'Please write a message of at least 10 characters.'
  }

  return errors
}

export function validateContactBody(body: unknown): { form: ContactForm; errors: ValidationErrors } {
  const data = (body ?? {}) as Record<string, unknown>
  const form: ContactForm = {
    name: toString(data.name),
    email: toString(data.email),
    message: toString(data.message),
  }
  return { form, errors: validateContactForm(form) }
}
