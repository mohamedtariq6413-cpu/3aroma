import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CHARACTERS } from '../utils/constants'

const GLITCH_CHARS = '!@#$%^&*ABCDEF0123456789'

function GlitchText({ text }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplay(text.split('').map((c, idx) =>
        idx < i ? c : GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
      ).join(''))
      i++
      if (i > text.length) clearInterval(interval)
    }, 60)
    return () => clearInterval(interval)
  }, [text])

  return <span>{display}</span>
}

export default function Landing() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setTimeout(() => setMounted(true), 100)
  }, [])

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: '#00f5ff' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ background: '#ff2d78' }} />

      {/* Scan line effect */}
      <div
        className="absolute left-0 right-0 h-px opacity-20 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)',
          animation: 'scan-line 6s linear infinite',
        }}
      />

      {/* Nav */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-5">
        <span className="font-cyber font-black text-2xl text-neon-cyan animate-flicker">3AROMA</span>
        <div className="flex gap-3">
          <Link to="/login"
            className="btn-cyber px-5 py-2 text-xs border border-cyan-700/50 text-neon-cyan rounded hover:border-neon-cyan hover:bg-cyan-950/30 transition-all">
            LOGIN
          </Link>
          <Link to="/register"
            className="btn-cyber px-5 py-2 text-xs bg-neon-cyan text-dark-900 rounded font-black hover:opacity-90 transition-all">
            JOIN NOW
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-20 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Eyebrow */}
          <p className="font-body text-xs tracking-[0.4em] text-gray-500 uppercase mb-6">
            Neo-Cairo // Year 2077
          </p>

          {/* Main title */}
          <h1 className="font-cyber font-black mb-4 leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}>
            <span className="text-neon-cyan block"><GlitchText text="3AROMA" /></span>
          </h1>
          <h2 className="font-cyber text-lg md:text-2xl text-gray-300 mb-6 tracking-widest">
            CHOOSE YOUR RUNNER. SURVIVE THE NET.
          </h2>

          {/* Description */}
          <p className="max-w-xl text-gray-400 text-sm leading-relaxed mb-10 mx-auto">
            The Corporations own the streets. But the shadows belong to us. Hack, infiltrate, and fight your way
            through a neon-soaked Cairo that never sleeps — and never forgives.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register"
              className="btn-cyber px-10 py-4 text-sm font-black bg-neon-cyan text-dark-900 rounded hover:opacity-90 transition-all"
              style={{ boxShadow: '0 0 20px rgba(0,245,255,0.4)' }}>
              ▶ START RUNNING
            </Link>
            <Link to="/login"
              className="btn-cyber px-10 py-4 text-sm border border-gray-700 text-gray-300 rounded hover:border-neon-cyan hover:text-neon-cyan transition-all">
              JACK IN
            </Link>
          </div>
        </div>
      </main>

      {/* Characters row */}
      <section className="relative z-20 py-16 px-6">
        <h3 className="font-cyber text-center text-xs tracking-[0.3em] text-gray-600 uppercase mb-8">
          Choose Your Runner
        </h3>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.values(CHARACTERS).map((char, i) => (
            <div
              key={char.id}
              className="cyber-card rounded-lg p-5 text-center group hover:scale-105 transition-all duration-300"
              style={{
                animationDelay: `${i * 150}ms`,
                borderColor: `${char.color}33`,
              }}
            >
              <div className="text-5xl mb-3 animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                {char.emoji}
              </div>
              <h4 className="font-cyber font-bold text-sm mb-0.5" style={{ color: char.color }}>
                {char.name}
              </h4>
              <p className="text-xs text-gray-500 mb-3">{char.title}</p>
              {/* Stat bars */}
              <div className="space-y-1 text-left">
                {Object.entries(char.stats).map(([stat, val]) => (
                  <div key={stat} className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-700 w-12 capitalize">{stat.slice(0,3)}</span>
                    <div className="flex-1 h-1 bg-dark-700 rounded overflow-hidden">
                      <div
                        className="h-full rounded opacity-80 group-hover:opacity-100 transition-opacity"
                        style={{ width: `${(val / 20) * 100}%`, background: char.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-20 py-12 px-6 border-t border-cyan-900/20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: '⚔️', title: 'Real Missions', text: '9 story missions across Neo-Cairo, from street recon to taking down the God Protocol.' },
            { icon: '🧠', title: 'Level Up', text: 'Earn XP, level up, unlock ranks from Rookie to Legend. Collect gear and implants.' },
            { icon: '📡', title: 'Live Network', text: 'Real-time global chat, live activity feed, and online player count via Socket.io.' },
          ].map(f => (
            <div key={f.title} className="cyber-card rounded-lg p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h4 className="font-cyber text-sm text-neon-cyan mb-2">{f.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 text-center py-6 border-t border-cyan-900/10">
        <p className="text-xs text-gray-700 font-body">
          © 2077 3AROMA CORP // ALL RUNNERS EXPENDABLE // STAY IN THE SHADOWS
        </p>
      </footer>
    </div>
  )
}
