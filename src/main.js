import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { supabase } from './lib/supabase'
import { useAuthStore } from '@/stores/authStore'

const app = createApp(App)

const pinia = createPinia()

app.use(pinia)
app.use(router)

const auth = useAuthStore(pinia)

// Restore logged in user on refresh
await auth.getUser()

// Keep auth state synced
supabase.auth.onAuthStateChange((event, session) => {
  auth.user = session?.user ?? null

  if (event === 'SIGNED_IN') {
    router.push('/dashboard')
  }

  if (event === 'SIGNED_OUT') {
    router.push('/')
  }
})

app.mount('#app')