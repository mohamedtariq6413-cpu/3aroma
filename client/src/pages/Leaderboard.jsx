import React, { useEffect, useState } from 'react'
import Navbar from '../components/Layout/Navbar'
import { useAuth } from '../context/AuthContext'
import { CHARACTERS } from '../utils/constants'
import api from '../services/api'

export default function Leaderboard() {
  const { user } = useAuth()
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/users/leaderboard')
      .then(({ data }) => setPlayers(data.users))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const rankMedal = (i) => {
    if (i === 0) return { icon: '🥇', color: '#f5d020' }
    if (i === 1) return { icon: '🥈', color: '#9ca3af' }
    if (i === 2) return { icon: '🥉', color: '#cd7c3a' }
    return { icon: `#${i + 1}`, color: '#4b5563' }
  }

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid pt-14">
      <Navbar />

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="font-cyber font-black text-2xl text-neon-yellow mb-1">RUNNER RANKINGS</h1>
          <p className="text-xs text-gray-500">Top {players.length} runners in Neo-Cairo</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-neon-yellow font-cyber animate-pulse">LOADING RANKINGS...</p>
          </div>
        ) : (
          <div className="space-y-2">
            {players.map((p, i) => {
              const medal = rankMedal(i)
              const char = CHARACTERS[p.character] || CHARACTERS.phantom
              const isMe = p._id === user?.id || p.username === user?.username

              return (
                <div
                  key={p._id}
                  className={`cyber-card rounded-lg px-5 py-4 flex items-center gap-4 transition-all
                    ${isMe ? 'border-neon-cyan/50' : ''}
                    ${i < 3 ? 'scale-[1.01]' : ''}`}
                  style={isMe ? { borderColor: '#00f5ff44', background: 'rgba(0,245,255,0.04)' } : {}}
                >
                  {/* Rank */}
                  <div className="w-10 text-center">
                    <span
                      className="font-cyber font-black text-sm"
                      style={{ color: medal.color, textShadow: i < 3 ? `0 0 8px ${medal.color}` : 'none' }}
                    >
                      {medal.icon}
                    </span>
                  </div>

                  {/* Character emoji */}
                  <div className="text-2xl">{char.emoji}</div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-cyber text-sm text-white truncate">{p.username}</p>
                      {isMe && (
                        <span className="text-xs font-cyber text-neon-cyan px-1.5 py-0.5 border border-neon-cyan/40 rounded">YOU</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-xs text-gray-500">{char.name}</span>
                      <span className="text-xs font-cyber" style={{ color: char.color }}>{p.rank}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="hidden sm:flex items-center gap-6 text-right">
                    <div>
                      <p className="text-xs text-gray-600">Missions</p>
                      <p className="font-cyber text-sm text-neon-green">{p.totalMissionsCompleted}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Credits</p>
                      <p className="font-cyber text-sm text-neon-yellow">₡{(p.credits || 0).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Level</p>
                      <p className="font-cyber text-sm text-neon-cyan">{p.level}</p>
                    </div>
                  </div>
                </div>
              )
            })}

            {players.length === 0 && (
              <div className="text-center py-20">
                <p className="font-cyber text-gray-600">NO RUNNERS REGISTERED YET</p>
                <p className="text-xs text-gray-700 mt-2">Be the first to claim the top spot</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
