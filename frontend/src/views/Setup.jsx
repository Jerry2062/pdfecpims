/**
 * views/Setup.jsx
 *
 * First-run setup screen. Shown automatically when GET /auth/setup-status
 * returns { initialised: false } — meaning zero users exist in the database.
 *
 * Creates the first supervisor account. After submission the user is
 * redirected to login. The /auth/setup endpoint locks itself once any
 * user exists, so this screen can never be used to create a second account.
 */

import { useState } from 'react'
import api, { ApiError } from '../api'
import { Spinner, Alert } from '../components/ui'

export default function Setup({ onComplete }) {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [done,     setDone]     = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setLoading(true)
    try {
      await api.auth.setup({ name, email, password, role: 'supervisor' })
      setDone(true)
      setTimeout(onComplete, 2000)
    } catch (err) {
      setError(err instanceof ApiError ? err.detail : 'Setup failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-terminal-bg flex items-center justify-center p-6">
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#3fb950 1px, transparent 1px), linear-gradient(90deg, #3fb950 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="w-full max-w-sm relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border-2 border-terminal-orange/40 bg-terminal-orange/10 mb-4">
            <span className="text-terminal-orange font-mono font-bold text-2xl">⬡</span>
          </div>
          <h1 className="font-mono font-bold text-terminal-text text-xl tracking-wide">DFECPIMS</h1>
          <p className="text-terminal-muted text-xs font-mono mt-1">First-Time System Setup</p>
        </div>

        <div className="card border-terminal-border/80 p-6">
          <div className="bg-terminal-orange/10 border border-terminal-orange/30 rounded px-4 py-3 mb-5">
            <p className="text-terminal-orange font-mono text-xs">
              ⚠ No users found. Create the initial supervisor account to begin.
              This setup screen disappears once the first account is created.
            </p>
          </div>

          {done ? (
            <Alert type="success">
              Supervisor account created. Redirecting to login...
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && <Alert type="error">{error}</Alert>}

              <div>
                <label className="block text-xs font-mono text-terminal-muted uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  required autoFocus
                  value={name} onChange={e => setName(e.target.value)}
                  placeholder="System Administrator"
                  className="terminal-input w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-terminal-muted uppercase tracking-wider mb-1.5">Email</label>
                <input
                  type="email" required
                  value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="admin@agency.gov"
                  className="terminal-input w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-terminal-muted uppercase tracking-wider mb-1.5">Password (min 8 chars)</label>
                <input
                  type="password" required
                  value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="terminal-input w-full"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-terminal-muted uppercase tracking-wider mb-1.5">Confirm Password</label>
                <input
                  type="password" required
                  value={confirm} onChange={e => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  className="terminal-input w-full"
                />
              </div>

              <button
                type="submit" disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 py-2.5 mt-2"
              >
                {loading ? <><Spinner size="sm" /> Creating account...</> : '→ Create Supervisor Account'}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-terminal-muted font-mono mt-5 opacity-50">
          Role is locked to Supervisor. Additional users are created inside the app.
        </p>
      </div>
    </div>
  )
}
