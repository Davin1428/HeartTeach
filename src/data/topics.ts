import { CHECKED_BY_DAVIN_2026_12_20 as CHECKED, scriptureEntry } from './scripture'
import type { ReviewStatus, SourceEntry } from './sourceRegistry'

/**
 * Bible topics for Scripture Connections, Scripture Recall and Put It Into
 * Words (blueprint 4.3 to 4.5).
 *
 * Every summary, teaching aim, question and sample approach is ORIGINAL
 * HeartTeach wording. No Bible text or publication text is copied here.
 * Scripture references and links: checked by Davin on 2026-12-20.
 * Topic wording (summaries, aims, sample approaches) is still "pending" review.
 */

export const CATEGORIES = [
  'The Future',
  'God & Jesus',
  'Hope & Comfort',
  'The Bible',
  'Family Life',
] as const

export type Category = (typeof CATEGORIES)[number]

export interface Topic {
  id: string
  title: string
  /** The question a person might ask about this topic. */
  question: string
  category: Category
  /** Short original summary (one or two sentences). */
  summary: string
  /** The first reference is the main one used in Scripture Recall. */
  references: SourceEntry[]
  teachingAim: string
  conversationQuestion: string
  /** An original example of a simple, warm explanation. Wording approved by Davin on 2026-12-20. */
  sampleApproach: string
  nextTopicId: string
  reviewStatus: ReviewStatus
  /** ISO date of the last editorial review, or null. */
  reviewedOn: string | null
}

