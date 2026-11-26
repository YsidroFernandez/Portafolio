<template>
  <section
    id="contact"
    class="section contact"
  >
    <div class="container">
      <h2 class="title">
        {{ t('contact') }}
      </h2>
      <hr class="title-rule">
      <form
        class="contact-form"
        novalidate
        @submit.prevent="submit"
      >
        <div class="contact-field">
          <label
            class="contact-label"
            for="contact-name"
          >{{ t('contact_name') }}</label>
          <input
            id="contact-name"
            v-model="form.name"
            type="text"
            maxlength="100"
            placeholder=""
            required
            :class="{ 'contact-input--invalid': !!errors.name }"
            @input="clearError('name')"
          >
          <span
            v-if="errors.name"
            class="contact-error"
            role="alert"
          >{{ errors.name }}</span>
        </div>

        <div class="contact-field">
          <label
            class="contact-label"
            for="contact-email"
          >{{ t('contact_email') }}</label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            placeholder=""
            required
            :class="{ 'contact-input--invalid': !!errors.email }"
            @input="clearError('email')"
          >
          <span
            v-if="errors.email"
            class="contact-error"
            role="alert"
          >{{ errors.email }}</span>
        </div>

        <div class="contact-field">
          <label
            class="contact-label"
            for="contact-message"
          >{{ t('contact_message') }}</label>
          <textarea
            id="contact-message"
            v-model="form.message"
            rows="5"
            maxlength="2000"
            placeholder=""
            required
            :class="{ 'contact-input--invalid': !!errors.message }"
            @input="clearError('message')"
          />
          <span
            v-if="errors.message"
            class="contact-error"
            role="alert"
          >{{ errors.message }}</span>
        </div>

        <button
          type="submit"
          class="contact-submit"
          :disabled="submitting"
        >
          {{ submitting ? t('sending') : t('contact_send') }}
        </button>
      </form>
    </div>

    <Snackbar
      :show="snackbar.show"
      :message="snackbar.message"
      :color="snackbar.color"
      @close="hideSnackbar"
    />
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { isEmail, isLength } from 'validator'
import { sendContactMessage } from '../services/contact'
import Snackbar from './helpers/Snackbar.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

interface ContactForm {
  name: string
  email: string
  message: string
}

interface ContactErrors {
  name: string
  email: string
  message: string
}

const form = reactive<ContactForm>({ name: '', email: '', message: '' })
const errors = reactive<ContactErrors>({ name: '', email: '', message: '' })
const submitting = ref(false)
const snackbar = reactive({ show: false, message: '', color: '' })

type Field = keyof ContactForm

function clearError(field: Field) {
  errors[field] = ''
}

function validate(): boolean {
  errors.name = isLength(form.name.trim(), { min: 2, max: 100 })
    ? ''
    : 'Please enter a valid name (2-100 characters).'
  errors.email = isEmail(form.email.trim())
    ? ''
    : 'Please enter a valid email address.'
  errors.message = isLength(form.message.trim(), { min: 10, max: 2000 })
    ? ''
    : 'Please write a message of at least 10 characters.'
  return !errors.name && !errors.email && !errors.message
}

async function submit(event: Event) {
  event.preventDefault()
  if (!validate()) {
    const first: Field = errors.name ? 'name' : errors.email ? 'email' : 'message'
    document.getElementById(`contact-${first}`)?.focus()
    return
  }

  submitting.value = true
  try {
    await sendContactMessage(form)
    form.name = ''
    form.email = ''
    form.message = ''
    showSnackbar('Thanks! Your message was received.', '#2e8b57')
  } catch {
    showSnackbar('Something went wrong. Please try again.', '#a54b4b')
  } finally {
    submitting.value = false
  }
}

function showSnackbar(message: string, color: string) {
  snackbar.message = message
  snackbar.color = color
  snackbar.show = true
  setTimeout(() => {
    snackbar.show = false
  }, 3500)
}

function hideSnackbar() {
  snackbar.show = false
}
</script>
