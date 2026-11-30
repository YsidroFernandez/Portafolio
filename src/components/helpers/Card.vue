<template>
  <div class="card-wrapper">
    <div class="card-item">
      <img
        class="card-item__img"
        :src="portfolio.pictures[0]?.img ?? ''"
        alt=""
      >
      <div class="card-item__body">
        <h5 class="card-item__title">
          {{ portfolio.name }}
        </h5>
        <div class="card-item__badges">
          <span
            v-for="tech in portfolio.technologies"
            :key="tech"
            class="card-item__badge"
          >{{ tech }}</span>
        </div>
        <p class="card-item__desc">
          {{ portfolio.description }}
        </p>
        <div class="card-item__actions">
          <button
            class="card-item__btn"
            type="button"
            @click="emit('show', portfolio)"
          >
            {{ t('read_more') }}
          </button>
          <button
            v-if="portfolio.visit"
            class="card-item__btn card-item__btn--visit"
            type="button"
            @click="open(portfolio.visit)"
          >
            {{ t('visit_website') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { PortfolioEntry } from '../../types/info'

const { t } = useI18n()

const props = defineProps<{ portfolio: PortfolioEntry; nightMode: boolean }>()
const emit = defineEmits<{ show: [portfolio: PortfolioEntry] }>()

// console.log(props.portfolio)

function open(url: string) {
  window.open(url, '_blank')
}
</script>
