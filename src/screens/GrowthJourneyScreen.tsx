import { Infinity as InfinityIcon, Sprout } from 'lucide-react'
import { FeatureScreen } from '../components/FeatureScreen'
import { GROWTH_JOURNEY } from '../config/features'

/**
 * Uses the approved headings from blueprint 4.7. There is no level, cap or
 * overall percentage anywhere on this screen, by design.
 */
export function GrowthJourneyScreen() {
  return (
    <FeatureScreen feature={GROWTH_JOURNEY}>
      <section className="card journey" aria-labelledby="journey-heading">
        <h2 id="journey-heading" className="card__heading">
          My Continuing Journey
        </h2>
        <p>
          Growing in knowledge, confidence and love for people is a journey without a finish
          line.
        </p>
        <span className="chip chip--green">
          <InfinityIcon aria-hidden="true" size={18} />
          Always Growing
        </span>
      </section>
      <section className="card room-to-grow" aria-labelledby="room-heading">
        <span className="room-to-grow__icon" aria-hidden="true">
          <Sprout size={28} />
        </span>
        <div>
          <h2 id="room-heading" className="card__heading">
            There Is Always Room to Grow
          </h2>
          <p>
            Set a goal, practice, reflect and keep going. HeartTeach never ranks you or compares
            you with anyone else.
          </p>
        </div>
      </section>
    </FeatureScreen>
  )
}
