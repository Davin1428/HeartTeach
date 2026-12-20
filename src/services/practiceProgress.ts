import { readJson, writeJson } from './localStore'

/**
 * Practice progress, saved on this device only. It counts finished practice
 * sets, never "mastery" or spiritual standing (blueprint 4.4 and 4.7).
 */

const RECALL_KEY = 'recall-progress-v1'

export interface RecallProgress {
  setsCompleted: number
  /** Topic ids answered wrong most recently, for "Review missed". */
  missedTopicIds: string[]
}

export function loadRecallProgress(): RecallProgress {
  const value = readJson<RecallProgress>(RECALL_KEY, { setsCompleted: 0, missedTopicIds: [] })
  return {
    setsCompleted: Number.isFinite(value.setsCompleted) ? value.setsCompleted : 0,
    missedTopicIds: Array.isArray(value.missedTopicIds) ? value.missedTopicIds : [],
  }
}

export function saveRecallProgress(progress: RecallProgress): void {
  writeJson(RECALL_KEY, progress)
}

const ATTEMPTS_KEY = 'explanation-attempts-v1'

/** A saved "Put It Into Words" practice. Private, on this device only. */
export interface ExplanationAttempt {
  id: string
  topicId: string
  referenceId: string
  explanation: string
  followUpQuestion: string
  /** Labels of the self-review checklist items the user ticked. */
  checked: string[]
  savedAt: string
}

export function loadAttempts(): ExplanationAttempt[] {
  const value = readJson<ExplanationAttempt[]>(ATTEMPTS_KEY, [])
  return Array.isArray(value) ? value : []
}

export function saveAttempts(attempts: ExplanationAttempt[]): void {
  writeJson(ATTEMPTS_KEY, attempts)
}
