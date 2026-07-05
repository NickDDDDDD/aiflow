<script setup lang="ts">
import { RouterLink } from 'vue-router'

const navItems = [
  {
    label: '总览',
    to: '/dashboard',
    shortcut: 'D',
  },
  {
    label: '工作流',
    to: '/workflows',
    shortcut: 'W',
  },
  {
    label: '富文本实验室',
    to: '/editor-lab',
    shortcut: 'T',
  },
]
</script>

<template>
  <aside class="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:flex md:flex-col">
    <div class="border-b border-slate-200 px-5 py-5">
      <div class="text-lg font-semibold text-slate-950">AIFlow</div>
      <div class="mt-1 text-xs text-slate-500">AI 工作流学习项目</div>
    </div>

    <nav class="flex-1 space-y-1 px-3 py-4">
      <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" custom>
        <template #default="{ href, navigate, isActive }">
          <a
            :href="href"
            class="flex items-center justify-between rounded-md px-3 py-2.5 text-sm transition"
            :class="
              isActive
                ? 'bg-slate-950 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
            "
            @click="navigate"
          >
            <span>{{ item.label }}</span>
            <span
              class="grid h-5 w-5 place-items-center rounded border text-[10px]"
              :class="isActive ? 'border-white/20 text-slate-300' : 'border-slate-200 text-slate-400'"
            >
              {{ item.shortcut }}
            </span>
          </a>
        </template>
      </RouterLink>
    </nav>

    <div class="border-t border-slate-200 px-5 py-4">
      <div class="text-xs font-medium text-slate-500">当前阶段</div>
      <div class="mt-1 text-sm text-slate-900">前端基础骨架</div>
    </div>
  </aside>
</template>
