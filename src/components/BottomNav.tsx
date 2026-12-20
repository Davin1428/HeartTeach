import { Link, useLocation } from 'react-router'
import { NAV_ITEMS, sectionForPath } from './navigation'

export function BottomNav() {
  const { pathname } = useLocation()
  const active = sectionForPath(pathname)

  return (
    <nav className="bottom-nav" aria-label="Main">
      <ul className="bottom-nav__list">
        {NAV_ITEMS.map(({ section, label, to, icon: Icon }) => {
          const isActive = section === active
          return (
            <li key={section}>
              <Link
                to={to}
                className={isActive ? 'bottom-nav__link is-active' : 'bottom-nav__link'}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon aria-hidden="true" size={24} strokeWidth={isActive ? 2.4 : 2} />
                <span>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
