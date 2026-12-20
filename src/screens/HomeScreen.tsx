import { ArrowRight, BookOpen, CalendarCheck, Sprout } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import heroUrl from '../assets/home-hero.webp'
import logoUrl from '../assets/heartteach-logo.webp'
import { Disclaimer } from '../components/Disclaimer'
import { FeatureCard } from '../components/FeatureCard'
import { PendingReviewBadge, SourceLink } from '../components/SourceLink'
import { LAUNCH_FEATURES, PUT_IT_INTO_WORDS } from '../config/features'
import { isVerified } from '../data/sourceRegistry'
import {
  OFFICIAL_RESOURCE,
  OFFICIAL_RESOURCE_TITLE,
  TODAYS_FOCUS,
  challengeForDate,
} from '../data/todaysFocus'

export function HomeScreen() {
  // Chosen once when Home opens, so it stays the same while you are on the page.
  const [challenge] = useState(() => challengeForDate(new Date()))
  const { dailyThought } = TODAYS_FOCUS

  return (
    <div className="screen screen--home">
      <section className="hero" aria-labelledby="home-title">
        <h1 id="home-title" tabIndex={-1} className="hero__logo">
          <img
            src={logoUrl}
            alt="HeartTeach. Learn, practice, teach from the heart."
            width={640}
            height={624}
          />
        </h1>
        <img
          className="hero__art"
          src={heroUrl}
          alt="Illustration: a smiling couple with a Bible and a tablet talk with a man at his front door. The neighborhood gently changes into a peaceful park with a family, a lion, a lake and a waterfall."
          width={1024}
          height={315}
        />
      </section>

      <section className="focus card" aria-labelledby="focus-heading">
        <div className="focus__main">
          <span className="focus__icon" aria-hidden="true">
            <BookOpen size={28} />
          </span>
          <div>
            <h2 id="focus-heading" className="card__heading">
              {TODAYS_FOCUS.heading}
            </h2>
            <p className="focus__message">{TODAYS_FOCUS.message}</p>
          </div>
        </div>
        <div className="focus__thought">
          <h3 className="focus__thought-heading">
            <Sprout aria-hidden="true" size={18} />
            Daily Thought
          </h3>
          {isVerified(dailyThought) ? (
            <SourceLink source={dailyThought} className="pill">
              {dailyThought.scriptureReference}
            </SourceLink>
          ) : (
            <p className="focus__ref">
              <span className="pill pill--static">{dailyThought.scriptureReference}</span>
              <PendingReviewBadge />
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="launch-heading">
        <h2 id="launch-heading" className="visually-hidden">
          Practice and planning tools
        </h2>
        <ul className="launch-grid">
          {LAUNCH_FEATURES.map((feature) => (
            <li key={feature.id}>
              <FeatureCard feature={feature} />
            </li>
          ))}
        </ul>
      </section>

      <section className="challenge card" aria-labelledby="challenge-heading">
        <span className="challenge__icon" aria-hidden="true">
          <CalendarCheck size={30} />
        </span>
        <div className="challenge__body">
          <h2 id="challenge-heading" className="card__heading">
            Today&rsquo;s Teaching Challenge
          </h2>
          <p>{challenge}</p>
        </div>
        <Link className="button button--primary" to={PUT_IT_INTO_WORDS.path}>
          Try It Now
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </section>

      <section className="card resource" aria-labelledby="resource-heading">
        <h2 id="resource-heading" className="card__heading">
          Official resource
        </h2>
        <p>Read and study the official brochure on JW.org.</p>
        <SourceLink source={OFFICIAL_RESOURCE}>{OFFICIAL_RESOURCE_TITLE}</SourceLink>
      </section>

      <Disclaimer compact />
    </div>
  )
}
