import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { getPlatformCounts } from '../data'
import { api, type ConnectionStatus } from '../services/apiClient'
import { sound } from '../services/audioService'
import { getProfile, subscribeProfile, type StudentProfile } from '../services/profileService'
import { BeakerIcon, ChartIcon, MoonIcon, SearchIcon, SunIcon } from './icons'
import { ProfileDrawer } from './ProfileDrawer'
import { ScientificToolsDrawer } from './ScientificToolsDrawer'
import { SearchDialog } from './SearchDialog'
import { ShortcutsModal } from './ShortcutsModal'

const THEME_KEY = 'labmate.theme'

export function AppLayout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [shortcutsOpen, setShortcutsOpen] = useState(false)
  const [muted, setMuted] = useState(() => sound.isMuted())
  const [syncStatus, setSyncStatus] = useState<ConnectionStatus>(() => api.getStatus())
  const [profile, setProfile] = useState<StudentProfile>(getProfile)

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    const unsubSound = sound.subscribe(setMuted)
    const unsubApi = api.subscribeStatus(setSyncStatus)
    const unsubProfile = subscribeProfile(setProfile)
    return () => {
      unsubSound()
      unsubApi()
      unsubProfile()
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (event.key === '/' && !isTypingTarget(event.target)) {
        event.preventDefault()
        setSearchOpen(true)
      }
      if (event.key === '?' && !isTypingTarget(event.target)) {
        event.preventDefault()
        setShortcutsOpen((v) => !v)
      }
      if ((event.key === 'c' || event.key === 'C') && !isTypingTarget(event.target)) {
        event.preventDefault()
        setToolsOpen((v) => !v)
      }
      if (event.key === 'Escape') {
        setSearchOpen(false)
        setToolsOpen(false)
        setProfileOpen(false)
        setShortcutsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const counts = getPlatformCounts()

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand__mark">
            <BeakerIcon size={19} />
          </span>
          <span>
            LabMate
            <span className="brand__sub">Learn by doing</span>
          </span>
        </Link>

        <nav className="header-nav">
          <NavLink to="/classes" className={({ isActive }) => `header-nav__link${isActive ? ' is-active' : ''}`}>
            Classes
          </NavLink>
          <NavLink to="/simulations" className={({ isActive }) => `header-nav__link${isActive ? ' is-active' : ''}`}>
            Simulations
          </NavLink>
          <NavLink to="/revision" className={({ isActive }) => `header-nav__link${isActive ? ' is-active' : ''}`}>
            Revision Hub
          </NavLink>
          <NavLink to="/progress" className={({ isActive }) => `header-nav__link${isActive ? ' is-active' : ''}`}>
            My Progress
          </NavLink>
        </nav>

        <span className="spacer" />

        {/* Global Search */}
        <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search">
          <SearchIcon size={16} />
          <span>Search {counts.topics} topics…</span>
          <kbd>Ctrl K</kbd>
        </button>

        {/* Quick Tools Drawer (Calculator & Constants) */}
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          onClick={() => {
            sound.playClick()
            setToolsOpen(true)
          }}
          title="Scientific Calculator & Formulas (Press 'C')"
          aria-label="Open Scientific Tools"
        >
          🧮
        </button>

        {/* Tactile Audio Mute Toggle */}
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          onClick={() => {
            sound.toggleMuted()
          }}
          title={muted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>

        {/* Keyboard Shortcuts Help */}
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          onClick={() => {
            sound.playClick()
            setShortcutsOpen(true)
          }}
          title="Keyboard Shortcuts (?)"
          aria-label="Keyboard Shortcuts"
        >
          ⌨️
        </button>

        {/* Theme Switcher */}
        <button
          type="button"
          className="btn btn--ghost btn--icon"
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </button>

        {/* Student Profile Pill */}
        <button
          type="button"
          className="profile-header-pill"
          onClick={() => {
            sound.playClick()
            setProfileOpen(true)
          }}
          title={`Student: ${profile.name} (Lvl ${profile.level})`}
          aria-label="Open student profile"
        >
          <span className="profile-pill-avatar">{profile.avatar}</span>
          <span className="profile-pill-name">{profile.name}</span>
          <span className="profile-pill-streak">🔥 {profile.streak}</span>
          <span className="profile-pill-xp">⭐ {profile.xp} XP</span>
        </button>
      </header>

      <main id="main" className="app-main">
        <Outlet />
      </main>

      <footer className="app-footer">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: 'var(--page-max)', margin: '0 auto', flexWrap: 'wrap', gap: 'var(--s-3)' }}>
          <p>
            LabMate · {counts.classes} classes · {counts.topics} topics · {counts.simulations} interactive simulations
          </p>

          <div style={{ display: 'flex', gap: 'var(--s-4)', alignItems: 'center' }}>
            <span className={`sync-status-indicator sync-status--${syncStatus}`} title={syncStatus === 'online' ? 'Connected to LabMate Cloud Sync' : 'Offline Mode (Data Saved Locally)'}>
              <span className="sync-dot" />
              {syncStatus === 'online' ? 'Cloud Sync Online' : 'Offline Mode (Saved Locally)'}
            </span>

            <Link to="/progress" className="muted" style={{ textDecoration: 'underline' }}>
              <ChartIcon size={12} /> View Complete Progress
            </Link>
          </div>
        </div>
      </footer>

      {/* Global Modals & Drawers */}
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ScientificToolsDrawer isOpen={toolsOpen} onClose={() => setToolsOpen(false)} />
      <ProfileDrawer isOpen={profileOpen} onClose={() => setProfileOpen(false)} />
      <ShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  )
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable
}
