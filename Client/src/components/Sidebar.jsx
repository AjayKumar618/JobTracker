const links = [
  { label: 'Dashboard', href: '#/', route: 'dashboard', icon: 'D' },
  { label: 'Applications', href: '#/applications', route: 'applications', icon: 'A' },
  { label: 'Add Job', href: '#/add', route: 'add', icon: '+' },
]

function Sidebar({ activeRoute }) {
  return (
    <aside className="sidebar">
      <p className="sidebar__caption">Workspace</p>
      <nav aria-label="Workspace navigation">
        {links.map((link) => (
          <a
            className={activeRoute === link.route ? 'sidebar__link is-active' : 'sidebar__link'}
            key={link.route}
            href={link.href}
            aria-current={activeRoute === link.route ? 'page' : undefined}
          >
            <span className="sidebar__icon" aria-hidden="true">{link.icon}</span>
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
