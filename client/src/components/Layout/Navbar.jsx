import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { CHARACTERS } from '../../utils/constants'

export default function Navbar({ onlineCount = 0 }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const char = CHARACTERS[user?.character] || CHARACTERS.phantom

  const navLinks = [
    { to: '/dashboard', label: 'HQ' },
    { to: '/missions', label: 'Missions' },
    { to: '/leaderboard', label: 'Rankings' },
    { to: '/profile', label: 'Profile' },
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-900/90 backdrop-blur-md border-b border-cyan-900/40">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        {/* Logo */}
        <Link to="/dashboard" className="font-cyber font-black text-xl text-neon-cyan animate-flicker tracking-wider">
          3AROMA
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-1.5 text-xs font-cyber uppercase tracking-widest transition-all duration-200 rounded
                ${location.pathname === link.to
                  ? 'text-neon-cyan border border-neon-cyan/40 bg-cyan-950/30'
                  : 'text-gray-400 hover:text-neon-cyan hover:bg-cyan-950/20'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right: user info */}
        <div className="flex items-center gap-3">
          {/* Online count */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" style={{ boxShadow: '0 0 5px #39ff14' }} />
            <span>{onlineCount} online</span>
          </div>

          {/* User badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-dark-800 border border-cyan-900/40 rounded">
            <span className="text-base">{char.emoji}</span>
            <div className="text-right">
              <p className="text-xs font-cyber text-neon-cyan leading-none">{user?.username}</p>
              <p className="text-xs text-gray-500 leading-none">Lv.{user?.level} {user?.rank}</p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="text-xs font-cyber text-gray-500 hover:text-neon-pink transition-colors uppercase tracking-widest px-2"
          >
            EXIT
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-neon-cyan"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-dark-800 border-b border-cyan-900/40 px-4 py-3 flex flex-col gap-2">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`px-3 py-2 text-xs font-cyber uppercase tracking-widest rounded
                ${location.pathname === link.to ? 'text-neon-cyan bg-cyan-950/30' : 'text-gray-400'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
