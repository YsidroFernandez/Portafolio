<template>
  <div class="logo-div">
    <span class="logo-title-name">{{ name }}</span>
  </div>
</template>

<script setup lang="ts">
import info from '../../info'

const name = info.logo_name
</script>

<style scoped>
.logo-title-name {
  font-size: 1.875rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  transition: letter-spacing 0.3s ease;
}

.logo-div:hover .logo-title-name {
  letter-spacing: 0;
}
</style>
