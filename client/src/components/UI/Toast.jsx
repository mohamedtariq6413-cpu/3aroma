import React, { useEffect } from 'react'

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000)
    return () => clearTimeout(t)
  }, [onClose])

  const colors = {
    success: { border: '#39ff14', text: '#39ff14', bg: 'rgba(57,255,20,0.08)' },
    error:   { border: '#ff2d78', text: '#ff2d78', bg: 'rgba(255,45,120,0.08)' },
    info:    { border: '#00f5ff', text: '#00f5ff', bg: 'rgba(0,245,255,0.08)' },
    warning: { border: '#f5d020', text: '#f5d020', bg: 'rgba(245,208,32,0.08)' },
    levelup: { border: '#bf00ff', text: '#bf00ff', bg: 'rgba(191,0,255,0.08)' },
  }

  const c = colors[type] || colors.info

  return (
    <div
      className="flex items-start gap-3 px-4 py-3 rounded-lg border font-body text-sm max-w-sm pointer-events-auto"
      style={{ borderColor: c.border, color: c.text, background: c.bg, boxShadow: `0 0 12px ${c.border}44` }}
    >
      <span className="flex-1">{message}</span>
      <button onClick={onClose} className="text-gray-600 hover:text-white ml-2 text-xs mt-0.5">✕</button>
    </div>
  )
}

// Toast container
export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  )
}

// Hook for toasts
import { useState, useCallback } from 'react'

export function useToast() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return { toasts, addToast, removeToast }
}
