<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import { ArrowLeft, Wallet } from 'lucide-vue-next'
import { swal } from '@/lib/swal'

const auth = useAuthStore()
const router = useRouter()

const email = ref('')
// const message = ref('')
// const error = ref('')
const loading = ref(false)

const sendReset = async () => {
  // error.value = ''
  // message.value = ''
  loading.value = true

  try {
    await auth.resetPassword(email.value)

    swal.fire({
      icon: 'success',
      title: 'Email sent!',
      text: 'Check your inbox for the password reset link.',
    })
  } catch (err) {
    await swal.fire({
      icon: 'error',
      title: 'Reset failed',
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

      <!-- Card -->

      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 class="text-3xl font-bold text-center">Forgot Password</h1>

        <p class="mt-2 text-center text-slate-400">
          Enter your email and we'll send you a reset link.
        </p>

        <form @submit.prevent="sendReset" class="mt-8 space-y-4">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            required
            class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500 transition"
          />

          <!-- <p v-if="error" class="text-sm text-red-400">
            {{ error }}
          </p>

          <p v-if="message" class="text-sm text-green-400">
            {{ message }}
          </p> -->

          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {{ loading ? 'Sending...' : 'Send Reset Email' }}
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-slate-500">
          Remember your password?

          <button @click="router.push('/login')" class="text-blue-400 hover:underline ml-1">
            Login
          </button>
        </p>
      </div>
    </div>
  </main>
</template>
