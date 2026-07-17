<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import { ArrowLeft, Eye, EyeOff, Wallet } from 'lucide-vue-next'
import { swal } from '@/lib/swal'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

const login = async () => {
  error.value = ''
  loading.value = true

  try {
    await auth.login(email.value, password.value)

    swal.fire({
      icon: 'success',
      title: 'Welcome back!',
      text: 'Login successful',
    })
    router.push('/dashboard')
  } catch (err) {
    swal.fire({
      icon: 'error',
      title: 'Login failed',
      text: err.message,
      confirmButtonColor: '#2563eb',
    })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
    <div class="w-full max-w-sm">
      <div class="relative mb-8 flex items-center justify-center">
        <button
          @click="router.back()"
          class="absolute left-0 h-11 w-11 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition"
        >
          <ArrowLeft class="h-5 w-5" />
        </button>

        <div class="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center">
          <Wallet class="h-6 w-6 text-white" />
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 class="text-3xl font-bold text-center">Welcome Back</h1>

        <p class="text-center text-slate-400 mt-2">Login to manage your expenses</p>

        <form @submit.prevent="login" class="mt-8 space-y-4">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500 transition"
          />

          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 pr-12 outline-none focus:border-blue-500 transition"
            />

            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <Eye v-if="!showPassword" class="h-5 w-5" />

              <EyeOff v-else class="h-5 w-5" />
            </button>
          </div>

          <p v-if="error" class="text-sm text-red-400">
            {{ error }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>
        </form>

        <button
          @click="router.push('/forgot-password')"
          class="mt-5 w-full text-sm text-blue-400 hover:underline"
        >
          Forgot password?
        </button>

        <p class="mt-6 text-center text-sm text-slate-500">
          Don't have an account?

          <button @click="router.push('/register')" class="text-blue-400 hover:underline ml-1">
            Create one
          </button>
        </p>
      </div>
    </div>
  </main>
</template>
