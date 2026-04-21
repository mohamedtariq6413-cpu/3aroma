import React, { useEffect, useState } from 'react'

const lines = [
  '> INITIALIZING 3AROMA OS v2.077...',
  '> CONNECTING TO NEO-CAIRO GRID...',
  '> VERIFYING NEURAL SIGNATURE...',
  '> LOADING MISSION DATABASE...',
  '> CALIBRATING COMBAT IMPLANTS...',
  '> SYSTEM READY.',
]

export default function LoadingScreen() {
  const [visibleLines, setVisibleLines] = useState([])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    lines.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
        setProgress(Math.round(((i + 1) / lines.length) * 100))
      }, i * 300)
    })
  }, [])

  return (
    <div className="fixed inset-0 bg-dark-900 cyber-grid flex flex-col items-center justify-center z-50">
      {/* Logo */}
      <div className="mb-10 text-center">
        <h1 className="font-cyber text-5xl font-black text-neon-cyan mb-2 animate-flicker">
          3AROMA
        </h1>
        <p className="text-xs tracking-widest text-gray-500 uppercase">Neo-Cairo Runner // 2077</p>
      </div>

      {/* Terminal */}
      <div className="w-full max-w-md bg-dark-800 border border-neon-cyan/20 rounded p-6 font-body text-sm">
        <div className="flex items-center gap-2 mb-4 border-b border-cyan-900/40 pb-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="ml-2 text-gray-500 text-xs">SYSTEM BOOT</span>
        </div>
        {visibleLines.map((line, i) => (
          <p key={i} className={`mb-1 ${i === visibleLines.length - 1 ? 'text-neon-cyan' : 'text-gray-400'}`}>
            {line}
          </p>
        ))}
        {visibleLines.length < lines.length && (
          <span className="text-neon-cyan animate-pulse">▋</span>
        )}
      </div>

      {/* Progress bar */}
      <div className="mt-6 w-full max-w-md">
        <div className="flex justify-between text-xs text-gray-500 mb-1 font-body">
          <span>LOADING</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 bg-dark-700 rounded overflow-hidden">
          <div
            className="h-full bg-neon-cyan transition-all duration-300"
            style={{ width: `${progress}%`, boxShadow: '0 0 10px #00f5ff' }}
          />
        </div>
      </div>
    </div>
  )
}
