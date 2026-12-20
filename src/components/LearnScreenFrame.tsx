import type { ReactNode } from 'react'
import type { Feature } from '../config/features'
import { LearnSubNav } from './LearnSubNav'
import { ReviewNotice } from './ReviewNotice'
import { ScreenHeader } from './ScreenHeader'

interface LearnScreenFrameProps {
  feature: Feature
  children: ReactNode
}

/** Layout for the working Learn tools: sub-navigation, header, review notice. */
export function LearnScreenFrame({ feature, children }: LearnScreenFrameProps) {
  return (
    <div className="screen">
      <LearnSubNav />
      <ScreenHeader feature={feature} />
      <ReviewNotice />
      {children}
    </div>
  )
}
