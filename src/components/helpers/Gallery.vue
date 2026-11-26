<template>
  <div class="gallery">
    <div class="gallery__row">
      <div
        v-for="(image, idx) in images"
        :key="idx"
        class="gallery__col"
      >
        <img
          class="gallery__img"
          :src="image.img"
          @click="open(idx)"
        >
        <p
          v-if="image.title"
          class="gallery__title"
        >
          {{ image.title }}
        </p>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="lightbox.open"
          class="lightbox"
          @click="close"
        >
          <button
            type="button"
            class="lightbox__close"
            aria-label="Close"
            @click="close"
          >
            <i class="fas fa-times" />
          </button>
          <img
            class="lightbox__img"
            :src="lightbox.src"
            :alt="lightbox.title"
          >
          <div class="lightbox__caption">
            {{ lightbox.title }}
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { PortfolioPicture } from '../../types/info'

const { images } = defineProps<{ images: PortfolioPicture[] }>()

const lightbox = reactive({ open: false, src: '', title: '' })

function open(idx: number) {
  const image = images[idx]
  if (!image) return
  lightbox.src = image.img
  lightbox.title = image.title ?? ''
  lightbox.open = true
}

function close() {
  lightbox.open = false
}
</script>
