import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import { LearnScreenFrame } from '../components/LearnScreenFrame'
import { SourceLink } from '../components/SourceLink'
import { SCRIPTURE_RECALL } from '../config/features'
import { TOPICS, getTopic, type Topic } from '../data/topics'
import { isPersistent } from '../services/localStore'
import {
  loadRecallProgress,
  saveRecallProgress,
  type RecallProgress,
} from '../services/practiceProgress'
import { buildRecallSet, type RecallMode, type RecallQuestion } from '../services/recall'

type Phase =
  | { kind: 'menu' }
  | { kind: 'playing'; questions: RecallQuestion[]; index: number; answers: string[] }
  | { kind: 'done'; questions: RecallQuestion[]; answers: string[] }

const MODES: { mode: RecallMode; title: string; description: string }[] = [
  {
    mode: 'topic-to-reference',
    title: 'Topic → Scripture',
    description: 'Read a question someone might ask, then pick the scripture that fits.',
  },
  {
    mode: 'reference-to-topic',
    title: 'Scripture → Topic',
    description: 'See a scripture reference, then pick the topic it supports.',
  },
]

export function ScriptureRecallScreen() {
  const [phase, setPhase] = useState<Phase>({ kind: 'menu' })
  const [progress, setProgress] = useState<RecallProgress>(() => loadRecallProgress())

  function start(mode: RecallMode, focus?: Topic[]) {
    const questions = buildRecallSet(TOPICS, mode, Math.random, focus)
    setPhase({ kind: 'playing', questions, index: 0, answers: [] })
  }

  function answer(optionId: string) {
    if (phase.kind !== 'playing' || phase.answers.length > phase.index) return
    setPhase({ ...phase, answers: [...phase.answers, optionId] })
  }

  function next() {
    if (phase.kind !== 'playing') return
    if (phase.index + 1 < phase.questions.length) {
      setPhase({ ...phase, index: phase.index + 1 })
      return
    }
    // Set finished: count it and update the "missed" list.
    const missedNow = phase.questions
      .filter((q, i) => phase.answers[i] !== q.correctId)
      .map((q) => q.topic.id)
    const correctNow = new Set(
      phase.questions.filter((q, i) => phase.answers[i] === q.correctId).map((q) => q.topic.id),
    )
    const updated: RecallProgress = {
      setsCompleted: progress.setsCompleted + 1,
      missedTopicIds: [
        ...new Set([
          ...progress.missedTopicIds.filter((id) => !correctNow.has(id)),
          ...missedNow,
        ]),
      ],
    }
    saveRecallProgress(updated)
    setProgress(updated)
    setPhase({ kind: 'done', questions: phase.questions, answers: phase.answers })
  }

  const missedTopics = progress.missedTopicIds
    .map((id) => getTopic(id))
    .filter((t): t is Topic => t !== undefined)

  return (
    <LearnScreenFrame feature={SCRIPTURE_RECALL}>
      {phase.kind === 'menu' && (
        <>
          <section className="stack" aria-labelledby="modes-heading">
            <h2 id="modes-heading" className="card__heading">
              Choose a practice
            </h2>
            <ul className="row-list">
              {MODES.map(({ mode, title, description }) => (
                <li key={mode}>
                  <button type="button" className="mode-card" onClick={() => start(mode)}>
                    <span className="mode-card__title">{title}</span>
                    <span className="mode-card__desc">{description}</span>
                    <span className="mode-card__meta">5 questions</span>
                  </button>
                </li>
              ))}
              {missedTopics.length > 0 && (
                <li>
                  <button
                    type="button"
                    className="mode-card mode-card--review"
                    onClick={() => start('topic-to-reference', missedTopics)}
                  >
                    <span className="mode-card__title">
                      <RotateCcw aria-hidden="true" size={18} /> Review missed
                    </span>
                    <span className="mode-card__desc">
                      Practice the {missedTopics.length === 1 ? 'topic' : `${missedTopics.length} topics`}{' '}
                      you missed last time.
                    </span>
                  </button>
                </li>
              )}
            </ul>
          </section>
          <section className="card" aria-labelledby="recall-progress-heading">
            <h2 id="recall-progress-heading" className="card__heading">
              Your practice
            </h2>
            <p>
              Practice sets finished: <strong>{progress.setsCompleted}</strong>
            </p>
            <p className="muted">
              {isPersistent()
                ? 'Saved on this device only.'
                : 'Your browser is blocking storage, so this count will reset when you leave.'}
            </p>
          </section>
        </>
      )}

      {phase.kind === 'playing' && (
        <QuestionCard
          question={phase.questions[phase.index]}
          number={phase.index + 1}
          total={phase.questions.length}
          chosen={phase.answers[phase.index]}
          onAnswer={answer}
          onNext={next}
          isLast={phase.index + 1 === phase.questions.length}
        />
      )}

      {phase.kind === 'done' && (
        <section className="card" aria-labelledby="done-heading">
          <h2 id="done-heading" className="card__heading">
            Set complete. Well done!
          </h2>
          <p>
            You answered{' '}
            {phase.questions.filter((q, i) => phase.answers[i] === q.correctId).length} of{' '}
            {phase.questions.length} on the first try.
          </p>
          {phase.questions.some((q, i) => phase.answers[i] !== q.correctId) && (
            <>
              <h3 className="planned-list__title">Worth another look</h3>
              <ul className="ref-list">
                {phase.questions
                  .filter((q, i) => phase.answers[i] !== q.correctId)
                  .map((q) => (
                    <li key={q.topic.id} className="ref-list__item">
                      <div>
                        <p className="ref-list__ref">{q.topic.references[0].scriptureReference}</p>
                        <p className="ref-list__note">{q.topic.title}</p>
                      </div>
                      <SourceLink source={q.topic.references[0]} hideBadge>
                        Open on JW.org
                      </SourceLink>
                    </li>
                  ))}
              </ul>
            </>
          )}
          <div className="actions">
            <button
              type="button"
              className="button button--primary"
              onClick={() => start(phase.questions[0].mode)}
            >
              Practice again
            </button>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => setPhase({ kind: 'menu' })}
            >
              Choose another practice
            </button>
          </div>
        </section>
      )}
    </LearnScreenFrame>
  )
}

