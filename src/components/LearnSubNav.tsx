import { Link, useLocation } from 'react-router'
import { LEARN_FEATURES } from '../config/features'

/** Sub-navigation between the four practice tools under the Learn tab. */
export function LearnSubNav() {
  const { pathname } = useLocation()
  return (
    <nav className="sub-nav" aria-label="Learn tools">
      <ul className="sub-nav__list">
        {LEARN_FEATURES.map((feature) => {
          const isActive = pathname === feature.path || pathname.startsWith(`${feature.path}/`)
          const Icon = feature.icon
          return (
            <li key={feature.id}>
              <Link
                to={feature.path}
                className={`sub-nav__link tone-${feature.tone}${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon aria-hidden="true" size={18} />
                {feature.shortTitle}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
