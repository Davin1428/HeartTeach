import type { ReactNode } from 'react'
import type { Feature } from '../config/features'
import { LearnSubNav } from './LearnSubNav'
import { ReviewNotice } from './ReviewNotice'
import { ScreenHeader } from './ScreenHeader'
import { isVerified } from '../data/sourceRegistry'
import { allTopicReferences } from '../data/topics'

interface LearnScreenFrameProps {
  feature: Feature
  children: ReactNode
}

/**
 * Layout for the working Learn tools: sub-navigation, header, and a review
 * notice while any scripture reference is still unchecked.
 */
export function LearnScreenFrame({ feature, children }: LearnScreenFrameProps) {
  return (
    <div className="screen">
      <LearnSubNav />
      <ScreenHeader feature={feature} />
      {!allTopicReferences().every(isVerified) && <ReviewNotice />}
      {children}
    </div>
  )
}
