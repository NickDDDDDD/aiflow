import { describe, expect, it } from 'vitest'
import type { KeywordHighlightRule } from '../../../../src/features/editor/extensions/KeywordHighlight'
import { NaiveKeywordMatcher } from '../../../../src/features/editor/keyword-matcher/NaiveKeywordMatcher'

const dangerRule: KeywordHighlightRule = {
  text: '危险',
  level: 'danger',
}

const warningRule: KeywordHighlightRule = {
  text: '报警',
  level: 'warning',
}

describe('NaiveKeywordMatcher', () => {
  it('finds all configured keyword matches in text', () => {
    const matches = NaiveKeywordMatcher.findMatches('危险内容需要报警', [
      dangerRule,
      warningRule,
    ])

    expect(matches).toEqual([
      {
        from: 0,
        to: 2,
        rule: dangerRule,
      },
      {
        from: 6,
        to: 8,
        rule: warningRule,
      },
    ])
  })

  it('finds repeated keyword matches', () => {
    const matches = NaiveKeywordMatcher.findMatches('危险危险', [dangerRule])

    expect(matches).toEqual([
      {
        from: 0,
        to: 2,
        rule: dangerRule,
      },
      {
        from: 2,
        to: 4,
        rule: dangerRule,
      },
    ])
  })
})
