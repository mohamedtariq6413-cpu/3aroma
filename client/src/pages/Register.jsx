import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import CharacterSelector from '../components/Game/CharacterSelector'

export default function Register() {
  const [step, setStep] = useState(1) // 1 = credentials, 2 = pick character
  const [form, setForm] = useState({ username: '', email: '', password: '', character: 'phantom' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleNext = e => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password) return setError('Fill all fields')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setError('')
    setStep(2)
  }

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      await register(form.username, form.email, form.password, form.character)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid flex items-center justify-center px-4 py-8">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-4 blur-3xl pointer-events-none"
        style={{ background: '#bf00ff' }} />

      <div className="w-full max-w-xl relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-cyber font-black text-3xl text-neon-cyan animate-flicker">3AROMA</Link>
          <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">Create Runner Identity</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-6 justify-center">
          {[1, 2].map(s => (
            <React.Fragment key={s}>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-cyber
                ${step >= s ? 'border-neon-cyan text-neon-cyan' : 'border-gray-700 text-gray-600'}`}>
                {s}
              </div>
              {s < 2 && <div className={`flex-1 max-w-16 h-px ${step > s ? 'bg-neon-cyan' : 'bg-gray-800'}`} />}
            </React.Fragment>
          ))}
        </div>
        <div className="flex justify-center gap-16 text-xs text-gray-600 mb-6 font-cyber">
          <span className={step >= 1 ? 'text-neon-cyan' : ''}>CREDENTIALS</span>
          <span className={step >= 2 ? 'text-neon-cyan' : ''}>RUNNER CLASS</span>
        </div>

        <div className="cyber-card rounded-xl p-8">
          {error && (
            <div className="mb-4 p-3 rounded border border-neon-pink/40 bg-pink-950/20 text-xs text-neon-pink">
              ⚠ {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleNext} className="space-y-4">
              <h2 className="font-cyber font-bold text-lg text-white mb-4">IDENTITY SETUP</h2>
              <div>
                <label className="block text-xs font-cyber text-gray-500 mb-1.5 uppercase tracking-widest">Runner Handle</label>
                <input
                  name="username" value={form.username} onChange={handleChange} required
                  placeholder="GhostWalker_X"
                  className="w-full bg-dark-800 border border-gray-700 rounded px-4 py-3 text-sm text-white font-body focus:outline-none focus:border-neon-cyan transition-all placeholder-gray-700"
                />
              </div>
              <div>
                <label className="block text-xs font-cyber text-gray-500 mb-1.5 uppercase tracking-widest">Email</label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange} required
                  placeholder="you@neocairo.net"
                  className="w-full bg-dark-800 border border-gray-700 rounded px-4 py-3 text-sm text-white font-body focus:outline-none focus:border-neon-cyan transition-all placeholder-gray-700"
                />
              </div>
              <div>
                <label className="block text-xs font-cyber text-gray-500 mb-1.5 uppercase tracking-widest">Access Code</label>
                <input
                  name="password" type="password" value={form.password} onChange={handleChange} required
                  placeholder="Min. 6 characters"
                  className="w-full bg-dark-800 border border-gray-700 rounded px-4 py-3 text-sm text-white font-body focus:outline-none focus:border-neon-cyan transition-all placeholder-gray-700"
                />
              </div>
              <button type="submit"
                className="btn-cyber w-full py-3 mt-2 font-black text-sm bg-neon-cyan text-dark-900 rounded hover:opacity-90 transition-all"
                style={{ boxShadow: '0 0 15px rgba(0,245,255,0.3)' }}>
                NEXT: CHOOSE CLASS →
              </button>
            </form>
          ) : (
            <div>
              <h2 className="font-cyber font-bold text-lg text-white mb-1">CHOOSE YOUR RUNNER</h2>
              <p className="text-xs text-gray-500 mb-5">Each class has unique starting stats. Choose wisely.</p>
              <CharacterSelector selected={form.character} onSelect={c => setForm(p => ({ ...p, character: c }))} />
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="py-3 px-6 text-xs font-cyber border border-gray-700 text-gray-400 rounded hover:border-gray-500 transition-all">
                  ← BACK
                </button>
                <button
                  onClick={handleSubmit} disabled={loading}
                  className="btn-cyber flex-1 py-3 font-black text-sm bg-neon-cyan text-dark-900 rounded hover:opacity-90 disabled:opacity-50 transition-all">
                  {loading ? '[ UPLOADING... ]' : '[ DEPLOY RUNNER ]'}
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-gray-600 mt-5">
            Already a runner?{' '}
            <Link to="/login" className="text-neon-cyan hover:underline">Jack in here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
