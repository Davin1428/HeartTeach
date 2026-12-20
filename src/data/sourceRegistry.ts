/**
 * Editorial source registry (blueprint section 5).
 *
 * Every scripture reference or official link shown in HeartTeach must have an
 * entry here. Only entries with reviewStatus "verified" may be shown as
 * checked facts. Anything else must be shown with a "Pending review" label,
 * or hidden.
 *
 * Do not copy publication text or Bible text into this file. Store only the
 * reference and a link to the official page.
 */

export type ReviewStatus = 'verified' | 'pending' | 'needs-changes'

export interface SourceEntry {
  id: string
  /** Original one-line summary of what this source is used for. */
  claimSummary: string
  /** Scripture reference, for example "Psalm 37:29". Empty for general links. */
  scriptureReference: string
  /** Official page on JW.org. Empty until someone has checked the exact URL. */
  jwOrgUrl: string
  /** ISO date when the entry was last checked, or null if never checked. */
  checkedOn: string | null
  checkedBy: string | null
  reviewStatus: ReviewStatus
}

export const SOURCE_REGISTRY: Record<string, SourceEntry> = {
  'love-people-make-disciples': {
    id: 'love-people-make-disciples',
    claimSummary: 'Official brochure about conversations and making disciples.',
    scriptureReference: '',
    // URL supplied in blueprint Appendix B. Davin should open it once to confirm.
    jwOrgUrl: 'https://www.jw.org/en/library/brochures/love-people-make-disciples/',
    checkedOn: null,
    checkedBy: null,
    reviewStatus: 'pending',
  },
  'psalm-37-29': {
    id: 'psalm-37-29',
    claimSummary: 'Sample "Daily Thought" reference from the approved Home mockup.',
    scriptureReference: 'Psalm 37:29',
    // Left empty on purpose: the exact JW.org verse link has not been checked yet.
    jwOrgUrl: '',
    checkedOn: null,
    checkedBy: null,
    reviewStatus: 'pending',
  },
}

export function isVerified(entry: SourceEntry | undefined): boolean {
  return entry?.reviewStatus === 'verified' && entry.jwOrgUrl !== ''
}
