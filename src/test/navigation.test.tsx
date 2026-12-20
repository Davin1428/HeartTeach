import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ALL_DESTINATIONS, LAUNCH_FEATURES } from '../config/features'
import { renderApp } from './renderApp'

describe('Home', () => {
  it('shows the logo heading, today’s focus and six launch cards', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { level: 1, name: /HeartTeach/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "Today's Focus" })).toBeInTheDocument()
    for (const feature of LAUNCH_FEATURES) {
      expect(screen.getByRole('link', { name: new RegExp(feature.title) })).toHaveAttribute(
        'href',
        feature.path,
      )
    }
  })

  it('links the checked Daily Thought reference to JW.org', () => {
    renderApp('/')
    expect(screen.getByRole('link', { name: /Psalm 37:29/ })).toHaveAttribute(
      'href',
      'https://www.jw.org/en/library/bible/nwt/books/psalms/37/',
    )
  })

  it('shows no pending-review labels once every link is checked', () => {
    renderApp('/')
    expect(screen.queryByText('Pending review')).not.toBeInTheDocument()
  })

  it('"Try It Now" opens Put It Into Words', async () => {
    renderApp('/')
    await userEvent.click(screen.getByRole('link', { name: /Try It Now/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Put It Into Words' })).toBeInTheDocument()
  })

  it('shows the independent-project disclaimer', () => {
    renderApp('/')
    expect(screen.getByText(/not an official app of Jehovah/)).toBeInTheDocument()
  })
})

describe('Every destination is reachable', () => {
  it.each(LAUNCH_FEATURES.map((f) => [f.title, f] as const))(
    'launch card opens %s',
    async (_title, feature) => {
      renderApp('/')
      await userEvent.click(screen.getByRole('link', { name: new RegExp(feature.title) }))
      expect(screen.getByRole('heading', { level: 1, name: feature.title })).toBeInTheDocument()
    },
  )

  it.each(ALL_DESTINATIONS.map((f) => [f.path, f] as const))(
    '%s renders its screen directly',
    (path, feature) => {
      renderApp(path)
      const name = feature.id === 'home' ? /HeartTeach/ : feature.title
      expect(screen.getByRole('heading', { level: 1, name })).toBeInTheDocument()
    },
  )
})

describe('Bottom navigation', () => {
  it('has five items and marks the current tab', async () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')
    expect(links.map((l) => l.textContent)).toEqual([
      'Home',
      'Learn',
      'My Ministry',
      'Growth',
      'More',
    ])
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')

    await userEvent.click(within(nav).getByRole('link', { name: 'Learn' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Learn' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Learn' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('keeps Learn active on a learning tool and offers the Learn sub-navigation', () => {
    renderApp('/learn/scripture-recall')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Learn' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    const sub = screen.getByRole('navigation', { name: 'Learn tools' })
    expect(within(sub).getAllByRole('link')).toHaveLength(4)
    expect(within(sub).getByRole('link', { name: /Recall/ })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('shows a back link to Learn from a learning tool', () => {
    renderApp('/learn/conversation-studio')
    expect(screen.getByRole('link', { name: 'Learn', current: false })).toBeInTheDocument()
  })
})

describe('Placeholder screens', () => {
  it('label planned tools as coming later instead of faking them', () => {
    renderApp('/learn/conversation-studio')
    expect(screen.getByText(/This screen is a preview/)).toBeInTheDocument()
    expect(screen.getAllByText(/Coming later · Phase 3/).length).toBeGreaterThan(0)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('My Growth Journey uses the approved headings and shows no percentages or levels', () => {
    const { container } = renderApp('/growth')
    expect(screen.getByRole('heading', { name: 'My Continuing Journey' })).toBeInTheDocument()
    expect(screen.getByText('Always Growing')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'There Is Always Room to Grow' }),
    ).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/%|\bLevel\b/)
  })

  it('My Ministry Space explains that records stay private', () => {
    renderApp('/ministry')
    expect(screen.getByRole('heading', { name: 'Private by design' })).toBeInTheDocument()
  })

  it('unknown paths show a friendly not-found screen', () => {
    renderApp('/no-such-page')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('Official links', () => {
  it('open JW.org in a new tab safely', () => {
    renderApp('/more')
    const link = screen.getByRole('link', { name: /Love People—Make Disciples/ })
    expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.jw\.org\//))
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
