import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import type { Feature } from '../config/features'

interface FeatureCardProps {
  feature: Feature
  /** "tile" is the colorful Home launch card; "row" is a wide list card. */
  variant?: 'tile' | 'row'
}

export function FeatureCard({ feature, variant = 'tile' }: FeatureCardProps) {
  const Icon = feature.icon
  return (
    <Link
      to={feature.path}
      className={`feature-card feature-card--${variant} tone-${feature.tone}`}
    >
      <span className="feature-card__icon" aria-hidden="true">
        <Icon size={variant === 'tile' ? 30 : 26} strokeWidth={2.2} />
      </span>
      <span className="feature-card__text">
        <span className="feature-card__title">{feature.title}</span>
        <span className="feature-card__tagline">{feature.tagline}</span>
      </span>
      <ChevronRight className="feature-card__chevron" aria-hidden="true" size={22} />
    </Link>
  )
}
