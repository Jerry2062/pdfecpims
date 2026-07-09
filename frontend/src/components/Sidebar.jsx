/**
 * components/Sidebar.jsx
 *
 * Left sidebar navigation — responsive.
 *
 * Desktop (md and up): fixed 224px sidebar, always visible.
 * Mobile (below md): sidebar becomes a slide-in drawer triggered by a
 * hamburger button in the topbar. Closes automatically after navigation.
 */

export default function Sidebar({ currentView, onNavigate, user, isOpen, onClose }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard',       icon: '▦', roles: ['investigator','supervisor','readonly'] },
    { id: 'cases',     label: 'Cases',            icon: '◈', roles: ['investigator','supervisor','readonly'] },
    { id: 'users',     label: 'User Management',  icon: '◎', roles: ['supervisor'] },
    { id: 'audit',     label: 'Audit Log',         icon: '◉', roles: ['supervisor'] },
  ]

  const roleColor = {
    supervisor:   'text-terminal-orange',
    investigator: 'text-terminal-blue',
    readonly:     'text-terminal-muted',
  }[user?.role] ?? 'text-terminal-muted'

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '??'

  function handleNavigate(id) {
    onNavigate(id)
    onClose?.() // auto-close drawer on mobile after selecting a view
  }

  return (
    <>
      {/* Mobile overlay backdrop — only visible when drawer is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed md:static inset-y-0 left-0 z-50
          w-64 md:w-56 bg-terminal-bg border-r border-terminal-border
          flex flex-col h-full flex-shrink-0
          transform transition-transform duration-200 ease-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        `}
      >
        {/* Branding */}
        <div className="px-5 py-5 border-b border-terminal-border flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-terminal-green font-mono font-bold text-lg leading-none">⬡</span>
              <span className="font-mono font-bold text-terminal-text text-sm tracking-wide">DFECPIMS</span>
            </div>
            <p className="text-xs text-terminal-muted font-mono leading-tight pl-6">
              Evidence &amp; Integrity<br/>Management System
            </p>
          </div>
          {/* Close button — mobile only */}
          <button
            onClick={onClose}
            className="md:hidden text-terminal-muted hover:text-terminal-text text-lg leading-none p-1"
          >✕</button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems
            .filter(item => item.roles.includes(user?.role))
            .map(item => {
              const active = currentView === item.id ||
                (item.id === 'cases' && currentView === 'case-detail')
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 md:py-2 rounded text-left text-sm font-mono
                    transition-colors
                    ${active
                      ? 'bg-terminal-accent/20 text-terminal-blue border border-terminal-accent/30'
                      : 'text-terminal-muted hover:text-terminal-text hover:bg-terminal-surface border border-transparent'
                    }
                  `}
                >
                  <span className={active ? 'text-terminal-blue' : ''}>{item.icon}</span>
                  {item.label}
                </button>
              )
            })
          }
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t border-terminal-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded bg-terminal-blue/20 border border-terminal-blue/30 flex items-center justify-center font-mono text-xs text-terminal-blue font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-terminal-text font-medium truncate">{user?.name}</p>
              <p className={`text-xs font-mono ${roleColor}`}>{user?.role}</p>
            </div>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('dfecpims_token')
              window.location.reload()
            }}
            className="text-xs text-terminal-muted hover:text-terminal-red font-mono transition-colors"
          >
            ⏻ logout
          </button>
        </div>
      </aside>
    </>
  )
}
