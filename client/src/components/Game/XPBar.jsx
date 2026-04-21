import React from 'react'

export default function XPBar({ xp, xpToNextLevel, level, rank }) {
  const percent = Math.min(100, Math.round((xp / xpToNextLevel) * 100))

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2">
          <span className="font-cyber text-xs text-neon-cyan">LV.{level}</span>
          <span className="text-xs text-gray-500 uppercase tracking-widest">{rank}</span>
        </div>
        <span className="text-xs text-gray-400 font-body">
          {xp.toLocaleString()} / {xpToNextLevel.toLocaleString()} XP
        </span>
      </div>
      <div className="relative h-2 bg-dark-700 rounded-full overflow-hidden">
        {/* Animated fill */}
        <div
          className="h-full rounded-full transition-all duration-1000 xp-bar-fill"
          style={{
            width: `${percent}%`,
            background: 'linear-gradient(90deg, #00f5ff, #bf00ff)',
            boxShadow: '0 0 8px #00f5ff',
          }}
        />
        {/* Shimmer */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
            animation: 'shimmer 2s infinite',
          }}
        />
      </div>
      <div className="flex justify-end mt-0.5">
        <span className="text-xs text-gray-600">{percent}%</span>
      </div>
    </div>
  )
}
