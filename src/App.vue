<template>
  <div
    id="app"
    :class="{ 'night-mode': nightMode }"
  >
    <Navbar
      :night-mode="nightMode"
      @scroll="scrollTo"
      @night-mode="switchMode"
    />
    <div class="parent">
      <Home :night-mode="nightMode" />
      <About
        id="about"
        :night-mode="nightMode"
      />
      <Skills
        id="skills"
        :night-mode="nightMode"
      />
      <Portfolio
        id="portfolio"
        :night-mode="nightMode"
      />
      <Contact
        id="contact"
        :night-mode="nightMode"
      />
      <Footer :night-mode="nightMode" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Cookie from 'js-cookie'
import info from './info'
import Navbar from './components/Navbar.vue'
import Home from './components/Home.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Portfolio from './components/Portfolio.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'

const sections = ['about', 'contact', 'skills', 'portfolio'] as const

const nightMode = ref(true)
const savedMode = Cookie.get('nightMode')
if (savedMode !== undefined && savedMode !== null) {
  nightMode.value = savedMode === 'true'
}

const router = useRouter()

function scrollTo(id: string) {
  if (id === 'home') {
    router.push('/').catch(() => {})
    window.scrollTo({ top: -80, behavior: 'smooth' })
    return
  }
  const target = document.getElementById(id)
  if (!target) return
  window.scrollTo({ top: target.offsetTop - 35, behavior: 'smooth' })
  router.push(`/${id}`).catch(() => {})
}

function switchMode(mode: boolean) {
  nightMode.value = mode
  if (info.config.use_cookies) Cookie.set('nightMode', String(mode))
}

// Deep links that load the page with a section in the path
onMounted(() => {
  for (const id of sections) {
    if (window.location.pathname.includes(id)) {
      const target = document.getElementById(id)
      if (target) {
        window.scrollTo({ top: target.offsetTop - 35, behavior: 'smooth' })
      }
    }
  }
})
</script>

<style scoped>
.parent {
  margin-top: 38px;
  padding-top: 40px;
  position: relative;
}
</style>
