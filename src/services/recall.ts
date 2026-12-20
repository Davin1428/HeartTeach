import type { Topic } from '../data/topics'

export type RecallMode = 'topic-to-reference' | 'reference-to-topic'

export interface RecallOption {
  /** Topic id the option belongs to. */
  id: string
  label: string
}

export interface RecallQuestion {
  topic: Topic
  mode: RecallMode
  prompt: string
  options: RecallOption[]
  correctId: string
}

export const SET_SIZE = 5
const OPTION_COUNT = 4

type Random = () => number

export function shuffle<T>(items: T[], random: Random = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function optionFor(topic: Topic, mode: RecallMode): RecallOption {
  return {
    id: topic.id,
    label: mode === 'topic-to-reference' ? topic.references[0].scriptureReference : topic.title,
  }
}

/**
 * Builds one practice set. Each question uses a topic's main (first)
 * reference. Wrong options come from other topics.
 *
 * @param focusTopics topics to ask about (for example, missed ones); defaults to all
 */
export function buildRecallSet(
  allTopics: Topic[],
  mode: RecallMode,
  random: Random = Math.random,
  focusTopics: Topic[] = allTopics,
): RecallQuestion[] {
  const asked = shuffle(focusTopics, random).slice(0, SET_SIZE)
  return asked.map((topic) => {
    const others = shuffle(
      allTopics.filter((t) => t.id !== topic.id),
      random,
    ).slice(0, OPTION_COUNT - 1)
    const options = shuffle([topic, ...others], random).map((t) => optionFor(t, mode))
    const prompt =
      mode === 'topic-to-reference'
        ? `Which scripture fits this topic: “${topic.question}”`
        : `Which topic does ${topic.references[0].scriptureReference} support?`
    return { topic, mode, prompt, options, correctId: topic.id }
  })
}
