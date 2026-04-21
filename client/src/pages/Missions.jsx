import React, { useEffect, useState } from 'react'
import Navbar from '../components/Layout/Navbar'
import MissionCard from '../components/Game/MissionCard'
import { ToastContainer, useToast } from '../components/UI/Toast'
import { useAuth } from '../context/AuthContext'
import { getSocket } from '../services/socket'
import api from '../services/api'
import { DIFFICULTY_COLORS } from '../utils/constants'

const FILTERS = ['all', 'hack', 'stealth', 'combat', 'recon', 'heist']
const DIFF_FILTERS = ['all', 'easy', 'medium', 'hard', 'legendary']

export default function Missions() {
  const { user, updateUser } = useAuth()
  const { toasts, addToast, removeToast } = useToast()
  const [missions, setMissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [diffFilter, setDiffFilter] = useState('all')
  const [completing, setCompleting] = useState(false)
  const [showRewardModal, setShowRewardModal] = useState(null)

  useEffect(() => {
    fetchMissions()
  }, [])

  const fetchMissions = async () => {
    try {
      const { data } = await api.get('/missions')
      setMissions(data.missions)
    } catch {
      addToast('Failed to load missions', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleStart = async (missionId) => {
    try {
      await api.post(`/missions/${missionId}/start`)
      const mission = missions.find(m => m._id === missionId)
      updateUser({ activeMission: missionId })
      setMissions(prev => prev.map(m => ({ ...m, isActive: m._id === missionId })))
      addToast(`Mission "${mission.title}" started!`, 'info')
      getSocket()?.emit('mission_started', { missionTitle: mission.title })
    } catch (err) {
      addToast(err.response?.data?.message || 'Cannot start mission', 'error')
    }
  }

  const handleComplete = async (missionId) => {
    setCompleting(true)
    try {
      const { data } = await api.post(`/missions/${missionId}/complete`)
      const { rewards, user: updatedUser } = data
      updateUser(updatedUser)
      setMissions(prev => prev.map(m =>
        m._id === missionId ? { ...m, isActive: false, isCompleted: true } : { ...m, isActive: false }
      ))
      setShowRewardModal(rewards)

      getSocket()?.emit('mission_completed', {
        missionTitle: missions.find(m => m._id === missionId)?.title,
        xpGained: rewards.xp,
      })
      if (rewards.levelUps?.length) {
        rewards.levelUps.forEach(lvl => {
          getSocket()?.emit('level_up', { newLevel: lvl })
          addToast(`🎉 LEVEL UP! You are now Level ${lvl}!`, 'levelup')
        })
      }
    } catch (err) {
      addToast(err.response?.data?.message || 'Mission failed', 'error')
    } finally {
      setCompleting(false)
    }
  }

  const handleAbandon = async () => {
    try {
      await api.post('/missions/abandon')
      updateUser({ activeMission: null })
      setMissions(prev => prev.map(m => ({ ...m, isActive: false })))
      addToast('Mission abandoned', 'warning')
    } catch {
      addToast('Failed to abandon mission', 'error')
    }
  }

  const filtered = missions.filter(m => {
    if (filter !== 'all' && m.type !== filter) return false
    if (diffFilter !== 'all' && m.difficulty !== diffFilter) return false
    return true
  })

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid pt-14">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-cyber font-black text-2xl text-neon-cyan mb-1">MISSION DATABASE</h1>
          <p className="text-xs text-gray-500">
            {missions.length} ops available · {missions.filter(m => m.isCompleted).length} completed
          </p>
        </div>

        {/* Active mission banner */}
        {user?.activeMission && (
          <div className="mb-5 p-4 rounded-lg border border-neon-pink/40 bg-pink-950/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-neon-pink animate-pulse text-sm">●</span>
              <p className="text-sm font-cyber text-neon-pink">ACTIVE MISSION IN PROGRESS</p>
            </div>
            <button onClick={handleAbandon} className="text-xs text-gray-500 hover:text-red-400 transition-colors font-cyber">
              ABANDON
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs font-cyber uppercase rounded border transition-all
                ${filter === f ? 'border-neon-cyan text-neon-cyan bg-cyan-950/30' : 'border-gray-700 text-gray-500 hover:border-gray-500'}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {DIFF_FILTERS.map(f => (
            <button key={f} onClick={() => setDiffFilter(f)}
              className={`px-3 py-1 text-xs font-cyber uppercase rounded border transition-all
                ${diffFilter === f
                  ? `border-current text-current`
                  : 'border-gray-800 text-gray-600 hover:border-gray-600'}`}
              style={diffFilter === f && f !== 'all' ? { color: DIFFICULTY_COLORS[f], borderColor: DIFFICULTY_COLORS[f] } : {}}>
              {f}
            </button>
          ))}
        </div>

        {/* Missions grid */}
        {loading ? (
          <div className="text-center py-20">
            <p className="text-neon-cyan font-cyber animate-pulse">LOADING MISSION DATA...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 font-cyber">NO MISSIONS MATCH CURRENT FILTERS</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(mission => (
              <MissionCard
                key={mission._id}
                mission={mission}
                onStart={handleStart}
                onComplete={completing ? () => {} : handleComplete}
                onAbandon={handleAbandon}
                isUserActiveMission={user?.activeMission === mission._id || mission.isActive}
              />
            ))}
          </div>
        )}
      </div>

      {/* Reward Modal */}
      {showRewardModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
          onClick={() => setShowRewardModal(null)}>
          <div className="cyber-card rounded-xl p-8 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="font-cyber font-black text-xl text-neon-cyan mb-2">MISSION COMPLETE</h2>
            <p className="text-gray-400 text-sm mb-6">Objective achieved. Rewards deposited.</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-dark-800 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1 font-cyber">XP GAINED</p>
                <p className="font-cyber font-black text-2xl text-neon-yellow">+{showRewardModal.xp}</p>
              </div>
              <div className="bg-dark-800 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1 font-cyber">CREDITS</p>
                <p className="font-cyber font-black text-2xl text-neon-cyan">+{showRewardModal.credits}</p>
              </div>
            </div>
            {showRewardModal.itemDropped && (
              <div className="mb-4 p-3 bg-dark-800 rounded-lg border border-purple-700/40">
                <p className="text-xs text-gray-500 mb-1">ITEM DROP</p>
                <p className={`font-cyber text-sm rarity-${showRewardModal.itemDropped.rarity}`}>
                  🎁 {showRewardModal.itemDropped.name}
                </p>
              </div>
            )}
            {showRewardModal.levelUps?.length > 0 && (
              <div className="mb-4 p-3 bg-purple-950/30 rounded-lg border border-neon-purple/40">
                <p className="font-cyber text-neon-purple">🎉 LEVEL UP! → Level {showRewardModal.levelUps[showRewardModal.levelUps.length - 1]}</p>
              </div>
            )}
            <button onClick={() => setShowRewardModal(null)}
              className="btn-cyber w-full py-3 font-black text-sm bg-neon-cyan text-dark-900 rounded hover:opacity-90 transition-all">
              CONTINUE
            </button>
          </div>
        </div>
      )}

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
