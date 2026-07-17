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
const errorMessage = ref('')
const loading = ref(false)
const showPassword = ref(false)

const register = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    await auth.signup(email.value, password.value)

    swal.fire({
      icon: 'success',
      title: 'Account created!',
      text: 'Registration successful! Check your email to confirm your account.',
    })
  } catch (error) {
    swal.fire({
      icon: 'error',
      title: 'Registration failed',
      text: error.message,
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
      <!-- Header -->

      <div class="relative mb-8 flex items-center justify-center">
        <button
          @click="router.back()"
          class="absolute left-0 h-11 w-11 rounded-xl border border-slate-800 bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition"
        >
          <ArrowLeft class="h-5 w-5" />
        </button>

        <div
          class="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20"
        >
          <Wallet class="h-8 w-8 text-white" />
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 class="text-3xl font-bold text-center">Create Account</h1>

        <p class="text-center text-slate-400 mt-2">Start tracking your expenses today.</p>

        <form @submit.prevent="register" class="mt-8 space-y-4">
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500 transition"
          />

          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              required
              minlength="6"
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

          <p v-if="errorMessage" class="text-red-400 text-sm">
            {{ errorMessage }}
          </p>

          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {{ loading ? 'Creating...' : 'Create Account' }}
          </button>
        </form>

        <button
          @click="router.push('/login')"
          class="mt-5 w-full text-sm text-slate-400 hover:text-white"
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  </main>
</template>
