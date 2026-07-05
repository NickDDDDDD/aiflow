<template>
  <section class="grid h-[calc(100vh-9.5rem)] min-h-[560px] gap-4 lg:grid-cols-[17rem_1fr_20rem]">
    <aside class="rounded-lg border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-4 py-3">
        <h2 class="text-sm font-semibold text-slate-950">节点库</h2>
      </div>

      <div class="space-y-3 p-4">
        <button
          class="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-left text-sm text-slate-700 transition hover:border-slate-300 hover:bg-white"
          type="button"
        >
          开始节点
        </button>
        <button
          class="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-left text-sm text-slate-700 transition hover:border-slate-300 hover:bg-white"
          type="button"
        >
          Prompt 节点
        </button>
      </div>
    </aside>

    <div class="relative overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div class="relative flex h-full items-center justify-center">
        <div class="rounded-lg border border-slate-300 bg-white px-5 py-4 shadow-sm">
          <div class="text-sm font-semibold text-slate-950">Prompt 节点</div>
          <div class="mt-1 text-xs text-slate-500">下一步会把它变成真正的工作流节点组件</div>
        </div>
      </div>
    </div>

    <aside class="rounded-lg border border-slate-200 bg-white">
      <div class="border-b border-slate-200 px-4 py-3">
        <h2 class="text-sm font-semibold text-slate-950">属性面板</h2>
      </div>

      <div class="space-y-4 p-4 text-sm text-slate-600">
        <p>选中节点后，这里会展示节点名称、输入输出、Prompt 配置等内容。</p>
        <div class="rounded-md bg-slate-50 p-3 text-xs leading-5 text-slate-500">
          当前页面还是静态骨架，目的是先确定编辑器的三栏结构。
        </div>
      </div>
    </aside>
  </section>
</template>