export const TOPICS: Topic[] = [
  {
    id: 'clean-peaceful-earth',
    title: 'A Clean, Peaceful Earth',
    question: 'What future does the Bible promise for the earth?',
    category: 'The Future',
    summary:
      'The Bible promises that the earth will become a peaceful home where good people live forever, free from sickness, pain and death.',
    references: [
      scriptureEntry('psalms', 37, '29', 'The righteous will live on the earth forever.', CHECKED),
      scriptureEntry('isaiah', 35, '5, 6', 'Disabilities will be healed.', CHECKED),
      scriptureEntry('revelation', 21, '3, 4', 'Death, mourning and pain will be gone.', CHECKED),
    ],
    teachingAim: 'Help the person see that the Bible gives a real, hopeful future for the earth.',
    conversationQuestion: 'If you could change one thing about the world, what would it be?',
    sampleApproach:
      'Many people feel worried about the future. I find it comforting that the Bible says good people will live on the earth forever. It even says that pain and death will be gone. What do you think a world like that would be like?',
    nextTopicId: 'resurrection',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'resurrection',
    title: 'The Resurrection',
    question: 'Is there hope for loved ones who have died?',
    category: 'The Future',
    summary:
      'Jesus promised that many who have died will be brought back to life, with the opportunity to live on earth.',
    references: [
      scriptureEntry('john', 5, '28, 29', 'Those in the memorial tombs will come out.', CHECKED),
      scriptureEntry('acts', 24, '15', 'There will be a resurrection of righteous and unrighteous.', CHECKED),
    ],
    teachingAim: 'Comfort the person with the Bible’s promise that the dead will live again.',
    conversationQuestion: 'Have you ever wondered whether you will see a loved one again?',
    sampleApproach:
      'Losing someone we love really hurts. Jesus promised that people who have died will hear his voice and come back to life. That means we can hope to see our loved ones again, here on earth. Would that hope be a comfort to you?',
    nextTopicId: 'gods-kingdom',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'gods-kingdom',
    title: 'God’s Kingdom',
    question: 'What is God’s Kingdom?',
    category: 'God & Jesus',
    summary:
      'God’s Kingdom is a real government in heaven, with Jesus as King. It will replace human governments and make sure God’s will is done on earth.',
    references: [
      scriptureEntry('daniel', 2, '44', 'God’s Kingdom will replace all other kingdoms.', CHECKED),
      scriptureEntry('matthew', 6, '9, 10', 'Jesus taught us to pray for the Kingdom to come.', CHECKED),
      scriptureEntry('revelation', 11, '15', 'The Kingdom of the world becomes the Kingdom of God and his Christ.', CHECKED),
    ],
    teachingAim: 'Show that God’s Kingdom is a real government that will solve mankind’s problems.',
    conversationQuestion: 'Do you think any human government could ever solve all our problems?',
    sampleApproach:
      'Many people pray, "Let your Kingdom come," but have you ever wondered what that Kingdom is? The Bible shows it is a real government from God, ruled by Jesus. It will do what no human government can do. What problem would you most like it to solve?',
    nextTopicId: 'why-suffering',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'why-suffering',
    title: 'Why There Is So Much Suffering',
    question: 'If God is loving, why is there so much suffering?',
    category: 'Hope & Comfort',
    summary:
      'Suffering is not caused by God. The Bible explains that the world is under the influence of the Devil, and it gives the hope that God will end suffering.',
    references: [
      scriptureEntry('james', 1, '13', 'God does not try anyone with evil things.', CHECKED),
      scriptureEntry('1-john', 5, '19', 'The whole world lies in the power of the wicked one.', CHECKED),
      scriptureEntry('isaiah', 65, '17', 'Former painful things will not be remembered.', CHECKED),
    ],
    teachingAim: 'Help the person see that God is not to blame for suffering and that he will end it.',
    conversationQuestion: 'Have you ever felt that God was to blame when something bad happened?',
    sampleApproach:
      'That is a question many sincere people ask. The Bible says that God never tries anyone with bad things. It also explains why the world is in such trouble, and it promises that one day painful memories will fade away. Would you like to see what it says?',
    nextTopicId: 'gods-name',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'gods-name',
    title: 'God’s Name',
    question: 'Does God have a personal name?',
    category: 'God & Jesus',
    summary: 'The Bible shows that God has a personal name, Jehovah, and he wants us to know it.',
    references: [scriptureEntry('psalms', 83, '18', 'God’s name is Jehovah.', CHECKED)],
    teachingAim: 'Help the person learn God’s name and feel closer to him.',
    conversationQuestion: 'Do you think knowing someone’s name helps you feel closer to them?',
    sampleApproach:
      'When we learn someone’s name, we start to get to know them as a person. The Bible tells us God’s personal name: Jehovah. Knowing it can help us feel closer to him. Have you seen God’s name in the Bible before?',
    nextTopicId: 'condition-of-the-dead',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'condition-of-the-dead',
    title: 'What Happens When We Die',
    question: 'What happens to us when we die?',
    category: 'Hope & Comfort',
    summary:
      'The Bible compares death to a deep sleep. The dead are not aware of anything, so they are not suffering.',
    references: [
      scriptureEntry('ecclesiastes', 9, '5', 'The dead are conscious of nothing.', CHECKED),
      scriptureEntry('psalms', 146, '4', 'At death, a person’s thoughts perish.', CHECKED),
    ],
    teachingAim: 'Comfort the person by showing that the dead are not suffering.',
    conversationQuestion: 'Have you ever worried about whether loved ones who died are suffering?',
    sampleApproach:
      'Many people are taught different things about death, and it can be confusing. The Bible gives a clear and comforting answer: the dead are not aware of anything. They are not in pain. Does it help to know that?',
    nextTopicId: 'ransom',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'ransom',
    title: 'Why Jesus Died',
    question: 'Why did Jesus have to die?',
    category: 'God & Jesus',
    summary:
      'Jesus gave his life as a ransom, so that people who put faith in him can have everlasting life.',
    references: [
      scriptureEntry('matthew', 20, '28', 'Jesus came to give his life as a ransom.', CHECKED),
      scriptureEntry('john', 3, '16', 'God loved the world so much that he gave his Son.', CHECKED),
    ],
    teachingAim: 'Help the person appreciate the love God and Jesus showed through the ransom.',
    conversationQuestion: 'What does it tell you about someone if they give their life for others?',
    sampleApproach:
      'Jesus said he came to give his life as a ransom for many. Because of that, people who have faith in him can live forever. It shows how much God and Jesus love us. How does that make you feel about them?',
    nextTopicId: 'trust-the-bible',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'trust-the-bible',
    title: 'Can We Trust the Bible?',
    question: 'Why can we trust the Bible?',
    category: 'The Bible',
    summary:
      'The Bible says it is inspired by God. Its practical wisdom and its accuracy, even on scientific matters, help many people trust it.',
    references: [
      scriptureEntry('2-timothy', 3, '16, 17', 'All Scripture is inspired of God and beneficial.', CHECKED),
      scriptureEntry('job', 26, '7', 'The earth hangs upon nothing.', CHECKED),
    ],
    teachingAim: 'Give the person a reason to look into the Bible for themselves.',
    conversationQuestion: 'What would make you trust a book that gives advice for life?',
    sampleApproach:
      'Thousands of years ago, the Bible described the earth as hanging upon nothing. That was long before people could see it from space. The Bible also says it is inspired by God. What do you think about that?',
    nextTopicId: 'happy-family',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
  {
    id: 'happy-family',
    title: 'A Happy Family Life',
    question: 'How can families be happy?',
    category: 'Family Life',
    summary:
      'The Bible gives practical advice that helps husbands, wives and children show love and respect and forgive one another.',
    references: [
      scriptureEntry('ephesians', 5, '33', 'Husbands should love their wives; wives should respect their husbands.', CHECKED),
      scriptureEntry('colossians', 3, '13', 'Keep forgiving one another.', CHECKED),
    ],
    teachingAim: 'Show that the Bible has practical advice that really helps families.',
    conversationQuestion: 'What do you think is the most important thing for a happy family?',
    sampleApproach:
      'Every family has its challenges. The Bible gives simple advice: love and respect each other, and keep on forgiving. When families do that, home becomes a happier place. Which of those do you think is hardest?',
    nextTopicId: 'clean-peaceful-earth',
    reviewStatus: 'pending',
    reviewedOn: null,
  },
]

export function getTopic(id: string | undefined): Topic | undefined {
  return TOPICS.find((topic) => topic.id === id)
}

/** Case-insensitive search across title, question, summary, category and references. */
export function searchTopics(query: string, category: Category | 'All' = 'All'): Topic[] {
  const q = query.trim().toLowerCase()
  return TOPICS.filter((topic) => {
    if (category !== 'All' && topic.category !== category) return false
    if (!q) return true
    const haystack = [
      topic.title,
      topic.question,
      topic.summary,
      topic.category,
      ...topic.references.map((r) => r.scriptureReference),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}

/** Every scripture reference used in topics, for the review checklist. */
export function allTopicReferences(): SourceEntry[] {
  return TOPICS.flatMap((topic) => topic.references)
}
