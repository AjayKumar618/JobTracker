import { useState } from 'react'

const links = [
  { label: 'Dashboard', href: '#/', route: 'dashboard' },
  { label: 'Applications', href: '#/applications', route: 'applications' },
  { label: 'Add Job', href: '#/add', route: 'add' },
]

function Navbar({ activeRoute }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#/">
        <span className="navbar__brand-mark" aria-hidden="true">JT</span>
        <span>Job Tracker</span>
      </a>
      <span className="navbar__workspace">Your career workspace</span>
      <button
        className="navbar__toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
          {menuOpen ? (
            <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          )}
        </svg>
      </button>
      <nav
        className={`navbar__links${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-label="Main navigation"
      >
        {links.map((link) => (
          <a
            key={link.route}
            href={link.href}
            aria-current={activeRoute === link.route ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
