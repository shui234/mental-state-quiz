'use client'

import { useState } from 'react'

interface ToastProps {
  message: string
  visible: boolean
}

export default function Toast({ message, visible }: ToastProps) {
  return (
    <div
      className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-800 text-white text-sm font-medium rounded-full shadow-lg transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      {message}
    </div>
  )
}

export function useToast() {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')

  const showToast = (msg: string) => {
    setMessage(msg)
    setVisible(true)
    setTimeout(() => setVisible(false), 2000)
  }

  return { showToast, ToastComponent: () => <Toast message={message} visible={visible} /> }
}
