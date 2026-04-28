'use client'

import { useState } from 'react'
import type { Result } from '@/types/quiz'
import { useToast } from './Toast'

interface ResultScreenProps {
  result: Result
  intensity: number
  onRestart: () => void
}

export default function ResultScreen({ result, intensity, onRestart }: ResultScreenProps) {
  const [copied, setCopied] = useState(false)
  const { showToast, ToastComponent } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result?.shareText ?? '来测测你是哪种大学生精神状态！')
      setCopied(true)
      showToast('已复制，快去发给室友！')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('复制失败，长按选择复制')
    }
  }

  // Empty state guard
  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 animate-fade-in">
        <ToastComponent />
        <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center">
          <p className="text-4xl mb-4">🤔</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">出了点问题</h2>
          <p className="text-gray-500 text-sm mb-6">没找到你的精神状态人格</p>
          <button
            onClick={onRestart}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-2xl"
          >
            🔄 再测一次
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-6 animate-fade-in">
      <ToastComponent />

      {/* Result card - styled like a social share card */}
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden border border-gray-100">
        {/* Top gradient header */}
        <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 px-5 pt-7 pb-5 text-center">
          <p className="text-white/70 text-xs mb-1.5 tracking-widest uppercase">你的精神状态人格</p>
          <h2 className="text-2xl font-black text-white mb-2">
            {result.name}
          </h2>
          <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white/80 text-xs">精神状态浓度</span>
            <span className="text-white font-black text-xl">{intensity}%</span>
          </div>
        </div>

        {/* Keywords section */}
        <div className="px-5 pt-5 pb-4 bg-gradient-to-b from-gray-50 to-white">
          <div className="flex flex-wrap justify-center gap-1.5">
            {(result.keywords ?? []).map((kw: string) => (
              <span
                key={kw}
                className="px-3 py-1 bg-white border border-purple-200 text-purple-600 text-xs font-medium rounded-full shadow-sm"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="px-5 pb-4">
          <p className="text-gray-600 text-sm leading-relaxed text-center">
            {result.description}
          </p>
        </div>

        {/* Divider with label */}
        <div className="px-5 pb-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          <span className="text-xs text-purple-400 font-medium tracking-widest uppercase">室友锐评</span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
        </div>

        {/* Roommate comment */}
        <div className="px-5 pb-4">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl px-4 py-3">
            <p className="text-gray-600 text-sm italic leading-relaxed">
              {result.roommateComment}
            </p>
          </div>
        </div>

        {/* Survival tip */}
        <div className="px-5 pb-5">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl px-4 py-3">
            <p className="text-indigo-700 text-sm font-medium leading-relaxed">
              💡 {result.survivalTip}
            </p>
          </div>
        </div>

        {/* Share text box */}
        <div className="px-5 pb-4">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl px-4 py-3">
            <p className="text-gray-500 text-xs font-medium mb-1.5 uppercase tracking-wider">分享文案</p>
            <p className="text-gray-600 text-xs leading-relaxed whitespace-pre-line">{result.shareText}</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-5 pb-5 space-y-2.5">
          <button
            onClick={handleCopy}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 shadow-md active:scale-[0.98] flex items-center justify-center gap-2 ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white hover:shadow-lg'
            }`}
          >
            {copied ? (
              <>
                <span>✓</span>
                <span>已复制，快去发给室友！</span>
              </>
            ) : (
              <>
                <span>📋</span>
                <span>复制分享文案</span>
              </>
            )}
          </button>

          <button
            onClick={onRestart}
            className="w-full py-3 bg-gray-50 text-gray-500 font-medium text-sm rounded-2xl hover:bg-gray-100 active:scale-[0.98] transition-all duration-200 border border-gray-200"
          >
            🔄 再测一次
          </button>
        </div>

        {/* Screenshot hint */}
        <div className="px-5 pb-5 text-center">
          <p className="text-xs text-gray-400">
            长按上方卡片截图 · 分享到群聊 👋
          </p>
        </div>
      </div>
    </div>
  )
}