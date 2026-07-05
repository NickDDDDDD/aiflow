import AhoCorasick from 'modern-ahocorasick'
import type { KeywordHighlightRule } from '../extensions/KeywordHighlight'
import type { KeywordMatch, KeywordMatcher } from './KeywordMatcher'

export const AhoCorasickKeywordMatcher: KeywordMatcher = {
  findMatches(text: string, rules: KeywordHighlightRule[]) {
    if (rules.length === 0) {
      return []
    }

    const ruleByText = new Map(rules.map((rule) => [rule.text, rule]))
    const matcher = new AhoCorasick(rules.map((rule) => rule.text))
    const results = matcher.search(text)
    const matches: KeywordMatch[] = []

    results.forEach(([endIndex, matchedKeywords]) => {
      matchedKeywords.forEach((matchedKeyword) => {
        const rule = ruleByText.get(matchedKeyword)

        if (!rule) {
          return
        }

        matches.push({
          from: endIndex - matchedKeyword.length + 1,
          to: endIndex + 1,
          rule,
        })
      })
    })

    return matches
  },
}
