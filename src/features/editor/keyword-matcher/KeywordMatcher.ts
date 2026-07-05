import type { KeywordHighlightRule } from '../extensions/KeywordHighlight'

export type KeywordMatch = {
  from: number
  to: number
  rule: KeywordHighlightRule
}

export type KeywordMatcher = {
  findMatches: (text: string, rules: KeywordHighlightRule[]) => KeywordMatch[]
}
