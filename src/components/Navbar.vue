<template>
  <nav
    class="navbar navbar-expand-lg navbar-light fixed-top p-st"
    :class="{ 'navbar-night': nightMode }"
  >
    <div class="container">
      <a
        class="navbar-brand"
        href="/"
        @click.prevent="emitScroll('home')"
      >
        <Logo :night-mode="nightMode" />
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon" />
      </button>
      <div
        id="navbarSupportedContent"
        class="collapse navbar-collapse"
      >
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <a
              class="nav-link"
              href="/about"
              @click.prevent="emitScroll('about')"
            >{{ t('about') }}</a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              href="/skills"
              @click.prevent="emitScroll('skills')"
            >{{ t('skills') }}</a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              href="/portfolio"
              @click.prevent="emitScroll('portfolio')"
            >{{ t('projects') }}</a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              href="/contact"
              @click.prevent="emitScroll('contact')"
            >{{ t('contact') }}</a>
          </li>
        </ul>
        <select
          v-model="locale"
          class="form-select nav-lang"
          aria-label="Language"
        >
          <option
            v-for="lang of languages"
            :key="lang"
            :value="lang"
          >
            {{ lang.toUpperCase() }}
          </option>
        </select>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Cookie from 'js-cookie'
import Logo from './helpers/Logo.vue'

const props = defineProps<{ nightMode: boolean }>()
const emit = defineEmits<{ scroll: [id: string]; nightMode: [mode: boolean] }>()

const { t, locale } = useI18n()

const languages = ['en', 'es'] as const

watch(locale, (value) => {
  if (value) Cookie.set('lang', value)
})

function emitScroll(id: string) {
  emit('scroll', id)
}
</script>
