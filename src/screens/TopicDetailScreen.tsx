import { ArrowRight, MessageCircleQuestion, Target } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { LearnSubNav } from '../components/LearnSubNav'
import { ReviewNotice } from '../components/ReviewNotice'
import { SourceLink } from '../components/SourceLink'
import { PUT_IT_INTO_WORDS, SCRIPTURE_CONNECTIONS } from '../config/features'
import { isVerified } from '../data/sourceRegistry'
import { getTopic } from '../data/topics'

export function TopicDetailScreen() {
  const { topicId } = useParams()
  const topic = getTopic(topicId)

  if (!topic) {
    return (
      <div className="screen">
        <section className="card">
          <h1 tabIndex={-1}>Topic not found</h1>
          <p>That topic isn&rsquo;t in HeartTeach yet.</p>
          <Link className="button button--primary" to={SCRIPTURE_CONNECTIONS.path}>
            See all topics
          </Link>
        </section>
      </div>
    )
  }

  const next = getTopic(topic.nextTopicId)

  return (
    <div className="screen">
      <LearnSubNav />
      <header className="topic-header">
        <span className="chip chip--green">{topic.category}</span>
        <h1 tabIndex={-1}>{topic.title}</h1>
        <p className="topic-header__question">{topic.question}</p>
      </header>

      {!topic.references.every(isVerified) && <ReviewNotice />}

      <section className="card" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="card__heading">
          In short
        </h2>
        <p>{topic.summary}</p>
        <p className="muted">Summary written in HeartTeach&rsquo;s own words.</p>
      </section>

      <section className="card" aria-labelledby="refs-heading">
        <h2 id="refs-heading" className="card__heading">
          Key scriptures
        </h2>
        <p className="muted">Read each one in the Bible, on JW.org or in JW Library.</p>
        <ul className="ref-list">
          {topic.references.map((ref) => (
            <li key={ref.id} className="ref-list__item">
              <div>
                <h3 className="ref-list__ref">{ref.scriptureReference}</h3>
                <p className="ref-list__note">{ref.claimSummary}</p>
              </div>
              <SourceLink source={ref} hideBadge>
                Open on JW.org
              </SourceLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="card teaching" aria-labelledby="aim-heading">
        <h2 id="aim-heading" className="card__heading teaching__heading">
          <Target aria-hidden="true" size={22} />
          Teaching aim
        </h2>
        <p>{topic.teachingAim}</p>
        <h2 className="card__heading teaching__heading">
          <MessageCircleQuestion aria-hidden="true" size={22} />
          A question you could ask
        </h2>
        <p>&ldquo;{topic.conversationQuestion}&rdquo;</p>
      </section>

      <div className="actions">
        <Link
          className="button button--primary"
          to={`${PUT_IT_INTO_WORDS.path}?topic=${topic.id}`}
        >
          Practice explaining this
        </Link>
        {next && (
          <Link className="button button--secondary" to={`${SCRIPTURE_CONNECTIONS.path}/${next.id}`}>
            Next: {next.title}
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        )}
      </div>

      <p className="muted review-meta">
        {topic.references.every(isVerified)
          ? `Scriptures checked on JW.org on ${topic.references[0].checkedOn}`
          : 'Scriptures not yet checked on JW.org'}
      </p>
    </div>
  )
}
