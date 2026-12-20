import type { Feature } from '../config/features'

interface ScreenHeaderProps {
  feature: Feature
}

export function ScreenHeader({ feature }: ScreenHeaderProps) {
  const Icon = feature.icon
  return (
    <div className={`screen-header tone-${feature.tone}`}>
      <span className="screen-header__icon" aria-hidden="true">
        <Icon size={34} strokeWidth={2.2} />
      </span>
      <div>
        <h1 tabIndex={-1}>{feature.title}</h1>
        <p className="screen-header__intro">{feature.intro}</p>
      </div>
    </div>
  )
}
