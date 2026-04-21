import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(form.email, form.password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Connection failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dark-900 cyber-grid flex items-center justify-center px-4">
      {/* Ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: '#00f5ff' }} />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-cyber font-black text-3xl text-neon-cyan animate-flicker">3AROMA</Link>
          <p className="text-xs text-gray-500 tracking-widest mt-1 uppercase">Jack In // Neo-Cairo Grid</p>
        </div>

        <div className="cyber-card rounded-xl p-8">
          <h2 className="font-cyber font-bold text-lg text-white mb-1">NEURAL UPLINK</h2>
          <p className="text-xs text-gray-500 mb-6">Authenticate your runner identity</p>

          {error && (
            <div className="mb-4 p-3 rounded border border-neon-pink/40 bg-pink-950/20 text-xs text-neon-pink">
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-cyber text-gray-500 mb-1.5 uppercase tracking-widest">
                Email Address
              </label>
              <input
                name="email" type="email" value={form.email} onChange={handleChange} required
                placeholder="runner@neocairo.net"
                className="w-full bg-dark-800 border border-gray-700 rounded px-4 py-3 text-sm text-white font-body
                  focus:outline-none focus:border-neon-cyan focus:shadow-neon-cyan transition-all placeholder-gray-700"
              />
            </div>
            <div>
              <label className="block text-xs font-cyber text-gray-500 mb-1.5 uppercase tracking-widest">
                Access Code
              </label>
              <input
                name="password" type="password" value={form.password} onChange={handleChange} required
                placeholder="••••••••"
                className="w-full bg-dark-800 border border-gray-700 rounded px-4 py-3 text-sm text-white font-body
                  focus:outline-none focus:border-neon-cyan transition-all placeholder-gray-700"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="btn-cyber w-full py-3 mt-2 font-black text-sm bg-neon-cyan text-dark-900 rounded
                hover:opacity-90 disabled:opacity-50 transition-all"
              style={{ boxShadow: loading ? 'none' : '0 0 15px rgba(0,245,255,0.3)' }}
            >
              {loading ? '[ CONNECTING... ]' : '[ JACK IN ]'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-6">
            No identity?{' '}
            <Link to="/register" className="text-neon-cyan hover:underline">Create Runner Profile</Link>
          </p>
        </div>

        {/* Demo credentials hint */}
        <p className="text-center text-xs text-gray-700 mt-4">
          New to 3AROMA? Register and choose your runner class.
        </p>
      </div>
    </div>
  )
}
