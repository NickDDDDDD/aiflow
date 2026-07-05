import { describe, expect, it } from 'vitest'
import type { KeywordHighlightRule } from '../../../../src/features/editor/extensions/KeywordHighlight'
import { AhoCorasickKeywordMatcher } from '../../../../src/features/editor/keyword-matcher/AhoCorasickKeywordMatcher'

const dangerRule: KeywordHighlightRule = {
  text: '危险',
  level: 'danger',
}

const longDangerRule: KeywordHighlightRule = {
  text: '危险信号',
  level: 'danger',
}

const warningRule: KeywordHighlightRule = {
  text: '报警',
  level: 'warning',
}

describe('AhoCorasickKeywordMatcher', () => {
  it('finds all configured keyword matches in text', () => {
    const matches = AhoCorasickKeywordMatcher.findMatches('危险内容需要报警', [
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

  it('returns overlapping short and long matches for the resolver to decide', () => {
    const matches = AhoCorasickKeywordMatcher.findMatches('危险信号', [
      dangerRule,
      longDangerRule,
    ])

    expect(matches).toEqual([
      {
        from: 0,
        to: 2,
        rule: dangerRule,
      },
      {
        from: 0,
        to: 4,
        rule: longDangerRule,
      },
    ])
  })
})
