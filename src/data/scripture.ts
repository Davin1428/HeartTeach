import type { SourceEntry } from './sourceRegistry'

/**
 * Bible books used by HeartTeach, with the URL name ("slug") JW.org uses for
 * each book in its online Bible. Add a book here before using it in a topic.
 */
export const BOOKS = {
  genesis: { name: 'Genesis', slug: 'genesis' },
  job: { name: 'Job', slug: 'job' },
  psalms: { name: 'Psalm', slug: 'psalms' },
  proverbs: { name: 'Proverbs', slug: 'proverbs' },
  ecclesiastes: { name: 'Ecclesiastes', slug: 'ecclesiastes' },
  isaiah: { name: 'Isaiah', slug: 'isaiah' },
  daniel: { name: 'Daniel', slug: 'daniel' },
  matthew: { name: 'Matthew', slug: 'matthew' },
  john: { name: 'John', slug: 'john' },
  acts: { name: 'Acts', slug: 'acts' },
  romans: { name: 'Romans', slug: 'romans' },
  ephesians: { name: 'Ephesians', slug: 'ephesians' },
  colossians: { name: 'Colossians', slug: 'colossians' },
  '2-timothy': { name: '2 Timothy', slug: '2-timothy' },
  james: { name: 'James', slug: 'james' },
  '1-john': { name: '1 John', slug: '1-john' },
  revelation: { name: 'Revelation', slug: 'revelation' },
} as const

export type BookId = keyof typeof BOOKS

/**
 * Link to a Bible chapter in the online Bible on JW.org.
 *
 * Davin confirmed on 2026-12-20 that these links open the right chapters.
 * If JW.org ever changes its addresses, fix the pattern here and every link updates.
 */
export function jwOrgChapterUrl(book: BookId, chapter: number): string {
  return `https://www.jw.org/en/library/bible/nwt/books/${BOOKS[book].slug}/${chapter}/`
}

/**
 * Builds a registry entry for a scripture reference, for example
 * scriptureEntry('psalms', 37, '29', 'The righteous will live on the earth')
 * gives "Psalm 37:29". Entries are "pending" unless a review (who checked it
 * and when) is passed in.
 */
export interface Review {
  checkedOn: string
  checkedBy: string
}

/** Davin checked every Phase 2 reference and link on JW.org on this date. */
export const CHECKED_BY_DAVIN_2026_12_20: Review = { checkedOn: '2026-12-20', checkedBy: 'Davin' }

export function scriptureEntry(
  book: BookId,
  chapter: number,
  verses: string,
  claimSummary: string,
  review?: Review,
): SourceEntry {
  const reference = `${BOOKS[book].name} ${chapter}:${verses}`
  return {
    id: `${book}-${chapter}-${verses}`.replace(/[^a-z0-9-]/gi, '-').toLowerCase(),
    claimSummary,
    scriptureReference: reference,
    jwOrgUrl: jwOrgChapterUrl(book, chapter),
    checkedOn: review?.checkedOn ?? null,
    checkedBy: review?.checkedBy ?? null,
    reviewStatus: review ? 'verified' : 'pending',
  }
}
