import type { KeywordMatch } from './KeywordMatcher'

function getMatchLength(match: KeywordMatch) {
  return match.to - match.from
}

function isOverlappingMatch(a: KeywordMatch, b: KeywordMatch) {
  return a.from < b.to && b.from < a.to
}

export function resolveKeywordMatches(matches: KeywordMatch[]) {
  const sortedMatches = [...matches].sort((a, b) => {
    const lengthDifference = getMatchLength(b) - getMatchLength(a)

    if (lengthDifference !== 0) {
      return lengthDifference
    }

    return a.from - b.from
  })

  const resolvedMatches: KeywordMatch[] = []

  sortedMatches.forEach((match) => {
    const hasOverlap = resolvedMatches.some((resolvedMatch) =>
      isOverlappingMatch(match, resolvedMatch),
    )

    if (!hasOverlap) {
      resolvedMatches.push(match)
    }
  })

  return resolvedMatches.sort((a, b) => a.from - b.from)
}
