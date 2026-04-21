import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Layout/Navbar'
import XPBar from '../components/Game/XPBar'
import { ToastContainer, useToast } from '../components/UI/Toast'
import { useAuth } from '../context/AuthContext'
import { connectSocket, disconnectSocket } from '../services/socket'
import { CHARACTERS } from '../utils/constants'

export default function Dashboard() {
  const { user, token } = useAuth()
  const { toasts, addToast, removeToast } = useToast()
  const [onlineCount, setOnlineCount] = useState(0)
  const [chatMessages, setChatMessages] = useState([])
  const [chatInput, setChatInput] = useState('')
  const [activity, setActivity] = useState([])
  const chatEndRef = useRef(null)
  const socketRef = useRef(null)
  const char = CHARACTERS[user?.character] || CHARACTERS.phantom

  useEffect(() => {
    const socket = connectSocket(token)
    socketRef.current = socket

    socket.on('online_count', count => setOnlineCount(count))

    socket.on('chat_message', msg => {
      setChatMessages(prev => [...prev.slice(-99), msg])
    })

    socket.on('player_activity', evt => {
      let text = ''
      if (evt.type === 'mission_completed') text = `${evt.username} completed "${evt.missionTitle}" (+${evt.xpGained} XP)`
      if (evt.type === 'level_up') text = `🎉 ${evt.username} reached Level ${evt.newLevel}!`
      if (evt.type === 'mission_started') text = `${evt.username} started "${evt.missionTitle}"`
      if (text) setActivity(prev => [{ id: Date.now(), text }, ...prev.slice(0, 14)])
    })

    return () => disconnectSocket()
  }, [token])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const sendChat = e => {
    e.preventDefault()
    if (!chatInput.trim()) return
    socketRef.current?.emit('chat_message', { text: chatInput })
    setChatInput('')
  }

  const statItems = [
    { label: 'Level', value: user?.level, color: '#00f5ff' },
    { label: 'Credits', value: `₡${(user?.credits || 0).toLocaleString()}`, color: '#f5d020' },
    { label: 'Missions', value: user?.totalMissionsCompleted, color: '#39ff14' },
    { label: 'Rank', value: user?.rank, color: '#bf00ff' },
  ]

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid pt-14">
      <Navbar onlineCount={onlineCount} />

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* === LEFT COLUMN === */}
        <div className="lg:col-span-2 space-y-5">

          {/* Welcome banner */}
          <div className="cyber-card rounded-xl p-6 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5"
              style={{ background: `radial-gradient(circle at 70% 50%, ${char.color}, transparent 70%)` }} />
            <div className="relative z-10 flex items-center gap-5">
              <div className="text-6xl animate-float">{char.emoji}</div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-cyber tracking-widest uppercase mb-1">
                  Welcome back, Runner
                </p>
                <h2 className="font-cyber font-black text-2xl" style={{ color: char.color }}>
                  {user?.username}
                </h2>
                <p className="text-sm text-gray-400">{char.name} — {char.title}</p>
              </div>
              <div className="hidden md:block text-right">
                <p className="text-xs text-gray-600">Active Mission</p>
                <p className={`text-sm font-cyber ${user?.activeMission ? 'text-neon-pink' : 'text-gray-600'}`}>
                  {user?.activeMission ? '● ACTIVE' : '○ NONE'}
                </p>
              </div>
            </div>
            <div className="mt-5 relative z-10">
              <XPBar xp={user?.xp || 0} xpToNextLevel={user?.xpToNextLevel || 100} level={user?.level || 1} rank={user?.rank || 'Rookie'} />
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {statItems.map(s => (
              <div key={s.label} className="cyber-card rounded-lg p-4 text-center">
                <p className="text-xs text-gray-600 font-cyber uppercase tracking-widest mb-1">{s.label}</p>
                <p className="font-cyber font-black text-lg" style={{ color: s.color, textShadow: `0 0 8px ${s.color}` }}>
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          {/* Stats bars */}
          <div className="cyber-card rounded-xl p-6">
            <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-4">Combat Stats</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {user?.stats && Object.entries(user.stats).map(([stat, val]) => (
                <div key={stat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400 capitalize font-cyber">{stat}</span>
                    <span className="text-neon-cyan font-cyber">{val}</span>
                  </div>
                  <div className="h-1.5 bg-dark-700 rounded overflow-hidden">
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

          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3">
            <Link to="/missions" className="cyber-card rounded-lg p-5 hover:scale-[1.02] transition-all group">
              <div className="text-2xl mb-2">⚔️</div>
              <h4 className="font-cyber text-sm text-neon-cyan group-hover:text-white transition-colors">Missions</h4>
              <p className="text-xs text-gray-500 mt-1">9 active ops available</p>
            </Link>
            <Link to="/leaderboard" className="cyber-card rounded-lg p-5 hover:scale-[1.02] transition-all group">
              <div className="text-2xl mb-2">🏆</div>
              <h4 className="font-cyber text-sm text-neon-yellow group-hover:text-white transition-colors">Rankings</h4>
              <p className="text-xs text-gray-500 mt-1">Top runners worldwide</p>
            </Link>
          </div>

          {/* Inventory preview */}
          <div className="cyber-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest">Inventory</h3>
              <Link to="/profile" className="text-xs text-neon-cyan hover:underline">View All</Link>
            </div>
            {user?.inventory?.length ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {user.inventory.slice(0, 6).map((item, i) => (
                  <div key={i} className="bg-dark-800 border border-gray-800 rounded p-3">
                    <p className="text-xs font-cyber text-white truncate">{item.name}</p>
                    <p className={`text-xs capitalize rarity-${item.rarity}`}>{item.rarity} · {item.type}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-600">No items. Complete missions to earn gear.</p>
            )}
          </div>

          {/* Live activity */}
          {activity.length > 0 && (
            <div className="cyber-card rounded-xl p-5">
              <h3 className="font-cyber text-xs text-gray-500 uppercase tracking-widest mb-3">Live Activity</h3>
              <div className="space-y-1.5 max-h-32 overflow-y-auto">
                {activity.map(a => (
                  <p key={a.id} className="text-xs text-gray-400 font-body">{a.text}</p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* === RIGHT COLUMN: Chat === */}
        <div className="cyber-card rounded-xl flex flex-col" style={{ height: '600px' }}>
          <div className="p-4 border-b border-cyan-900/30 flex items-center justify-between">
            <h3 className="font-cyber text-xs text-neon-cyan uppercase tracking-widest">Global Comms</h3>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              <span>{onlineCount} online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 ? (
              <p className="text-xs text-gray-700 text-center mt-8">
                No messages yet. Say something, runner.
              </p>
            ) : (
              chatMessages.map(msg => (
                <div key={msg.id} className={`text-xs ${msg.user === user?.username ? 'text-right' : ''}`}>
                  <div className="flex items-center gap-1.5 mb-0.5" style={{ justifyContent: msg.user === user?.username ? 'flex-end' : 'flex-start' }}>
                    <span style={{ color: CHARACTERS[msg.character]?.color || '#00f5ff' }} className="font-cyber text-xs">
                      {msg.user}
                    </span>
                    <span className="text-gray-700">Lv.{msg.level}</span>
                  </div>
                  <div className={`inline-block px-3 py-1.5 rounded text-gray-300 max-w-[90%] break-words
                    ${msg.user === user?.username
                      ? 'bg-cyan-950/40 border border-cyan-900/40'
                      : 'bg-dark-800 border border-gray-800'}`}>
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendChat} className="p-3 border-t border-cyan-900/30 flex gap-2">
            <input
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              placeholder="Transmit message..."
              maxLength={200}
              className="flex-1 bg-dark-800 border border-gray-700 rounded px-3 py-2 text-xs text-white font-body
                focus:outline-none focus:border-neon-cyan transition-all placeholder-gray-700"
            />
            <button type="submit"
              className="px-3 py-2 bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan rounded text-xs font-cyber hover:bg-neon-cyan/20 transition-all">
              SEND
            </button>
          </form>
        </div>
      </div>

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
