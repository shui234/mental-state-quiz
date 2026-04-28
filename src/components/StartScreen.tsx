'use client'

export default function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 animate-fade-in">
      {/* Decorative elements - hidden on small screens to prevent overflow */}
      <div className="hidden sm:block absolute top-12 left-4 sm:left-8 text-3xl sm:text-4xl opacity-50 sm:opacity-60 animate-pulse">
        🌀
      </div>
      <div className="hidden sm:block absolute top-20 right-4 sm:right-8 text-2xl sm:text-3xl opacity-40 sm:opacity-50">
        💭
      </div>
      <div className="hidden sm:block absolute bottom-32 left-4 sm:left-10 text-2xl sm:text-3xl opacity-40 sm:opacity-50">
        📚
      </div>
      <div className="hidden sm:block absolute bottom-24 right-4 sm:right-6 text-3xl sm:text-4xl opacity-50 sm:opacity-60">
        🎓
      </div>

      {/* Main card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 max-w-sm w-full text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500" />
        
        <div className="mb-6">
          <span className="inline-block text-5xl mb-4">🧠</span>
          <h1 className="text-2xl font-bold text-gray-800 mb-2 leading-tight">
            大学生精神状态人格测试
          </h1>
          <p className="text-purple-600 font-medium text-lg mb-2">
            测测你是哪种校园精神物种
          </p>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 mb-6 text-sm text-gray-600 leading-relaxed">
          <p>不是严肃测评，只是看看你的大学生活到底被什么东西驱动。</p>
        </div>

        <div className="space-y-3 text-xs text-gray-400 mb-6">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            <span>12道趣味题目</span>
            <span className="w-2 h-2 bg-purple-400 rounded-full ml-3" />
            <span>30秒完成</span>
            <span className="w-2 h-2 bg-pink-400 rounded-full ml-3" />
            <span>8种人格</span>
          </div>
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 px-8 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          开始测试 🎯
        </button>

        <p className="mt-4 text-xs text-gray-400">
          ⚠️ 仅供娱乐，请勿当真
        </p>
      </div>
    </div>
  )
}
