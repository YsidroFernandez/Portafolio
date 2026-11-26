import './styles/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createI18n } from 'vue-i18n'
import Cookie from 'js-cookie'
import { initAos } from './utils/aos'
import en from '../lang/en.json'
import es from '../lang/es.json'

// With the catch-all route, every section stays mounted and navigation is
// handled by App.scrollTo, so deep links still scroll to the section.
const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/:pathMatch(.*)*', component: App }],
})

const i18n = createI18n({
  legacy: false,
  locale: Cookie.get('lang') ?? 'en',
  fallbackLocale: 'en',
  messages: { en, es },
})

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')

initAos()
