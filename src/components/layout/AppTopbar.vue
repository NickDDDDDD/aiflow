<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => String(route.meta.title ?? 'AIFlow'))
const description = computed(() => String(route.meta.description ?? ''))
</script>

<template>
  <header class="border-b border-slate-200 bg-white/90 px-6 py-4 backdrop-blur">
    <div class="flex flex-col gap-1">
      <h1 class="text-xl font-semibold text-slate-950">{{ title }}</h1>
      <p v-if="description" class="text-sm text-slate-500">{{ description }}</p>
    </div>
  </header>
</template>
