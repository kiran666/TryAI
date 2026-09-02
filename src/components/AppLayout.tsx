import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'

type AppLayoutProps = {
  children: ReactNode
}

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Listings', to: '/real-estate' },
  { label: 'Things to Know', to: '/things-to-know' },
  { label: 'Post Property', to: '/post-property' },
  { label: 'Admin', to: '/admin' },
]

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="app-brand" aria-label="Punadhi home">
            <img
              src="/punadhi-icon.svg"
              alt="Punadhi"
              className="app-brand__mark"
            />
            <span className="app-brand__text">Punadhi</span>
          </Link>

          <nav className="app-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `app-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/post-property" className="app-header__cta">
            List Property
          </Link>
        </div>
      </header>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <div className="app-footer__inner">
          <div>
            <div className="app-footer__brand">Punadhi</div>
            <p>Modern property discovery and trusted listing management.</p>
          </div>

          <div className="app-footer__links">
            <Link to="/real-estate">Browse Homes</Link>
            <Link to="/post-property">Sell Your Property</Link>
            <Link to="/admin">Admin Review</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppLayout
