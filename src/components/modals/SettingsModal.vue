<script setup>
const props = defineProps({
  open: Boolean,
})

const emit = defineEmits(['close'])
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
  >
    <div
      class="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6"
    >
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-white">Settings</h2>

        <button
          @click="emit('close')"
          class="rounded-lg px-3 py-2 text-white hover:bg-slate-800"
        >
          ✕
        </button>
      </div>

      <p class="mt-6 text-slate-400">
        This is the settings modal
      </p>
    </div>
  </div>
</template>