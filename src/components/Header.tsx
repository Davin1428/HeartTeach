import { ChevronLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import markUrl from '../assets/heartteach-mark.webp'
import { backLinkForPath } from './navigation'

export function Header() {
  const { pathname } = useLocation()
  const back = backLinkForPath(pathname)

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__side">
          {back && (
            <Link className="header__back" to={back.to}>
              <ChevronLeft aria-hidden="true" size={22} />
              <span>{back.label}</span>
            </Link>
          )}
        </div>
        <Link className="header__brand" to="/" aria-label="HeartTeach home">
          <img src={markUrl} alt="" width={44} height={30} />
          <span className="header__wordmark" aria-hidden="true">
            <span className="header__heart">Heart</span>
            <span className="header__teach">Teach</span>
          </span>
        </Link>
        <div className="header__side" aria-hidden="true" />
      </div>
    </header>
  )
}
