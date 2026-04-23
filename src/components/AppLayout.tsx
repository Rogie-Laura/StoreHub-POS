import { NavLink, Outlet } from 'react-router-dom'

const nav: {
  to: string
  label: string
  end?: boolean
}[] = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/pos', label: 'Point of sale' },
  { to: '/inventory', label: 'Inventory' },
]

export function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main">
        <div className="brand">
          <span className="brand-mark" aria-hidden />
          <div>
            <div className="brand-title">StoreHub</div>
            <div className="brand-sub">POS & inventory</div>
          </div>
        </div>
        <nav className="side-nav">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'side-nav-link is-active' : 'side-nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="user-pill">
            <div className="user-avatar" aria-hidden>
              S
            </div>
            <div>
              <div className="user-name">Staff</div>
              <div className="user-role">Register 1</div>
            </div>
          </div>
        </div>
      </aside>
      <div className="main-wrap">
        <Outlet />
      </div>
    </div>
  )
}
