<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import {
  KeywordHighlight,
  flattenKeywordHighlightGroups,
  type KeywordHighlightGroup,
  type KeywordHighlightLevel,
} from '../features/editor/extensions/KeywordHighlight'

const keywordHighlightGroups = ref<KeywordHighlightGroup[]>([
  {
    level: 'danger',
    texts: ['危险'],
  },
  {
    level: 'warning',
    texts: ['报警'],
  },
])
const newKeywordText = ref('')
const newKeywordLevel = ref<KeywordHighlightLevel>('warning')
const keywordHighlightRules = computed(() => flattenKeywordHighlightGroups(keywordHighlightGroups.value))

const editor = useEditor({
  extensions: [
    StarterKit,
    KeywordHighlight.configure({
      keywords: keywordHighlightRules.value,
    }),
  ],
  content: `
    <h2>Prompt 草稿</h2>
    <p>请根据用户输入，总结下面的内容，并输出三个行动建议。如果内容包含危险信号，需要提醒用户报警。</p>
    <ul>
      <li>保留关键信息</li>
      <li>使用清晰的结构</li>
      <li>语气专业但自然</li>
    </ul>
  `,
  editorProps: {
    attributes: {
      class:
        'min-h-[360px] rounded-lg bg-white px-5 py-4 text-sm leading-7 text-slate-800 outline-none',
    },
  },
})

const documentJson = computed(() => {
  return editor.value ? JSON.stringify(editor.value.getJSON(), null, 2) : ''
})

const documentHtml = computed(() => {
  return formatHtml(editor.value?.getHTML() ?? '')
})

function addKeywordRule() {
  const text = newKeywordText.value.trim()

  if (!text) {
    return
  }

  const nextGroups = keywordHighlightGroups.value.map((group) => ({
    ...group,
    texts: group.texts.filter((item) => item !== text),
  }))
  const targetGroup = nextGroups.find((group) => group.level === newKeywordLevel.value)

  if (targetGroup) {
    targetGroup.texts = [...targetGroup.texts, text]
  }

  keywordHighlightGroups.value = nextGroups
  editor.value?.commands.setKeywordHighlightRules(keywordHighlightRules.value)
  newKeywordText.value = ''
}

function removeKeywordRule(text: string) {
  keywordHighlightGroups.value = keywordHighlightGroups.value.map((group) => ({
    ...group,
    texts: group.texts.filter((item) => item !== text),
  }))

  editor.value?.commands.setKeywordHighlightRules(keywordHighlightRules.value)
}

function getKeywordRuleClass(level: KeywordHighlightLevel) {
  return level === 'danger'
    ? 'border-red-200 bg-red-50 text-red-700'
    : 'border-amber-200 bg-amber-50 text-amber-700'
}

function formatHtml(html: string) {
  return html
    .replace(/></g, '>\n<')
    .split('\n')
    .reduce(
      (result, line) => {
        const trimmedLine = line.trim()

        if (trimmedLine.startsWith('</')) {
          result.indent = Math.max(result.indent - 1, 0)
        }

        result.lines.push(`${'  '.repeat(result.indent)}${trimmedLine}`)

        const isOpeningTag = /^<[^/!][^>]*>$/.test(trimmedLine)
        const isSelfClosingTag = /\/>$/.test(trimmedLine)
        const hasClosingTagOnSameLine = /^<([a-zA-Z0-9-]+)[^>]*>.*<\/\1>$/.test(trimmedLine)

        if (isOpeningTag && !isSelfClosingTag && !hasClosingTagOnSameLine) {
          result.indent += 1
        }

        return result
      },
      {
        indent: 0,
        lines: [] as string[],
      },
    )
    .lines.join('\n')
}

onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<template>
  <section class="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_28rem]">
    <div class="grid min-w-0 gap-5">
      <div class="min-w-0 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
        <EditorContent :editor="editor" />
      </div>

      <div class="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h2 class="text-sm font-semibold text-slate-950">当前关键词规则</h2>
        <form class="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_8rem_auto]" @submit.prevent="addKeywordRule">
          <input
            v-model="newKeywordText"
            class="min-w-0 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
            placeholder="输入关键词"
            type="text"
          />
          <select
            v-model="newKeywordLevel"
            class="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-slate-400"
          >
            <option value="warning">warning</option>
            <option value="danger">danger</option>
          </select>
          <button
            class="rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            type="submit"
          >
            添加
          </button>
        </form>
        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="rule in keywordHighlightRules"
            :key="rule.text"
            class="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-medium"
            :class="getKeywordRuleClass(rule.level)"
          >
            <span>{{ rule.text }} / {{ rule.level }}</span>
            <button
              class="text-current opacity-60 transition hover:opacity-100"
              type="button"
              :aria-label="`删除关键词 ${rule.text}`"
              @click="removeKeywordRule(rule.text)"
            >
              ×
            </button>
          </span>
        </div>
      </div>
    </div>

    <aside class="grid min-w-0 gap-5">
      <div class="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="border-b border-slate-200 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-950">Tiptap JSON</h2>
          <p class="mt-1 text-xs text-slate-500">先观察编辑器内部保存的结构化数据。</p>
        </div>
        <pre class="max-h-[360px] overflow-y-auto whitespace-pre-wrap break-words p-4 text-xs leading-5 text-slate-700">{{ documentJson }}</pre>
      </div>

      <div class="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div class="border-b border-slate-200 px-4 py-3">
          <h2 class="text-sm font-semibold text-slate-950">HTML 输出</h2>
          <p class="mt-1 text-xs text-slate-500">观察同一份内容转换成 HTML 后的样子。</p>
        </div>
        <pre class="max-h-[220px] overflow-y-auto whitespace-pre-wrap break-words p-4 text-xs leading-5 text-slate-700">{{ documentHtml }}</pre>
      </div>
    </aside>
  </section>
</template>

<style scoped>
:deep(.tiptap h1) {
  margin: 0 0 1rem;
  font-size: 1.5rem;
  font-weight: 750;
  line-height: 1.25;
  color: #020617;
}

:deep(.tiptap h2) {
  margin: 0 0 0.75rem;
  font-size: 1.125rem;
  font-weight: 700;
  color: #020617;
}

:deep(.tiptap h3) {
  margin: 0 0 0.625rem;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  color: #0f172a;
}

:deep(.tiptap p) {
  margin: 0 0 0.75rem;
}

:deep(.tiptap ul) {
  margin: 0.75rem 0;
  padding-left: 1.25rem;
  list-style: disc;
}

:deep(.tiptap pre) {
  margin: 0.75rem 0;
  overflow: auto;
  border-radius: 0.5rem;
  background: #0f172a;
  padding: 0.875rem;
  color: #e2e8f0;
}

:deep(.keyword-highlight) {
  border-radius: 0.25rem;
  box-shadow: inset 0 0 0 1px currentColor;
  font-weight: 600;
  margin: 0 0.1em;
  padding: 0 0.2em;
}

:deep(.keyword-highlight-danger) {
  background: #fee2e2;
  color: #b91c1c;
}

:deep(.keyword-highlight-warning) {
  background: #fef3c7;
  color: #b45309;
}
</style>
