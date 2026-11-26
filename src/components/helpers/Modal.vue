<template>
  <div
    class="modal-mask"
    role="dialog"
    aria-modal="true"
    :aria-label="portfolio.name"
  >
    <div class="modal-wrapper">
      <div class="modal-container">
        <div class="modal-header">
          <span class="modal-name">
            <a
              href="#"
              @click.prevent="open(portfolio.visit)"
            >{{ portfolio.name }}</a>
          </span>
          <button
            type="button"
            class="modal-close"
            aria-label="Close"
            @click="emitClose"
          >
            <i class="fas fa-times" />
          </button>
        </div>
        <div class="modal-body">
          <div class="modal-meta">
            {{ portfolio.date }} • {{ portfolio.category }}
          </div>
          <div class="modal-badges">
            <span
              v-for="tech in portfolio.technologies"
              :key="tech"
              class="card-item__badge"
            >{{ tech }}</span>
          </div>
          <div class="modal-desc">
            {{ portfolio.description }}
          </div>
          <hr>
          <Gallery :images="portfolio.pictures" />
        </div>
        <div class="modal-actions">
          <!-- <button
            class="modal-btn"
            @click="open(portfolio.github)"
          >
            GitHub
          </button> -->
          <button
            class="modal-btn"
            @click="emitClose"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import type { PortfolioEntry } from '../../types/info'
import Gallery from './Gallery.vue'

defineProps<{ portfolio: PortfolioEntry; nightMode: boolean }>()
const emit = defineEmits<{ close: [] }>()

onMounted(() => {
  document.body.classList.add('modal-open')
})

onUnmounted(() => {
  document.body.classList.remove('modal-open')
})

function open(url: string) {
  window.open(url, '_blank')
}

function emitClose() {
  emit('close')
}
</script>
