import type { KeywordHighlightRule } from '../extensions/KeywordHighlight'
import type { KeywordMatch, KeywordMatcher } from './KeywordMatcher'

export const NaiveKeywordMatcher: KeywordMatcher = {
  findMatches(text: string, rules: KeywordHighlightRule[]) {
    const matches: KeywordMatch[] = []

    rules.forEach((rule) => {
      let matchIndex = text.indexOf(rule.text)

      while (matchIndex !== -1) {
        matches.push({
          from: matchIndex,
          to: matchIndex + rule.text.length,
          rule,
        })

        matchIndex = text.indexOf(rule.text, matchIndex + rule.text.length)
      }
    })

    return matches
  },
}
