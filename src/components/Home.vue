<template>
  <section class="section home">
    <div class="container home__container">
      <div class="row align-items-center">
        <div class="col-xl-6 col-md-6 col-12 text-center">
          <img
            :src="picture"
            class="home__img"
            alt="Ysidro Fernández"
          >
        </div>
        <div class="col-xl-6 col-md-6 col-12 pt-5">
          <h1 class="home__title">
            {{ t('name') }}
          </h1>
          <p class="home__desc">
            {{ t('description') }}
          </p>
          <div class="home__links">
            <button
              v-for="link of linkList"
              :key="link.key"
              type="button"
              class="link-btn"
              :title="link.label"
              :aria-label="link.label"
              @click="open(link.key)"
            >
              <i :class="link.icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import info from '../info'

const { t } = useI18n()

const picture = info.flat_picture

const linkList = [
  { key: 'linkedin', icon: 'fab fa-linkedin', label: 'LinkedIn' },
  { key: 'github', icon: 'fab fa-github', label: 'GitHub' },
  { key: 'resume', icon: 'fa fa-file', label: 'Resume' },
] as const

function open(key: (typeof linkList)[number]['key']) {
  window.open(info.links[key], '_blank')
}
</script>
