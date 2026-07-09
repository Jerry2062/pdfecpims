/**
 * App.jsx
 *
 * Root component. View flow:
 *   landing → login → (setup if no users) → app
 *
 * The landing page is always shown first to unauthenticated visitors.
 * Clicking "Enter System" on the landing page navigates to login.
 * If already logged in, the landing page is skipped.
 */

import { useState, useEffect } from 'react'
import api from './api'

import Landing      from './views/Landing'
import Sidebar      from './components/Sidebar'
import Login        from './views/Login'
import Setup        from './views/Setup'
import Dashboard    from './views/Dashboard'
import Cases        from './views/Cases'
import CaseDetail   from './views/CaseDetail'
import AuditLogView from './views/AuditLogView'
import Users        from './views/Users'
import { Spinner }  from './components/ui'

export default function App() {
  const [user,        setUser]        = useState(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [initialised, setInitialised] = useState(null)
  const [view,        setView]        = useState('dashboard')
  const [viewParams,  setViewParams]  = useState({})
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // showLanding: true = show landing, false = show login/app
  // If user is already logged in we skip straight to the app.
  const [showLanding, setShowLanding] = useState(true)

  // ── Boot ────────────────────────────────────────────────────────────────────
  useEffect(() => {
    async function boot() {
      try {
        const status = await api.auth.setupStatus()
        setInitialised(status.initialised)
      } catch {
        setInitialised(true)
      }
      const payload = api.token.decode()
      if (payload && payload.exp * 1000 > Date.now()) {
        setUser({ user_id: payload.sub, name: payload.name, role: payload.role })
        setShowLanding(false) // already logged in — skip landing
      } else {
        api.token.clear()
      }
      setAuthChecked(true)
    }
    boot()
  }, [])

  function navigate(viewName, param) {
    setView(viewName)
    setViewParams(param ? { caseId: param } : {})
    window.scrollTo(0, 0)
  }

  function handleLogin(tokenResponse) {
    setUser({
      user_id: tokenResponse.user_id,
      name:    tokenResponse.name,
      role:    tokenResponse.role,
    })
    setInitialised(true)
    setShowLanding(false)
    setView('dashboard')
  }

  // ── Loading splash ───────────────────────────────────────────────────────────
  if (!authChecked || initialised === null) {
    return (
      <div className="min-h-screen bg-terminal-bg flex items-center justify-center p-4">
        <div className="flex items-center gap-3 text-terminal-muted font-mono text-sm">
          <Spinner size="md" />
          <span>Initialising DFECPIMS...</span>
        </div>
      </div>
    )
  }

  // ── Landing page ─────────────────────────────────────────────────────────────
  if (showLanding && !user) {
    return <Landing onEnter={() => setShowLanding(false)} />
  }

  // ── First-time setup ─────────────────────────────────────────────────────────
  if (!initialised) {
    return <Setup onComplete={() => setInitialised(true)} />
  }

  // ── Login ─────────────────────────────────────────────────────────────────────
  if (!user) {
    return <Login onLogin={handleLogin} onBack={() => setShowLanding(true)} />
  }

  // ── Main app ──────────────────────────────────────────────────────────────────
  function renderView() {
    switch (view) {
      case 'dashboard':   return <Dashboard user={user} onNavigate={navigate} />
      case 'cases':       return <Cases user={user} onNavigate={navigate} />
      case 'case-detail': return <CaseDetail caseId={viewParams.caseId} user={user} onNavigate={navigate} />
      case 'audit':       return <AuditLogView user={user} />
      case 'users':       return <Users user={user} />
      default:            return <Dashboard user={user} onNavigate={navigate} />
    }
  }

  const viewLabels = {
    dashboard: 'Dashboard', cases: 'Cases', 'case-detail': 'Case Detail',
    audit: 'Audit Log', users: 'User Management',
  }

  return (
    <div className="flex h-screen overflow-hidden bg-terminal-bg">
      <Sidebar
        currentView={view}
        onNavigate={navigate}
        user={user}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 bg-terminal-bg border-b border-terminal-border flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-terminal-text p-1 -ml-1"
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <span className="font-mono font-bold text-sm text-terminal-text">DFECPIMS</span>
          <span className="text-terminal-border">/</span>
          <span className="font-mono text-xs text-terminal-blue truncate">
            {viewLabels[view]}
          </span>
        </div>
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderView()}
        </main>
      </div>
    </div>
  )
}
