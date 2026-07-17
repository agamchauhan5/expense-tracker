<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import ProfileModal from '@/components/modals/ProfileModal.vue'
import SettingsModal from '@/components/modals/SettingsModal.vue'
import { swal } from '@/lib/swal'

import { ChevronUp, User, Settings, KeyRound, LogOut, Wallet } from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()

const menuOpen = ref(false)
const showProfile = ref(false)
const showSettings = ref(false)

const logout = async () => {
  const result = await swal.fire({
    title: 'Logout?',
    text: 'You will need to login again.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#2563eb',
    confirmButtonText: 'Logout',
  })

  if (result.isConfirmed) {
    await auth.logout()

    if (result.isConfirmed) {
      await auth.logout()

      await swal.fire({
        icon: 'success',
        title: 'Logged out!',
        text: 'See you again soon.',
      })

      router.push('/')
    }

    router.push('/')
  }
}
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white flex">
    <!-- Sidebar -->
    <aside class="w-72 border-r border-slate-800 bg-slate-900 flex flex-col justify-between">
      <div>
        <!-- Logo -->
        <div class="flex items-center gap-3 px-6 py-6 border-b border-slate-800">
          <div class="h-11 w-11 rounded-xl bg-blue-600 flex items-center justify-center">
            <Wallet class="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 class="font-bold text-lg">Expense Tracker</h1>
            <p class="text-sm text-slate-400">Personal Finance</p>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="p-4 space-y-2">
          <button
            class="w-full flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 font-medium"
          >
            Dashboard
          </button>

          <button
            class="w-full flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-800 transition"
          >
            Transactions
          </button>

          <button
            class="w-full flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-800 transition"
          >
            Categories
          </button>

          <button
            class="w-full flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-slate-800 transition"
          >
            Analytics
          </button>
        </nav>
      </div>

      <!-- Account -->
      <div class="relative border-t border-slate-800 p-4">
        <!-- Dropdown -->
        <div
          v-if="menuOpen"
          class="absolute bottom-20 left-4 right-4 rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden"
        >
          <button
            @click="((showProfile = true), (menuOpen = false))"
            class="flex w-full items-center gap-3 px-4 py-3 hover:bg-slate-800 transition"
          >
            <User class="h-5 w-5" />
            Profile
          </button>

          <button
            @click="((showSettings = true), (menuOpen = false))"
            class="flex w-full items-center gap-3 px-4 py-3 hover:bg-slate-800 transition"
          >
            <Settings class="h-5 w-5" />
            Settings
          </button>
          <button
            @click="router.push('/forgot-password')"
            class="flex w-full items-center gap-3 px-4 py-3 hover:bg-slate-800 transition"
          >
            <KeyRound class="h-5 w-5" />
            Change Password
          </button>

          <div class="border-t border-slate-800"></div>

          <button
            @click="logout"
            class="flex w-full items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut class="h-5 w-5" />
            Logout
          </button>
        </div>

        <!-- Account Button -->
        <button
          @click="menuOpen = !menuOpen"
          class="flex w-full items-center justify-between rounded-xl bg-slate-800 p-3 hover:bg-slate-700 transition"
        >
          <div class="flex items-center gap-3">
            <div
              class="h-11 w-11 rounded-full bg-blue-600 flex items-center justify-center font-bold"
            >
              {{ auth.user?.email?.charAt(0).toUpperCase() || '?' }}
            </div>

            <div class="text-left">
              <p class="font-medium">
                {{ auth.user?.email?.split('@')[0] || 'Account' }}
              </p>

              <p class="text-xs text-slate-400 truncate max-w-[130px]">
                {{ auth.user?.email }}
              </p>
            </div>
          </div>

          <ChevronUp class="h-5 w-5 transition" :class="{ 'rotate-180': !menuOpen }" />
        </button>
      </div>
    </aside>

    <!-- Main -->
    <section class="flex-1 p-8 overflow-y-auto">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-4xl font-bold">Dashboard</h2>

          <p class="text-slate-400 mt-1">Welcome back! Here's your financial overview.</p>
        </div>

        <button class="rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition">
          + Add Transaction
        </button>
      </div>

      <div class="grid grid-cols-4 gap-6">
        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <p class="text-slate-400">Balance</p>
          <h3 class="mt-3 text-3xl font-bold">$ ----</h3>
        </div>

        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <p class="text-slate-400">Income</p>
          <h3 class="mt-3 text-3xl font-bold text-green-400">$ ----</h3>
        </div>

        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <p class="text-slate-400">Expenses</p>
          <h3 class="mt-3 text-3xl font-bold text-red-400">$ ----</h3>
        </div>

        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <p class="text-slate-400">Savings</p>
          <h3 class="mt-3 text-3xl font-bold text-blue-400">$ ----</h3>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-6 mt-8">
        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6 min-h-[350px]">
          <h3 class="text-2xl font-semibold mb-6">Recent Transactions</h3>

          <div class="text-slate-500">No transactions yet.</div>
        </div>

        <div class="rounded-2xl bg-slate-900 border border-slate-800 p-6 min-h-[350px]">
          <h3 class="text-2xl font-semibold mb-6">Spending Overview</h3>

          <div class="text-slate-500">Chart coming soon...</div>
        </div>
      </div>
    </section>
  </main>
  <ProfileModal :open="showProfile" @close="showProfile = false" />

  <SettingsModal :open="showSettings" @close="showSettings = false" />
</template>
