<script setup>
import { ArrowLeft, Wallet } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
    <div class="w-full max-w-sm">
      <!-- Top -->
      <div class="relative mb-8 flex items-center justify-center">
        <!-- Back Button -->
        <button
          @click="router.back()"
          class="absolute left-0 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 transition hover:bg-slate-800"
        >
          <ArrowLeft class="h-5 w-5" />
        </button>

        <!-- Logo -->
        <div
          class="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/20"
        >
          <Wallet class="h-7 w-7 text-white" />
        </div>
      </div>

      <!-- Card -->
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 class="text-center text-3xl font-bold">Get Started</h1>

        <p class="mt-2 text-center text-slate-400">Choose how you'd like to continue.</p>

        <div class="mt-8 space-y-4">
          <button
            @click="router.push('/login')"
            class="w-full rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-700"
          >
            Log In
          </button>

          <button
            @click="router.push('/register')"
            class="w-full rounded-xl border border-slate-700 py-3 font-semibold transition hover:bg-slate-800"
          >
            Create Account
          </button>
        </div>
      </div>

      <!-- Footer -->
      <p class="mt-6 text-center text-sm text-slate-500">
        By continuing, you agree to our
        <span class="text-blue-400 hover:underline cursor-pointer"> Terms </span>
        and
        <span class="text-blue-400 hover:underline cursor-pointer"> Privacy Policy </span>.
      </p>
    </div>
  </main>
</template>
