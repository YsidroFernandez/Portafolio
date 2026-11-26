<template>
  <div class="timeline-section">
    <p class="timeline-title">
      {{ t(data.title) }}
    </p>
    <ul class="timeline-list">
      <li
        v-for="entry of data.data"
        :key="entry.name"
        class="timeline-item"
      >
        <div class="timeline-body">
          <div class="timeline-name">
            {{ t(entry.name) }}, {{ t(entry.place) }}
          </div>
          <div class="timeline-position">
            {{ t(entry.degree ?? entry.position ?? '') }}{{ entry.gpa ? ` (${entry.gpa})` : '' }}
          </div>
          <div class="timeline-date">
            {{ t(entry.date) }}
          </div>
          <div class="timeline-desc">
            {{ t(entry.description) }}
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { TimelineData } from '../../types/info'

defineProps<{ data: TimelineData }>()
const { t } = useI18n()
</script>
