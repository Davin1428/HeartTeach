import { Ellipsis } from 'lucide-react'
import { Disclaimer } from '../components/Disclaimer'
import { SourceLink } from '../components/SourceLink'
import { SOURCE_REGISTRY } from '../data/sourceRegistry'
import { OFFICIAL_RESOURCE_TITLE } from '../data/todaysFocus'

export function MoreScreen() {
  return (
    <div className="screen">
      <div className="screen-header tone-navy">
        <span className="screen-header__icon" aria-hidden="true">
          <Ellipsis size={34} strokeWidth={2.2} />
        </span>
        <div>
          <h1 tabIndex={-1}>More</h1>
          <p className="screen-header__intro">About HeartTeach, privacy and official resources.</p>
        </div>
      </div>

      <section className="card" aria-labelledby="about-heading">
        <h2 id="about-heading" className="card__heading">
          About HeartTeach
        </h2>
        <p>
          HeartTeach helps you practice warm conversations, use scriptures with confidence and
          explain Bible teachings clearly. It is free, and there are no rankings, scores or
          pressure.
        </p>
        <Disclaimer />
      </section>

      <section className="card" aria-labelledby="privacy-more-heading">
        <h2 id="privacy-more-heading" className="card__heading">
          Your privacy
        </h2>
        <p>
          This version saves nothing about you. There are no accounts, no analytics and no
          advertising. When personal tools arrive, your records will stay on your own device.
        </p>
      </section>

      <section className="card" aria-labelledby="official-heading">
        <h2 id="official-heading" className="card__heading">
          Official resources
        </h2>
        <ul className="link-list">
          <li>
            <SourceLink source={SOURCE_REGISTRY['love-people-make-disciples']}>
              {OFFICIAL_RESOURCE_TITLE}
            </SourceLink>
          </li>
        </ul>
      </section>

      <p className="muted version">HeartTeach version 0.1 (Phase 1 preview)</p>
    </div>
  )
}
