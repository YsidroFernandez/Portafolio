<template>
  <footer class="section footer">
    <div class="container footer__row">
      <span class="footer__copy">© {{ new Date().getFullYear() }} Copyright: Ysidro Fernández</span>
      <div class="footer__links">
        <button
          v-for="link of linkList"
          :key="link.key"
          type="button"
          class="footer-link"
          :title="link.key"
          :aria-label="link.key"
          @click="open(link.key)"
        >
          <i :class="link.icon" />
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import info from '../info'

const linkList = [
  { key: 'linkedin', icon: 'fab fa-linkedin' },
  { key: 'github', icon: 'fab fa-github' },
  { key: 'resume', icon: 'fa fa-file' },
] as const

function open(key: (typeof linkList)[number]['key']) {
  window.open(info.links[key], '_blank')
}
</script>
