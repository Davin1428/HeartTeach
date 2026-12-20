import { SOURCE_REGISTRY, type SourceEntry } from './sourceRegistry'

/**
 * Home screen content. All wording here is original HeartTeach copy.
 * It is not, and must never be presented as, an official daily text.
 */

export interface TodaysFocus {
  heading: string
  message: string
  dailyThought: SourceEntry
}

export const TODAYS_FOCUS: TodaysFocus = {
  heading: "Today's Focus",
  message: 'Make meaningful conversations and share a Bible hope.',
  dailyThought: SOURCE_REGISTRY['psalm-37-29'],
}

/**
 * Teaching challenges are original practice prompts (questions only, no
 * doctrinal claims). One is chosen per day so the card rotates.
 */
export const TEACHING_CHALLENGES: string[] = [
  "How would you explain the Bible's promise of a clean, peaceful earth?",
  'How could you start a kind conversation with someone who has lost a loved one?',
  'What question could you ask to learn what a person hopes for the future?',
  'How would you explain in one or two sentences why you trust the Bible?',
]

/** Picks a challenge by day of the year, so it changes daily but not on refresh. */
export function challengeForDate(date: Date, challenges: string[] = TEACHING_CHALLENGES): string {
  const startOfYear = Date.UTC(date.getFullYear(), 0, 0)
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const dayOfYear = Math.floor((today - startOfYear) / 86_400_000)
  return challenges[dayOfYear % challenges.length]
}

export const OFFICIAL_RESOURCE = SOURCE_REGISTRY['love-people-make-disciples']
export const OFFICIAL_RESOURCE_TITLE = 'Love People—Make Disciples'
