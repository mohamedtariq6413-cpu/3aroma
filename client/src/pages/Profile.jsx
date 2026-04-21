import React, { useState } from 'react'
import Navbar from '../components/Layout/Navbar'
import XPBar from '../components/Game/XPBar'
import { ToastContainer, useToast } from '../components/UI/Toast'
import { useAuth } from '../context/AuthContext'
import { CHARACTERS, RARITY_COLORS } from '../utils/constants'
import api from '../services/api'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const { toasts, addToast, removeToast } = useToast()
  const [bio, setBio] = useState(user?.bio || '')
  const [editingBio, setEditingBio] = useState(false)
  const [saving, setSaving] = useState(false)
  const char = CHARACTERS[user?.character] || CHARACTERS.phantom

  const saveBio = async () => {
    setSaving(true)
    try {
      await api.put('/users/bio', { bio })
      updateUser({ bio })
      setEditingBio(false)
      addToast('Bio updated', 'success')
    } catch {
      addToast('Failed to update bio', 'error')
    } finally {
      setSaving(false)
    }
  }

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'Unknown'

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid pt-14">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* Header card */}
        <div className="cyber-card rounded-xl p-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ background: `radial-gradient(circle at 20% 50%, ${char.color}, transparent 60%)` }} />
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-2 flex items-center justify-center text-5xl"
                style={{ borderColor: char.color, boxShadow: `0 0 20px ${char.color}44`, background: `${char.color}11` }}>
                {char.emoji}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-neon-green border-2 border-dark-900"
                style={{ boxShadow: '0 0 6px #39ff14' }} />
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="font-cyber font-black text-2xl text-white">{user?.username}</h1>
              <p className="font-cyber text-sm mb-1" style={{ color: char.color }}>{char.name} — {char.title}</p>
              <p className="text-xs text-gray-500 mb-3">Joined {joinDate}</p>

              {/* Bio */}
              {editingBio ? (
                <div className="flex gap-2">
                  <input
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    maxLength={200}
                    placeholder="Write something about yourself..."
                    className="flex-1 bg-dark-800 border border-gray-700 rounded px-3 py-1.5 text-xs text-white font-body
                      focus:outline-none focus:border-neon-cyan transition-all"
                  />
                  <button onClick={saveBio} disabled={saving}
                    className="px-3 py-1.5 text-xs font-cyber bg-neon-cyan text-dark-900 rounded hover:opacity-90">
                    {saving ? '...' : 'SAVE'}
                  </button>
                  <button onClick={() => setEditingBio(false)}
                    className="px-3 py-1.5 text-xs font-cyber border border-gray-700 text-gray-400 rounded hover:border-gray-500">
                    ✕
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <p className="text-xs text-gray-400 italic">
                    {user?.bio || 'No bio set. Click edit to add one.'}
                  </p>
                  <button onClick={() => setEditingBio(true)}
                    className="text-xs text-gray-600 hover:text-neon-cyan transition-colors font-cyber">
                    EDIT
                  </button>
                </div>
              )}
            </div>

            {/* Rank badge */}
            <div className="text-center">
              <div className="px-4 py-2 rounded border font-cyber text-sm"
                style={{ borderColor: char.color, color: char.color, background: `${char.color}11` }}>
                {user?.rank}
              </div>
            </div>
          </div>

          {/* XP bar */}
          <div className="mt-6 relative z-10">
            <XPBar
              xp={user?.xp || 0}
              xpToNextLevel={user?.xpToNextLevel || 100}
              level={user?.level || 1}
              rank={user?.rank || 'Rookie'}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Stats */}
          <div className="cyber-card rounded-xl p-6">
            <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-4">Combat Stats</h3>
            <div className="space-y-3">
              {user?.stats && Object.entries(user.stats).map(([stat, val]) => (
                <div key={stat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-300 capitalize font-cyber">{stat}</span>
                    <span className="font-cyber" style={{ color: char.color }}>{val} / 20</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded overflow-hidden">
                    <div
                      className="h-full rounded transition-all duration-700"
                      style={{
                        width: `${(val / 20) * 100}%`,
                        background: `linear-gradient(90deg, ${char.color}, ${char.color}88)`,
                        boxShadow: `0 0 6px ${char.color}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Game stats */}
          <div className="cyber-card rounded-xl p-6">
            <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-4">Runner Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'Level', value: user?.level, icon: '⚡' },
                { label: 'Credits', value: `₡${(user?.credits || 0).toLocaleString()}`, icon: '💰' },
                { label: 'Missions Completed', value: user?.totalMissionsCompleted || 0, icon: '🎯' },
                { label: 'Total Kills', value: user?.totalKills || 0, icon: '💀' },
                { label: 'Inventory Items', value: user?.inventory?.length || 0, icon: '🎒' },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-gray-800/50">
                  <div className="flex items-center gap-2">
                    <span>{s.icon}</span>
                    <span className="text-xs text-gray-400">{s.label}</span>
                  </div>
                  <span className="font-cyber text-sm text-neon-cyan">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Character info */}
        <div className="cyber-card rounded-xl p-6">
          <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-4">Runner Class</h3>
          <div className="flex items-start gap-5">
            <div className="text-5xl">{char.emoji}</div>
            <div className="flex-1">
              <h4 className="font-cyber font-bold text-lg mb-0.5" style={{ color: char.color }}>{char.name}</h4>
              <p className="text-xs text-gray-500 mb-2">{char.title}</p>
              <p className="text-sm text-gray-300 mb-3">{char.description}</p>
              <div className="p-3 rounded bg-dark-800 border border-gray-800">
                <p className="text-xs text-gray-500 mb-1 font-cyber">SPECIAL ABILITY</p>
                <p className="text-xs text-neon-yellow">⚡ {char.special}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inventory */}
        <div className="cyber-card rounded-xl p-6">
          <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-4">
            Inventory ({user?.inventory?.length || 0} items)
          </h3>
          {user?.inventory?.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {user.inventory.map((item, i) => (
                <div key={i} className="bg-dark-800 border border-gray-800 rounded-lg p-3 hover:border-gray-600 transition-colors">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-xs font-cyber text-white">{item.name}</p>
                    <span
                      className="text-xs capitalize font-cyber"
                      style={{ color: RARITY_COLORS[item.rarity] || '#9ca3af' }}
                    >
                      {item.rarity}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 capitalize">{item.type}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 text-xs font-cyber">INVENTORY EMPTY</p>
              <p className="text-gray-700 text-xs mt-1">Complete missions to earn gear and implants</p>
            </div>
          )}
        </div>
      </div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
