<template>
  <span class="wave">👋🏽npm </span>
</template>

<script setup lang="ts" />

<style scoped>
.wave {
  display: inline-block;
  transform-origin: 70% 70%;
  animation: wave-animation 2.5s infinite;
}

@keyframes wave-animation {
  0% { transform: rotate(0deg); }
  10% { transform: rotate(-10deg); }
  20% { transform: rotate(12deg); }
  30% { transform: rotate(-10deg); }
  40% { transform: rotate(9deg); }
  50% { transform: rotate(0deg); }
  100% { transform: rotate(0deg); }
}
</style>