interface QuestionCardProps {
  question: RecallQuestion
  number: number
  total: number
  chosen: string | undefined
  onAnswer: (id: string) => void
  onNext: () => void
  isLast: boolean
}

function QuestionCard({ question, number, total, chosen, onAnswer, onNext, isLast }: QuestionCardProps) {
  const answered = chosen !== undefined
  const correct = chosen === question.correctId
  const ref = question.topic.references[0]

  return (
    <section className="card quiz" aria-labelledby="quiz-heading">
      <p className="muted">
        Question {number} of {total}
      </p>
      <h2 id="quiz-heading" className="card__heading">
        {question.prompt}
      </h2>
      <ul className="quiz__options">
        {question.options.map((option) => {
          let state = ''
          if (answered && option.id === question.correctId) state = ' is-correct'
          else if (answered && option.id === chosen) state = ' is-wrong'
          return (
            <li key={option.id}>
              <button
                type="button"
                className={`quiz__option${state}`}
                onClick={() => onAnswer(option.id)}
                disabled={answered}
                aria-pressed={chosen === option.id}
              >
                {answered && option.id === question.correctId && (
                  <Check aria-hidden="true" size={18} />
                )}
                {answered && option.id === chosen && option.id !== question.correctId && (
                  <X aria-hidden="true" size={18} />
                )}
                {option.label}
              </button>
            </li>
          )
        })}
      </ul>

      <div aria-live="polite">
        {answered && (
          <div className={correct ? 'feedback feedback--good' : 'feedback feedback--retry'}>
            <p>
              <strong>{correct ? 'Correct!' : 'Not quite.'}</strong> The main scripture for
              &ldquo;{question.topic.title}&rdquo; is {ref.scriptureReference}. {ref.claimSummary}
            </p>
            <SourceLink source={ref} hideBadge>
              Open {ref.scriptureReference} on JW.org
            </SourceLink>
          </div>
        )}
      </div>

      {answered && (
        <button
          type="button"
          className="button button--primary quiz__next"
          onClick={onNext}
          autoFocus
        >
          {isLast ? 'Finish set' : 'Next question'}
          <ArrowRight aria-hidden="true" size={18} />
        </button>
      )}
    </section>
  )
}
