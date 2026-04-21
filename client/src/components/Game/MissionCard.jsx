import React from 'react'
import { DIFFICULTY_COLORS, MISSION_TYPE_ICONS } from '../../utils/constants'

export default function MissionCard({ mission, onStart, onComplete, onAbandon, isUserActiveMission }) {
  const diffColor = DIFFICULTY_COLORS[mission.difficulty] || '#fff'
  const icon = MISSION_TYPE_ICONS[mission.type] || '📋'
  const isActive = isUserActiveMission

  return (
    <div
      className={`cyber-card rounded-lg p-5 relative overflow-hidden transition-all duration-300
        ${isActive ? 'border-neon-pink shadow-neon-pink' : ''}
        ${mission.isCompleted ? 'opacity-60' : ''}`}
      style={isActive ? { borderColor: '#ff2d78', boxShadow: '0 0 15px rgba(255,45,120,0.2)' } : {}}
    >
      {/* Difficulty stripe */}
      <div
        className="absolute top-0 left-0 h-full w-1 rounded-l-lg"
        style={{ background: diffColor, boxShadow: `0 0 8px ${diffColor}` }}
      />

      {/* Active badge */}
      {isActive && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-pink-950/50 border border-neon-pink/50 rounded text-xs font-cyber text-neon-pink animate-pulse">
          ACTIVE
        </div>
      )}

      {/* Completed badge */}
      {mission.isCompleted && !isActive && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-green-950/50 border border-neon-green/50 rounded text-xs font-cyber text-neon-green">
          ✓ DONE
        </div>
      )}

      <div className="pl-3">
        {/* Header */}
        <div className="flex items-start gap-3 mb-2">
          <span className="text-2xl">{icon}</span>
          <div className="flex-1">
            <h3 className="font-cyber font-bold text-sm text-white tracking-wide">{mission.title}</h3>
            <div className="flex items-center gap-3 mt-0.5">
              <span className="text-xs uppercase tracking-widest" style={{ color: diffColor }}>
                {mission.difficulty}
              </span>
              <span className="text-xs text-gray-500 capitalize">{mission.type}</span>
              <span className="text-xs text-gray-500">📍 {mission.location}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">{mission.description}</p>

        {/* Lore */}
        {mission.lore && (
          <p className="text-xs text-gray-600 italic mb-3 border-l-2 border-cyan-900/50 pl-2">"{mission.lore}"</p>
        )}

        {/* Rewards */}
        <div className="flex items-center gap-4 mb-4 text-xs">
          <div className="flex items-center gap-1">
            <span className="text-neon-yellow">⚡</span>
            <span className="text-neon-yellow font-cyber">+{mission.xpReward} XP</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-neon-cyan">₡</span>
            <span className="text-neon-cyan font-cyber">{mission.creditsReward}</span>
          </div>
          {mission.itemRewards?.length > 0 && (
            <div className="flex items-center gap-1 text-gray-500">
              <span>🎁</span>
              <span>{mission.itemRewards[0].chance}% drop</span>
            </div>
          )}
        </div>

        {/* Min level */}
        {mission.minLevel > 1 && (
          <p className="text-xs text-gray-600 mb-3">Requires Lv.{mission.minLevel}</p>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {isActive ? (
            <>
              <button
                onClick={() => onComplete(mission._id)}
                className="btn-cyber flex-1 py-2 text-xs bg-neon-pink/10 border border-neon-pink/50 text-neon-pink rounded hover:bg-neon-pink/20 transition-all"
              >
                ✓ COMPLETE MISSION
              </button>
              <button
                onClick={() => onAbandon()}
                className="py-2 px-3 text-xs border border-gray-700 text-gray-500 rounded hover:border-red-700 hover:text-red-500 transition-all"
              >
                ABANDON
              </button>
            </>
          ) : (
            <button
              onClick={() => onStart(mission._id)}
              disabled={mission.isCompleted}
              className="btn-cyber flex-1 py-2 text-xs bg-cyan-950/30 border border-neon-cyan/40 text-neon-cyan rounded hover:bg-cyan-950/60 hover:border-neon-cyan transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {mission.isCompleted ? 'COMPLETED' : '▶ START MISSION'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
