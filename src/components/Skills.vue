<template>
  <section
    id="skills"
    class="section skills"
  >
    <div class="container">
      <h2 class="title">
        {{ i18n.t('skills') }}
      </h2>
      <hr class="title-rule">
      <div class="skills-grid">
        <div
          v-for="(skill, idx) in skillGroups"
          :key="idx"
          class="skill-card"
        >
          <i
            class="skill-icon"
            :class="skill.icon"
          />
          <h3 class="skill-title">
            {{ skill.title }}
          </h3>
          <span class="skill-tags">
            <span
              v-for="tag in skill.info"
              :key="tag"
              class="skill-tag"
            >{{ tag }}</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SkillGroup } from '../types/info'

const i18n = useI18n()

// vue-i18n 11 no considera arrays como mensajes válidos, así que los grupos
// de habilidades se leen directamente de los mensajes del locale actual.
const skillGroups = computed<SkillGroup[]>(() => {
  const current = i18n.getLocaleMessage(i18n.locale.value) as Record<string, unknown>
  const fallback = i18n.getLocaleMessage('en') as Record<string, unknown>
  const groups = current.skills_array ?? fallback.skills_array
  return Array.isArray(groups) ? (groups as SkillGroup[]) : []
})
</script>
