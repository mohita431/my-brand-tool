import type { Archetype } from './archetypes'
import { QUESTIONS } from './questions'

const ALL_ARCHETYPES: Archetype[] = [
  'Hero', 'Sage', 'Outlaw', 'Magician', 'Ruler',
  'Creator', 'Caregiver', 'Explorer', 'Innocent', 'Everyman', 'Jester', 'Lover',
]

export type ScoreResult = {
  primary: Archetype
  secondary: Archetype | null
  scores: Record<Archetype, number>
}

// answers is an array of option IDs (e.g. ['1a', '2c', '3b', ...])
export function scoreAnswers(answers: string[]): ScoreResult {
  const scores: Record<Archetype, number> = Object.fromEntries(
    ALL_ARCHETYPES.map((a) => [a, 0])
  ) as Record<Archetype, number>

  answers.forEach((answerId, questionIndex) => {
    const question = QUESTIONS[questionIndex]
    if (!question) return
    const option = question.options.find((o) => o.id === answerId)
    if (!option) return
    for (const [archetype, weight] of Object.entries(option.weights)) {
      scores[archetype as Archetype] += weight ?? 0
    }
  })

  const sorted = ALL_ARCHETYPES.slice().sort((a, b) => scores[b] - scores[a])
  const primary = sorted[0]
  const secondScore = scores[sorted[1]]
  const primaryScore = scores[primary]
  const secondary = primaryScore - secondScore <= 2 ? sorted[1] : null

  return { primary, secondary, scores }
}
