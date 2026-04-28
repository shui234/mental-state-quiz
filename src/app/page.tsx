'use client'

import { useState, useCallback } from 'react'
import type { ResultType } from '@/types/quiz'
import { questions } from '@/data/questions'
import { results } from '@/data/results'
import { calculateScores, getResultType, calculateIntensity } from '@/lib/scoring'
import StartScreen from '@/components/StartScreen'
import QuizScreen from '@/components/QuizScreen'
import ResultScreen from '@/components/ResultScreen'

type Screen = 'start' | 'quiz' | 'result'

function computeResult(answers: Record<number, string>): { resultType: ResultType; intensity: number } {
  const scores = calculateScores(answers)
  const rawType = getResultType(scores)
  // Ensure result type exists, fallback to ddl_warrior
  const resultType: ResultType = results[rawType] ? rawType : 'ddl_warrior'
  const intensity = calculateIntensity(scores, resultType)
  return { resultType, intensity }
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('start')
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [resultType, setResultType] = useState<ResultType | null>(null)
  const [intensity, setIntensity] = useState(0)

  const handleStart = useCallback(() => {
    setScreen('quiz')
    setAnswers({})
    setResultType(null)
    setIntensity(0)
  }, [])

  const handleComplete = useCallback((finalAnswers: Record<number, string>) => {
    const { resultType, intensity: intens } = computeResult(finalAnswers)
    setAnswers(finalAnswers)
    setResultType(resultType)
    setIntensity(intens)
    setScreen('result')
  }, [])

  const handleAnswer = useCallback((questionIndex: number, optionId: string, isLastQuestion: boolean) => {
    if (isLastQuestion) {
      // Last question: compute result immediately with the new answer, no async dependency
      const nextAnswers = { ...answers, [questionIndex]: optionId }
      handleComplete(nextAnswers)
    } else {
      setAnswers((prev) => ({ ...prev, [questionIndex]: optionId }))
    }
  }, [answers, handleComplete])

  const handlePrev = useCallback(() => {
    setAnswers((prev) => {
      const keys = Object.keys(prev).map(Number).sort((a, b) => a - b)
      if (keys.length === 0) return prev
      const newAnswers = { ...prev }
      delete newAnswers[keys[keys.length - 1]]
      return newAnswers
    })
  }, [])

  const handleFinish = useCallback(() => {
    // "查看结果" button also uses the same computeResult path
    const { resultType, intensity: intens } = computeResult(answers)
    setResultType(resultType)
    setIntensity(intens)
    setScreen('result')
  }, [answers])

  const handleRestart = useCallback(() => {
    setScreen('start')
    setAnswers({})
    setResultType(null)
    setIntensity(0)
  }, [])

  return (
    <main className="min-h-screen">
      {screen === 'start' && <StartScreen onStart={handleStart} />}
      {screen === 'quiz' && (
        <QuizScreen
          questions={questions}
          answers={answers}
          onAnswer={handleAnswer}
          onPrev={handlePrev}
          onFinish={handleFinish}
        />
      )}
      {screen === 'result' && resultType && results[resultType] && (
        <ResultScreen
          result={results[resultType]!}
          intensity={intensity}
          onRestart={handleRestart}
        />
      )}
    </main>
  )
}