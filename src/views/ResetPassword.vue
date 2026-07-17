<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import { ArrowLeft, Eye, EyeOff, Wallet } from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()

const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const update = async () => {
  error.value = ''

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match'

    return
  }

  loading.value = true

  try {
    await auth.updatePassword(password.value)

    router.push('/login')
  } catch (err) {
    error.value = err.message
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

        <div class="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center">
          <Wallet class="h-8 w-8 text-white" />
        </div>
      </div>

      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 class="text-3xl font-bold text-center">New Password</h1>

        <p class="text-center text-slate-400 mt-2">Create your new secure password</p>

        <form @submit.prevent="update" class="mt-8 space-y-4">
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="New password"
              class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 pr-12 outline-none focus:border-blue-500"
            />

            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <Eye v-if="!showPassword" class="h-5 w-5" />
              <EyeOff v-else class="h-5 w-5" />
            </button>
          </div>

          <div class="relative">
            <input
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              placeholder="Confirm password"
              class="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 pr-12 outline-none focus:border-blue-500"
            />

            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <Eye v-if="!showConfirmPassword" class="h-5 w-5" />
              <EyeOff v-else class="h-5 w-5" />
            </button>
          </div>

          <p v-if="error" class="text-red-400 text-sm">
            {{ error }}
          </p>

          <button
            :disabled="loading"
            class="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {{ loading ? 'Updating...' : 'Change Password' }}
          </button>
        </form>
      </div>
    </div>
  </main>
</template>
