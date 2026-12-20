import { GraduationCap } from 'lucide-react'
import { FeatureCard } from '../components/FeatureCard'
import { LEARN_FEATURES } from '../config/features'

export function LearnScreen() {
  return (
    <div className="screen">
      <div className="screen-header tone-navy">
        <span className="screen-header__icon" aria-hidden="true">
          <GraduationCap size={34} strokeWidth={2.2} />
        </span>
        <div>
          <h1 tabIndex={-1}>Learn</h1>
          <p className="screen-header__intro">
            Four ways to practice: conversations, scriptures, recall and explaining in your own
            words.
          </p>
        </div>
      </div>
      <ul className="row-list">
        {LEARN_FEATURES.map((feature) => (
          <li key={feature.id}>
            <FeatureCard feature={feature} variant="row" />
          </li>
        ))}
      </ul>
    </div>
  )
}
