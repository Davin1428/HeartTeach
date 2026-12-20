import { ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { isVerified, type SourceEntry } from '../data/sourceRegistry'

interface SourceLinkProps {
  source: SourceEntry
  /** Visible link text. */
  children: ReactNode
  className?: string
  /** Hide the per-link badge when the screen already shows a review notice. */
  hideBadge?: boolean
}

/**
 * A link to an official page on JW.org. Opens in a new tab. If the registry
 * entry has not been checked yet, a "Pending review" label is shown beside it.
 * Renders nothing if the entry has no URL.
 */
export function SourceLink({ source, children, className, hideBadge = false }: SourceLinkProps) {
  if (!source.jwOrgUrl) return null
  return (
    <span className="source-link-wrap">
      <a
        className={className ? `source-link ${className}` : 'source-link'}
        href={source.jwOrgUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <ExternalLink aria-hidden="true" size={16} />
        <span className="visually-hidden"> (opens JW.org in a new tab)</span>
      </a>
      {!hideBadge && !isVerified(source) && <PendingReviewBadge />}
    </span>
  )
}

export function PendingReviewBadge() {
  return (
    <span className="badge badge--pending" title="This item has not been checked against JW.org yet">
      Pending review
    </span>
  )
}
