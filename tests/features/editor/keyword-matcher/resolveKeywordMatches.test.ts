import { describe, expect, it } from 'vitest'
import type { KeywordHighlightRule } from '../../../../src/features/editor/extensions/KeywordHighlight'
import type { KeywordMatch } from '../../../../src/features/editor/keyword-matcher/KeywordMatcher'
import { resolveKeywordMatches } from '../../../../src/features/editor/keyword-matcher/resolveKeywordMatches'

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

describe('resolveKeywordMatches', () => {
  it('keeps longer matches when ranges overlap', () => {
    const matches: KeywordMatch[] = [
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
    ]

    expect(resolveKeywordMatches(matches)).toEqual([
      {
        from: 0,
        to: 4,
        rule: longDangerRule,
      },
    ])
  })

  it('keeps adjacent matches because they do not overlap', () => {
    const matches: KeywordMatch[] = [
      {
        from: 0,
        to: 2,
        rule: dangerRule,
      },
      {
        from: 2,
        to: 4,
        rule: warningRule,
      },
    ]

    expect(resolveKeywordMatches(matches)).toEqual(matches)
  })

  it('returns resolved matches in text order', () => {
    const matches: KeywordMatch[] = [
      {
        from: 5,
        to: 7,
        rule: warningRule,
      },
      {
        from: 0,
        to: 4,
        rule: longDangerRule,
      },
    ]

    expect(resolveKeywordMatches(matches)).toEqual([
      {
        from: 0,
        to: 4,
        rule: longDangerRule,
      },
      {
        from: 5,
        to: 7,
        rule: warningRule,
      },
    ])
  })
})
