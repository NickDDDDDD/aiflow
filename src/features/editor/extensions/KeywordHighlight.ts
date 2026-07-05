import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import { AhoCorasickKeywordMatcher } from '../keyword-matcher/AhoCorasickKeywordMatcher'
import { resolveKeywordMatches } from '../keyword-matcher/resolveKeywordMatches'

export type KeywordHighlightLevel = 'danger' | 'warning'

export type KeywordHighlightRule = {
  text: string
  level: KeywordHighlightLevel
}

export type KeywordHighlightGroup = {
  level: KeywordHighlightLevel
  texts: string[]
}

type KeywordHighlightOptions = {
  keywords: KeywordHighlightRule[]
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    keywordHighlight: {
      setKeywordHighlightRules: (keywords: KeywordHighlightRule[]) => ReturnType
    }
  }
}

const keywordHighlightPluginKey = new PluginKey<KeywordHighlightRule[]>('keywordHighlight')

function normalizeKeywordRules(keywords: KeywordHighlightRule[]) {
  return keywords
    .map((keyword) => ({
      ...keyword,
      text: keyword.text.trim(),
    }))
    .filter((keyword) => keyword.text)
}

export function flattenKeywordHighlightGroups(groups: KeywordHighlightGroup[]) {
  return groups.flatMap((group) =>
    group.texts.map((text) => ({
      text,
      level: group.level,
    })),
  )
}

export const KeywordHighlight = Extension.create<KeywordHighlightOptions>({
  name: 'keywordHighlight',

  addOptions() {
    return {
      keywords: [],
    }
  },

  addCommands() {
    return {
      setKeywordHighlightRules:
        (keywords) =>
        ({ dispatch, tr }) => {
          if (dispatch) {
            dispatch(tr.setMeta(keywordHighlightPluginKey, keywords))
          }

          return true
        },
    }
  },

  addProseMirrorPlugins() {
    const initialKeywords = normalizeKeywordRules(this.options.keywords)

    return [
      new Plugin<KeywordHighlightRule[]>({
        key: keywordHighlightPluginKey,
        state: {
          init() {
            return initialKeywords
          },
          apply(transaction, previousKeywords) {
            const nextKeywords = transaction.getMeta(keywordHighlightPluginKey)

            if (nextKeywords) {
              return normalizeKeywordRules(nextKeywords)
            }

            return previousKeywords
          },
        },
        props: {
          decorations(state) {
            const decorations: Decoration[] = []
            const keywords = keywordHighlightPluginKey.getState(state) ?? []

            if (keywords.length === 0) {
              return DecorationSet.empty
            }

            state.doc.descendants((node, position) => {
              if (!node.isText || !node.text) {
                return
              }

              const matches = resolveKeywordMatches(
                AhoCorasickKeywordMatcher.findMatches(node.text, keywords),
              )

              matches.forEach((match) => {
                decorations.push(
                  Decoration.inline(position + match.from, position + match.to, {
                    class: `keyword-highlight keyword-highlight-${match.rule.level}`,
                  }),
                )
              })
            })

            return DecorationSet.create(state.doc, decorations)
          },
        },
      }),
    ]
  },
})
