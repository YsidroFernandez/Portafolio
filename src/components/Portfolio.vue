<template>
  <section
    id="portfolio"
    class="section portfolio"
  >
    <div class="container">
      <h2 class="title">
        {{ i18n.t('projects') }}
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
import Card from './helpers/Card.vue'
import Modal from './helpers/Modal.vue'
import type { PortfolioEntry } from '../types/info'

const { nightMode } = defineProps<{ nightMode: boolean }>()
const i18n = useI18n()

const pageSize = 3
const page = ref(1)

// vue-i18n 11 no considera arrays como mensajes válidos, así que los datos
// reales del Portfolio se leen directamente de los mensajes del locale
// actual (info.js referencia `portfolio[N]` en los archivos lang/*.json).
const allItems = computed<PortfolioEntry[]>(() => {
  const current = i18n.getLocaleMessage(i18n.locale.value) as Record<string, unknown>
  const fallback = i18n.getLocaleMessage('en') as Record<string, unknown>
  const data = current.portfolio ?? fallback.portfolio
  return Array.isArray(data) ? (data as PortfolioEntry[]) : []
})

const visibleItems = computed(() => allItems.value.slice(0, page.value * pageSize))
const isComplete = computed(() => page.value * pageSize >= allItems.value.length)
const buttonLabel = computed(() => (isComplete.value ? 'Show less' : 'Show more'))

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
