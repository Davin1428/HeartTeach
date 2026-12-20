import { Clock } from 'lucide-react'
import type { PlannedItem } from '../config/features'

interface ComingLaterProps {
  items: PlannedItem[]
  heading?: string
}

/**
 * Lists planned tools with an explicit "Coming later" state, so nothing on a
 * placeholder screen pretends to work (blueprint section 9).
 */
export function ComingLater({ items, heading = "What's coming" }: ComingLaterProps) {
  return (
    <section className="card" aria-labelledby="coming-later-heading">
      <h2 id="coming-later-heading" className="card__heading">
        {heading}
      </h2>
      <ul className="planned-list">
        {items.map((item) => (
          <li key={item.title} className="planned-list__item">
            <div>
              <h3 className="planned-list__title">{item.title}</h3>
              <p className="planned-list__desc">{item.description}</p>
            </div>
            <span className="badge badge--later">
              <Clock aria-hidden="true" size={14} />
              Coming later · Phase {item.phase}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
