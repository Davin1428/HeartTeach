import {
  BookOpen,
  Brain,
  House,
  MessagesSquare,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'

/** Color families from the theme tokens. */
export type Tone = 'navy' | 'blue' | 'green' | 'gold' | 'purple' | 'teal' | 'coral'

/** Which bottom-navigation tab a screen belongs to. */
export type NavSection = 'home' | 'learn' | 'ministry' | 'growth' | 'more'

export interface PlannedItem {
  title: string
  description: string
  /** Blueprint phase that will deliver this item. */
  phase: number
}

export interface Feature {
  id: string
  title: string
  /** Short label for compact places such as the Learn sub-navigation. */
  shortTitle: string
  path: string
  /** One-line description shown on launch cards. */
  tagline: string
  /** Longer intro shown at the top of the screen. */
  intro: string
  icon: LucideIcon
  tone: Tone
  section: NavSection
  planned: PlannedItem[]
}

/**
 * The seven destinations from blueprint section 3.
 * Taglines and intros are original HeartTeach interface copy.
 */
export const HOME: Feature = {
  id: 'home',
  title: 'Home',
  shortTitle: 'Home',
  path: '/',
  tagline: "Today's focus and quick launch",
  intro: 'Your daily focus, quick launch cards and a teaching challenge.',
  icon: House,
  tone: 'navy',
  section: 'home',
  planned: [],
}

export const CONVERSATION_STUDIO: Feature = {
  id: 'conversation-studio',
  title: 'Conversation Studio',
  shortTitle: 'Conversation',
  path: '/learn/conversation-studio',
  tagline: 'Practice real-life ministry conversations',
  intro: 'Practice real-life ministry conversations and build your confidence.',
  icon: MessagesSquare,
  tone: 'blue',
  section: 'learn',
  planned: [
    {
      title: 'Practice scenarios',
      description:
        'Choose a topic and difficulty, read what a fictional householder says, and reply in your own words.',
      phase: 3,
    },
    {
      title: 'Supportive feedback',
      description:
        'Gentle pointers on listening, empathy, good questions and using scriptures, then try again.',
      phase: 3,
    },
    {
      title: 'Respectful endings',
      description: 'Practice ending kindly when a person would rather not talk.',
      phase: 3,
    },
    {
      title: 'Private reflections',
      description: 'Save a short note about what you learned, kept on your device.',
      phase: 3,
    },
  ],
}

export const SCRIPTURE_CONNECTIONS: Feature = {
  id: 'scripture-connections',
  title: 'Scripture Connections',
  shortTitle: 'Connections',
  path: '/learn/scripture-connections',
  tagline: 'Explore Bible topics and key scriptures',
  intro: 'Explore Bible topics, find key scriptures and get practical teaching ideas.',
  icon: BookOpen,
  tone: 'green',
  section: 'learn',
  planned: [
    {
      title: 'Topic search and filters',
      description: 'Find a Bible subject quickly by name or category.',
      phase: 2,
    },
    {
      title: 'Topic cards',
      description:
        'Short original summaries with checked scripture references and direct links to JW.org.',
      phase: 2,
    },
    {
      title: 'Teaching ideas',
      description: 'A teaching aim and a conversation question for each topic.',
      phase: 2,
    },
  ],
}

export const SCRIPTURE_RECALL: Feature = {
  id: 'scripture-recall',
  title: 'Scripture Recall',
  shortTitle: 'Recall',
  path: '/learn/scripture-recall',
  tagline: 'Build your knowledge and confidence',
  intro: 'Build your knowledge of the Scriptures and be ready to use them in the ministry.',
  icon: Brain,
  tone: 'gold',
  section: 'learn',
  planned: [
    {
      title: 'Location and topic matching',
      description: 'Match a scripture to its topic, or a topic to the right scripture.',
      phase: 2,
    },
    {
      title: 'Review missed references',
      description: 'Come back to the ones you missed, with an "Open on JW.org" link.',
      phase: 2,
    },
    {
      title: 'Learning sets',
      description: 'Short practice sets. Progress counts sets you finished, nothing more.',
      phase: 2,
    },
  ],
}

export const PUT_IT_INTO_WORDS: Feature = {
  id: 'put-it-into-words',
  title: 'Put It Into Words',
  shortTitle: 'Into Words',
  path: '/learn/put-it-into-words',
  tagline: 'Practice explaining Bible teachings clearly',
  intro: 'Build your teaching ability by explaining Bible truths in a clear, warm and natural way.',
  icon: Target,
  tone: 'purple',
  section: 'learn',
  planned: [
    {
      title: 'Explain it your way',
      description:
        'Pick a checked scripture, type a simple explanation and add a kind follow-up question.',
      phase: 2,
    },
    {
      title: 'Optional timed practice',
      description: 'Try a 30 to 60 second explanation if you want to. It is never required.',
      phase: 2,
    },
    {
      title: 'Self-review checklist',
      description: 'A simple checklist to look over your own explanation, then edit or retry.',
      phase: 2,
    },
  ],
}

export const MINISTRY_SPACE: Feature = {
  id: 'ministry-space',
  title: 'My Ministry Space',
  shortTitle: 'My Ministry',
  path: '/ministry',
  tagline: 'Keep track of return visits and studies',
  intro: 'Organize your ministry, follow up on conversations and prepare Bible studies.',
  icon: Users,
  tone: 'teal',
  section: 'ministry',
  planned: [
    {
      title: 'Return visits',
      description:
        'An optional alias or initials, the topic, and your next step. No addresses or contact details.',
      phase: 4,
    },
    {
      title: 'Bible studies',
      description: 'Lesson number, a preparation checklist and the next appointment.',
      phase: 4,
    },
    {
      title: 'Notes, to-dos and reminders',
      description: 'Edit, delete or export them at any time.',
      phase: 4,
    },
  ],
}

export const GROWTH_JOURNEY: Feature = {
  id: 'growth-journey',
  title: 'My Growth Journey',
  shortTitle: 'Growth',
  path: '/growth',
  tagline: 'Set goals and keep growing',
  intro: 'Reflect on your experiences, set personal goals and keep growing as a Bible teacher.',
  icon: TrendingUp,
  tone: 'coral',
  section: 'growth',
  planned: [
    {
      title: 'Personal goals',
      description: 'Goals you choose and can renew whenever you like.',
      phase: 4,
    },
    {
      title: 'Reflections',
      description: 'Private notes about what you are learning.',
      phase: 4,
    },
    {
      title: 'Practiced topics and milestones',
      description: 'A record of effort and learning. Never a ranking or a score.',
      phase: 4,
    },
  ],
}

/** The six features shown as launch cards on Home, in mockup order. */
export const LAUNCH_FEATURES: Feature[] = [
  CONVERSATION_STUDIO,
  SCRIPTURE_CONNECTIONS,
  SCRIPTURE_RECALL,
  PUT_IT_INTO_WORDS,
  MINISTRY_SPACE,
  GROWTH_JOURNEY,
]

/** The four practice tools grouped under the Learn tab. */
export const LEARN_FEATURES: Feature[] = [
  CONVERSATION_STUDIO,
  SCRIPTURE_CONNECTIONS,
  SCRIPTURE_RECALL,
  PUT_IT_INTO_WORDS,
]

/** All seven destinations. */
export const ALL_DESTINATIONS: Feature[] = [HOME, ...LAUNCH_FEATURES]
