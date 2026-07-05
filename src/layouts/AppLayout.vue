<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppSidebar from '../components/layout/AppSidebar.vue'
import AppTopbar from '../components/layout/AppTopbar.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-100 text-slate-950">
    <div class="flex min-h-screen">
      <AppSidebar />

      <div class="flex min-w-0 flex-1 flex-col">
        <AppTopbar />

        <main class="min-w-0 flex-1 overflow-auto px-6 py-6">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>
