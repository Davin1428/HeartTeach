import { BookOpen, ChevronRight, Search } from 'lucide-react'
import { useId, useState } from 'react'
import { Link } from 'react-router'
import { LearnScreenFrame } from '../components/LearnScreenFrame'
import { SCRIPTURE_CONNECTIONS } from '../config/features'
import { CATEGORIES, searchTopics, type Category } from '../data/topics'

type Filter = Category | 'All'

export function ScriptureConnectionsScreen() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const searchId = useId()
  const results = searchTopics(query, filter)

  function clear() {
    setQuery('')
    setFilter('All')
  }

  return (
    <LearnScreenFrame feature={SCRIPTURE_CONNECTIONS}>
      <div className="search" role="search">
        <label htmlFor={searchId} className="visually-hidden">
          Search Bible topics
        </label>
        <Search aria-hidden="true" size={20} className="search__icon" />
        <input
          id={searchId}
          type="search"
          className="search__input"
          placeholder="Search a Bible subject (e.g., resurrection)"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="chips" role="group" aria-label="Filter by category">
        {(['All', ...CATEGORIES] as Filter[]).map((category) => (
          <button
            key={category}
            type="button"
            className="chip-button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category === 'All' ? 'All Topics' : category}
          </button>
        ))}
      </div>

      <section aria-labelledby="topics-heading" className="stack">
        <div className="section-title">
          <h2 id="topics-heading" className="card__heading">
            Bible Topics
          </h2>
          <p className="muted" aria-live="polite">
            {results.length === 1 ? '1 topic' : `${results.length} topics`}
          </p>
        </div>

        {results.length === 0 ? (
          <div className="card empty">
            <p>No topics match your search yet.</p>
            <button type="button" className="button button--secondary" onClick={clear}>
              Clear search
            </button>
          </div>
        ) : (
          <ul className="row-list">
            {results.map((topic) => (
              <li key={topic.id}>
                <Link className="topic-card" to={`${SCRIPTURE_CONNECTIONS.path}/${topic.id}`}>
                  <span className="topic-card__icon" aria-hidden="true">
                    <BookOpen size={22} />
                  </span>
                  <span className="topic-card__text">
                    <span className="topic-card__title">{topic.title}</span>
                    <span className="topic-card__summary">{topic.summary}</span>
                    <span className="topic-card__refs">
                      {topic.references.map((r) => r.scriptureReference).join('; ')}
                    </span>
                  </span>
                  <ChevronRight aria-hidden="true" size={22} className="topic-card__chevron" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </LearnScreenFrame>
  )
}
