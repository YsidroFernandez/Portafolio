<template>
  <div
    class="snackbar"
    :class="{ 'is-visible': show }"
    :style="{ backgroundColor: color }"
    role="status"
  >
    <span class="snackbar__content">{{ message }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ show: boolean; message: string; color: string }>()
const emit = defineEmits<{ close: [] }>()

defineExpose({ close: () => emit('close') })
</script>

<style scoped>
.snackbar {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  z-index: 1080;
  min-width: min(90vw, 320px);
  max-width: 420px;
  padding: 0.75rem 1.25rem;
  margin: 0 auto;
  border-radius: 0.5rem;
  color: #fff;
  font-size: 0.95rem;
  line-height: 1.4;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateX(-50%) scale(0.96);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, transform 0.2s ease;
  cursor: default;
}

.snackbar.is-visible {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) scale(1);
}
</style>
