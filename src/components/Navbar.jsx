import { useState } from 'react'
import { toPath } from '../utils/router.js'

const navGroups = [
  { label: 'Browse', items: [['home', 'Dashboard', 'H'], ['movies', 'Movies', 'M'], ['tv', 'Series', 'T'], ['search', 'Search', 'F']] },
  { label: 'Library', items: [['favorites', 'Saved', 'S'], ['watch-later', 'Watch later', 'L'], ['downloads', 'Downloads', 'D'], ['history', 'History', 'R']] },
  { label: 'Account', items: [['profile', 'Profile', 'P'], ['settings', 'Settings', 'G']] },
]

function Navbar({ activePage, theme, onThemeChange }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="mobile-topbar">
        <a className="brand" href={toPath('home')} aria-label="RAMZY VD home">
          <span className="brand-mark">RM</span>
          <span><strong>RAMZY VD</strong><small>Real movie hub</small></span>
        </a>
        <button className="icon-button menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu">Menu</button>
      </header>
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="sidebar-head">
          <a className="brand" href={toPath('home')} aria-label="RAMZY VD home" onClick={() => setOpen(false)}>
            <span className="brand-mark">BH</span>
            <span><strong>RAMZY VD</strong><small>Real movie hub</small></span>
          </a>
        </div>
        <nav className="side-nav">
          {navGroups.map((group) => (
            <section key={group.label}>
              <p>{group.label}</p>
              {group.items.map(([path, label, icon]) => (
                <a key={path} className={activePage === path ? 'active' : ''} href={toPath(path)} onClick={() => setOpen(false)}>
                  <span>{icon}</span>{label}
                </a>
              ))}
            </section>
          ))}
        </nav>
        <div className="sidebar-card">
        </div>
        <button className="theme-toggle" type="button" onClick={onThemeChange} aria-label="Toggle light and dark mode">
          <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          {theme === 'dark' ? 'Dark mode' : 'Light mode'}
        </button>
      </aside>
      {open && <button className="scrim" type="button" onClick={() => setOpen(false)} aria-label="Close menu" />}
    </>
  )
}

export default Navbar
