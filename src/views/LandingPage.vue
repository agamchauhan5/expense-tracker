<script setup>
import { useRouter } from 'vue-router'
import { Wallet } from 'lucide-vue-next'

const router = useRouter()

const goToGetStarted = () => {
  router.push('/get-started')
}
</script>

<template>
  <main class="min-h-screen bg-slate-950 text-white">
    <!-- Navbar -->
    <nav class="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
      <div class="flex items-center gap-2">
        <div class="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center">
          <Wallet class="h-6 w-6 text-white" />
        </div>

        <h1 class="text-2xl font-bold">Expense Tracker</h1>
      </div>

      <!-- <div class="flex items-center gap-4">
        <button
          class="px-5 py-2 rounded-lg border border-slate-700 hover:bg-slate-800 hover:text-white transition"
        >
          Login
        </button>

        <button
          class="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-medium"
        >
          Sign Up
        </button>
      </div> -->

      <div>
        <button
          @click="goToGetStarted"
          class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold shadow-lg shadow-blue-600/20"
        >
          Get Started
        </button>
      </div>
    </nav>

    <!-- Hero -->
    <section class="max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">
      <div
        class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-8"
      >
        ✨ Smart money management made simple
      </div>

      <h2 class="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
        Take control of your
        <span class="text-blue-500"> money </span>
      </h2>

      <p class="mt-6 max-w-2xl mx-auto text-lg text-slate-400">
        Track your income, manage expenses, understand your spending habits, and build better
        financial decisions with a simple dashboard.
      </p>

      <div class="mt-10 flex justify-center gap-4">
        <!-- <button class="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition">
          Get Started
        </button> -->

        <button class="px-8 py-3 rounded-xl border border-slate-700 hover:bg-slate-800 transition">
          View Dashboard
        </button>
      </div>

      <!-- Fake Dashboard Preview -->
      <div
        class="mt-20 mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl"
      >
        <div class="grid md:grid-cols-3 gap-6">
          <div class="rounded-xl bg-slate-800 p-6">
            <p class="text-slate-400">Balance</p>

            <h3 class="text-3xl font-bold mt-2">----</h3>
          </div>

          <div class="rounded-xl bg-slate-800 p-6">
            <p class="text-slate-400">Income</p>

            <h3 class="text-3xl font-bold text-green-400 mt-2">----</h3>
          </div>

          <div class="rounded-xl bg-slate-800 p-6">
            <p class="text-slate-400">Expenses</p>

            <h3 class="text-3xl font-bold text-red-400 mt-2">----</h3>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
