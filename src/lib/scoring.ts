import type { ResultType } from '@/types/quiz'
import { questions } from '@/data/questions'

export function calculateScores(answers: Record<number, string>): Partial<Record<ResultType, number>> {
  const scores: Partial<Record<ResultType, number>> = {}

  for (const [questionIndexStr, optionId] of Object.entries(answers)) {
    const questionIndex = parseInt(questionIndexStr)
    const question = questions[questionIndex]
    const option = question.options.find((o) => o.id === optionId)

    if (option && option.scores) {
      for (const [type, points] of Object.entries(option.scores)) {
        if (points) {
          scores[type as ResultType] = (scores[type as ResultType] || 0) + points
        }
      }
    }
  }

  return scores
}

export function getResultType(scores: Partial<Record<ResultType, number>>): ResultType {
  let maxScore = 0
  let topType: ResultType = 'ddl_warrior'
  const ties: ResultType[] = []

  for (const [type, score] of Object.entries(scores)) {
    if (score !== undefined && score > maxScore) {
      maxScore = score
      topType = type as ResultType
      ties.length = 0
      ties.push(topType)
    } else if (score !== undefined && score === maxScore) {
      ties.push(type as ResultType)
    }
  }

  if (ties.length > 1) {
    return ties[Math.floor(Math.random() * ties.length)]
  }

  return topType
}

export function calculateIntensity(scores: Partial<Record<ResultType, number>>, resultType: ResultType): number {
  const score = scores[resultType] || 0
  const maxPossible = 24
  const intensity = Math.min(95, Math.round((score / maxPossible) * 100 + 30))
  return intensity
}
