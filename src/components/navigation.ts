import { ChartColumn, Ellipsis, GraduationCap, House, Users, type LucideIcon } from 'lucide-react'
import type { NavSection } from '../config/features'

interface NavItem {
  section: NavSection
  label: string
  to: string
  icon: LucideIcon
}

/**
 * Five-item bar (blueprint section 3): the four practice tools sit under
 * "Learn" so seven destinations never get squeezed onto a small phone.
 */
export const NAV_ITEMS: NavItem[] = [
  { section: 'home', label: 'Home', to: '/', icon: House },
  { section: 'learn', label: 'Learn', to: '/learn', icon: GraduationCap },
  { section: 'ministry', label: 'My Ministry', to: '/ministry', icon: Users },
  { section: 'growth', label: 'Growth', to: '/growth', icon: ChartColumn },
  { section: 'more', label: 'More', to: '/more', icon: Ellipsis },
]

/** Works out which bottom-navigation tab a URL path belongs to. */
export function sectionForPath(pathname: string): NavSection | null {
  if (pathname === '/') return 'home'
  if (pathname === '/learn' || pathname.startsWith('/learn/')) return 'learn'
  if (pathname === '/ministry' || pathname.startsWith('/ministry/')) return 'ministry'
  if (pathname === '/growth' || pathname.startsWith('/growth/')) return 'growth'
  if (pathname === '/more' || pathname.startsWith('/more/')) return 'more'
  return null
}

/** Where the header's back link goes from a given path. */
export function backLinkForPath(pathname: string): { to: string; label: string } | null {
  if (pathname === '/') return null
  if (pathname.startsWith('/learn/scripture-connections/')) {
    return { to: '/learn/scripture-connections', label: 'Topics' }
  }
  if (pathname.startsWith('/learn/')) return { to: '/learn', label: 'Learn' }
  return { to: '/', label: 'Home' }
}
