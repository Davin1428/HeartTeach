import { Lock } from 'lucide-react'
import { FeatureScreen } from '../components/FeatureScreen'
import { MINISTRY_SPACE } from '../config/features'

export function MinistrySpaceScreen() {
  return (
    <FeatureScreen feature={MINISTRY_SPACE}>
      <section className="card privacy" aria-labelledby="privacy-heading">
        <span className="privacy__icon" aria-hidden="true">
          <Lock size={24} />
        </span>
        <div>
          <h2 id="privacy-heading" className="card__heading">
            Private by design
          </h2>
          <p>
            Your ministry records will stay on this device only. HeartTeach will not ask for
            addresses or contact details, and your records will never be shared, sent to
            analytics or shown to anyone else.
          </p>
          <p className="muted">Nothing is saved on this screen yet.</p>
        </div>
      </section>
    </FeatureScreen>
  )
}
