import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { TOPICS, searchTopics } from '../data/topics'
import { buildRecallSet, SET_SIZE } from '../services/recall'
import { renderApp } from './renderApp'

beforeEach(() => {
  window.localStorage.clear()
})

describe('topic data', () => {
  it('has unique ids, valid next links and distinct main references', () => {
    const ids = TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const topic of TOPICS) {
      expect(ids).toContain(topic.nextTopicId)
      expect(topic.references.length).toBeGreaterThan(0)
    }
    const mains = TOPICS.map((t) => t.references[0].scriptureReference)
    expect(new Set(mains).size).toBe(mains.length)
  })

  it('has every scripture reference checked, with a date and reviewer', () => {
    for (const ref of TOPICS.flatMap((t) => t.references)) {
      expect(ref.reviewStatus).toBe('verified')
    }
  })

  it('never marks anything verified without a check date and reviewer', () => {
    for (const ref of TOPICS.flatMap((t) => t.references)) {
      if (ref.reviewStatus === 'verified') {
        expect(ref.checkedOn).toBeTruthy()
        expect(ref.checkedBy).toBeTruthy()
      }
      expect(ref.jwOrgUrl).toMatch(/^https:\/\/www\.jw\.org\//)
    }
  })

  it('searches by words and by scripture reference', () => {
    expect(searchTopics('resurrection').map((t) => t.id)).toContain('resurrection')
    expect(searchTopics('Daniel 2').map((t) => t.id)).toEqual(['gods-kingdom'])
    expect(searchTopics('', 'Family Life').map((t) => t.id)).toEqual(['happy-family'])
    expect(searchTopics('zzzz')).toEqual([])
  })
})

describe('recall sets', () => {
  it('builds five questions, each with four options including the answer', () => {
    const set = buildRecallSet(TOPICS, 'topic-to-reference')
    expect(set).toHaveLength(SET_SIZE)
    for (const q of set) {
      expect(q.options).toHaveLength(4)
      expect(q.options.map((o) => o.id)).toContain(q.correctId)
      expect(new Set(q.options.map((o) => o.id)).size).toBe(4)
    }
  })
})

describe('Scripture Connections', () => {
  it('filters by category, shows an empty state and opens a topic page', async () => {
    renderApp('/learn/scripture-connections')
    expect(screen.getByText(`${TOPICS.length} topics`)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Family Life' }))
    expect(screen.getByText('1 topic')).toBeInTheDocument()

    await userEvent.type(screen.getByRole('searchbox'), 'zzzz')
    expect(screen.getByText(/No topics match/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(screen.getByText(`${TOPICS.length} topics`)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('link', { name: /The Resurrection/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'The Resurrection' })).toBeInTheDocument()
    expect(screen.getByText('John 5:28, 29')).toBeInTheDocument()
    expect(screen.queryByText(/Pending review/)).not.toBeInTheDocument()
    expect(screen.getByText(/Scriptures checked on JW.org on 2026-12-20/)).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Open on JW.org/ })[0]).toHaveAttribute(
      'target',
      '_blank',
    )
  })

  it('topic page links to practice and to the next topic', async () => {
    renderApp('/learn/scripture-connections/resurrection')
    expect(screen.getByRole('link', { name: 'Practice explaining this' })).toHaveAttribute(
      'href',
      '/learn/put-it-into-words?topic=resurrection',
    )
    await userEvent.click(screen.getByRole('link', { name: /Next: God’s Kingdom/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'God’s Kingdom' })).toBeInTheDocument()
  })

  it('shows a friendly message for an unknown topic', () => {
    renderApp('/learn/scripture-connections/nope')
    expect(screen.getByRole('heading', { level: 1, name: 'Topic not found' })).toBeInTheDocument()
  })
})

describe('Scripture Recall', () => {
  it('plays a full set, shows feedback and counts the finished set', async () => {
    renderApp('/learn/scripture-recall')
    expect(screen.getByText(/Practice sets finished/)).toHaveTextContent('0')
    await userEvent.click(screen.getByRole('button', { name: /Topic → Scripture/ }))

    for (let i = 1; i <= SET_SIZE; i++) {
      expect(screen.getByText(`Question ${i} of ${SET_SIZE}`)).toBeInTheDocument()
      const buttons = screen
        .getAllByRole('button')
        .filter((b) => b.className.includes('quiz__option'))
      await userEvent.click(buttons[0])
      expect(screen.getByText(/Correct!|Not quite\./)).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /on JW.org/ })).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: /Next question|Finish set/ }))
    }

    expect(screen.getByRole('heading', { name: /Set complete/ })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Choose another practice' }))
    expect(screen.getByText(/Practice sets finished/)).toHaveTextContent('1')
  })
})

describe('Put It Into Words', () => {
  it('requires an explanation, then saves, edits and deletes an attempt', async () => {
    renderApp('/learn/put-it-into-words?topic=gods-name')
    expect(screen.getByText(/Does God have a personal name\?/)).toBeInTheDocument()
    expect(screen.getByText(/No saved attempts yet/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Save to My Attempts' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Write your explanation')

    await userEvent.type(
      screen.getByLabelText('3. Explain it in your own words'),
      'God has a name.',
    )
    await userEvent.click(screen.getByLabelText('I kept it short.'))
    await userEvent.click(screen.getByRole('button', { name: 'Save to My Attempts' }))
    expect(screen.getByText('Saved to My Attempts.')).toBeInTheDocument()
    expect(screen.getByText('God has a name.', { selector: 'p' })).toBeInTheDocument()
    expect(JSON.parse(window.localStorage.getItem('heartteach:explanation-attempts-v1')!)).toHaveLength(1)

    await userEvent.click(screen.getByRole('button', { name: 'Start over' }))
    expect(screen.getByLabelText('3. Explain it in your own words')).toHaveValue('')

    await userEvent.click(screen.getByRole('button', { name: 'Edit or retry' }))
    expect(screen.getByLabelText('3. Explain it in your own words')).toHaveValue('God has a name.')

    await userEvent.click(screen.getByRole('button', { name: /Delete attempt/ }))
    await userEvent.click(screen.getByRole('button', { name: 'Yes, delete' }))
    expect(screen.getByText(/No saved attempts yet/)).toBeInTheDocument()
  })

  it('shows a sample approach only when asked', async () => {
    renderApp('/learn/put-it-into-words?topic=gods-name')
    const toggle = screen.getByRole('button', { name: 'See a sample approach' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    expect(screen.getByText(/One example written by HeartTeach/)).toBeInTheDocument()
  })
})
