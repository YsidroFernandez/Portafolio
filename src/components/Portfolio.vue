<template>
  <section
    id="portfolio"
    class="section portfolio"
  >
    <div class="container">
      <h2 class="title">
        {{ t('projects') }}
      </h2>
      <hr class="title-rule">
      <div class="row">
        <div
          v-for="item of visibleItems"
          :key="item.name"
          class="col-12 col-md-6 col-xl-4"
        >
          <Card
            :portfolio="item"
            :night-mode="nightMode"
            @show="openModal"
          />
        </div>
      </div>
      <div class="text-center py-4">
        <button
          v-if="!isComplete"
          type="button"
          class="portfolio-more"
          @click="showMore"
        >
          {{ buttonLabel }}
        </button>
      </div>
    </div>
    <Transition name="modal">
      <Modal
        v-if="modalInfo"
        :portfolio="modalInfo"
        :night-mode="nightMode"
        @close="closeModal"
      />
    </Transition>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import info from '../info'
import Card from './helpers/Card.vue'
import Modal from './helpers/Modal.vue'
import type { PortfolioEntry, PortfolioPicture, PortfolioPlaceholder } from '../types/info'

const { nightMode } = defineProps<{ nightMode: boolean }>()
const { t, tm, locale } = useI18n()

const pageSize = 3
const page = ref(1)

// Los datos de los proyectos provienen de `info.js`. Cada entrada guarda claves
// de i18n (p. ej. `portfolio[0].name`); se resuelven en el idioma activo
// (es/en) mediante vue-i18n. Las imágenes no son traducibles y se toman tal cual.
function asPictures(key: string): PortfolioPicture[] {
  const value = tm(key)
  return Array.isArray(value) ? (value as PortfolioPicture[]) : []
}

function asStringList(key: string): string[] {
  const value = tm(key)
  return Array.isArray(value) ? value.map((entry) => String(entry)) : []
}

function toPortfolioEntry(placeholder: PortfolioPlaceholder): PortfolioEntry {
  return {
    name: t(placeholder.name),
    pictures: asPictures(placeholder.pictures),
    technologies: asStringList(placeholder.technologies),
    category: t(placeholder.category),
    date: t(placeholder.date),
    github: t(placeholder.github),
    visit: t(placeholder.visit),
    description: t(placeholder.description),
  }
}

const allItems = computed<PortfolioEntry[]>(() => {
  // Depende explícitamente del idioma activo: al cambiar `locale`
  // (es/en) se vuelven a resolver todas las traducciones de los proyectos.
  void locale.value
  return info.portfolio.map(toPortfolioEntry)
})

const visibleItems = computed(() => allItems.value.slice(0, page.value * pageSize))
const isComplete = computed(() => page.value * pageSize >= allItems.value.length)
const buttonLabel = computed(() => (isComplete.value ? t('show_less') : t('show_more')))

function showMore() {
  if (isComplete.value) {
    page.value = 1
  } else {
    page.value += 1
  }
}

const modalInfo = ref<PortfolioEntry | null>(null)
function openModal(item: PortfolioEntry) {
  modalInfo.value = item
}
function closeModal() {
  modalInfo.value = null
}
</script>
