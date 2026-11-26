<template>
  <section
    id="about"
    class="section about"
    aria-label="About me"
  >
    <div class="container">
      <h2 class="title">
        {{ t('about_me') }}
      </h2>
      <hr class="title-rule">
      <div class="row">
        <div class="col-xl-6 col-12">
          <Timeline :data="education" />
        </div>
        <div class="col-xl-6 col-12">
          <Timeline :data="experience" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import info from '../info'
import Timeline from './helpers/Timeline.vue'
import type { TimelineData } from '../types/info'

const { t } = useI18n()

const education: TimelineData = { title: 'study', data: info.education }
const experience: TimelineData = { title: 'works', data: info.experiences }
</script>
