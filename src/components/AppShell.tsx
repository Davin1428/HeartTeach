import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BottomNav } from './BottomNav'
import { Header } from './Header'

/**
 * Page frame used by every screen: skip link, header, main content and the
 * bottom navigation. On each route change it scrolls to the top and moves
 * keyboard/screen-reader focus to the new screen's heading.
 */
export function AppShell() {
  const { pathname } = useLocation()
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    window.scrollTo({ top: 0 })
    const heading = document.querySelector<HTMLElement>('main h1')
    heading?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" className="app__main">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
