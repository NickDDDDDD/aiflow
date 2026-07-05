<template>
  <section class="space-y-6">
    <div class="grid gap-4 md:grid-cols-3">
      <div class="rounded-lg border border-slate-200 bg-white p-5">
        <div class="text-sm text-slate-500">工作流数量</div>
        <div class="mt-3 text-3xl font-semibold text-slate-950">0</div>
      </div>

      <div class="rounded-lg border border-slate-200 bg-white p-5">
        <div class="text-sm text-slate-500">今日运行</div>
        <div class="mt-3 text-3xl font-semibold text-slate-950">0</div>
      </div>

      <div class="rounded-lg border border-slate-200 bg-white p-5">
        <div class="text-sm text-slate-500">模型调用</div>
        <div class="mt-3 text-3xl font-semibold text-slate-950">0</div>
      </div>
    </div>

    <div class="rounded-lg border border-slate-200 bg-white p-6">
      <h2 class="text-base font-semibold text-slate-950">学习路线</h2>
      <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
        当前阶段先建立应用骨架。后续会逐步加入工作流画布、节点配置、Tiptap Prompt
        编辑器，再连接 Java 后端。
      </p>
    </div>
  </section>
</template>
