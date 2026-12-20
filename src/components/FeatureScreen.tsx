import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Feature } from '../config/features'
import { ComingLater } from './ComingLater'
import { LearnSubNav } from './LearnSubNav'
import { ScreenHeader } from './ScreenHeader'

interface FeatureScreenProps {
  feature: Feature
  /** Extra screen-specific content, shown above the "What's coming" list. */
  children?: ReactNode
}

/** Shared layout for the Phase 1 placeholder screens. */
export function FeatureScreen({ feature, children }: FeatureScreenProps) {
  const firstPhase = Math.min(...feature.planned.map((item) => item.phase))
  return (
    <div className="screen">
      {feature.section === 'learn' && <LearnSubNav />}
      <ScreenHeader feature={feature} />
      <p className="notice" role="note">
        <Info aria-hidden="true" size={20} />
        <span>
          This screen is a preview. Its tools are planned for Phase {firstPhase}.
        </span>
      </p>
      {children}
      <ComingLater items={feature.planned} />
    </div>
  )
}
