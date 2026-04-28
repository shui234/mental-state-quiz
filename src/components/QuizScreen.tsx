'use client'

import { useState } from 'react'
import type { Question } from '@/types/quiz'
import ProgressBar from './ProgressBar'

interface QuizScreenProps {
  questions: Question[]
  answers: Record<number, string>
  onAnswer: (questionIndex: number, optionId: string, isLastQuestion: boolean) => void
  onPrev: () => void
  onFinish: () => void
}

export default function QuizScreen({
  questions,
  answers,
  onAnswer,
  onPrev,
  onFinish,
}: QuizScreenProps) {
  const [animating, setAnimating] = useState(false)
  const answeredIndices = Object.keys(answers).map(Number)
  const currentIndex = answeredIndices.length
  const current = questions[currentIndex]
  const total = questions.length
  const hasPrev = currentIndex > 0
  const isLastQuestion = currentIndex === total - 1

  const handleSelect = (optionId: string) => {
    if (animating || !current) return
    setAnimating(true)
    // Pass isLastQuestion so page.tsx can decide: compute result immediately or just save answer
    onAnswer(currentIndex, optionId, isLastQuestion)
    setTimeout(() => setAnimating(false), 300)
  }

  if (!current) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 py-8">
        <p className="text-gray-400 text-sm">题目加载中...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col px-4 py-6">
      {/* Header */}
      <div className="mb-5">
        <ProgressBar current={currentIndex + 1} total={total} />
      </div>

      {/* Question card */}
      <div className="flex-1 flex flex-col justify-center">
        <div className={`transition-all duration-300 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-5 mb-4">
            <div className="text-center mb-3">
              <span className="inline-block text-2xl mb-2">
                {currentIndex < 3 ? '📝' : currentIndex < 6 ? '🌙' : currentIndex < 9 ? '🍜' : '🤯'}
              </span>
              <h2 className="text-lg font-bold text-gray-800 leading-relaxed">
                {current.text}
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {current.options.map((option, idx) => (
              <button
                key={option.id}
                onClick={() => handleSelect(option.id)}
                className={`w-full py-3.5 px-4 rounded-2xl text-left font-medium text-sm transition-all duration-200 shadow-sm active:scale-[0.98] ${
                  answers[currentIndex] === option.id
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md'
                    : 'bg-white/90 hover:bg-white text-gray-700 hover:shadow-md'
                }`}
              >
                <span className={`inline-block w-7 h-7 rounded-full text-center leading-7 mr-2.5 text-xs font-bold ${
                  answers[currentIndex] === option.id
                    ? 'bg-white/20 text-white'
                    : 'bg-purple-100 text-purple-600'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-200/50">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${
            hasPrev
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:scale-95'
              : 'bg-gray-50 text-gray-300 cursor-not-allowed'
          }`}
        >
          ← 上一题
        </button>

        {isLastQuestion ? (
          <button
            onClick={onFinish}
            className="px-5 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-medium text-sm shadow-md hover:shadow-lg active:scale-95 transition-all"
          >
            查看结果 ✨
          </button>
        ) : (
          <div className="text-xs text-gray-400">
            选择后自动下一题
          </div>
        )}
      </div>
    </div>
  )
}