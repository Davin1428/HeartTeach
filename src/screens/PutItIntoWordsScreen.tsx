import { Lock, Pause, Play, Trash2 } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { useSearchParams } from 'react-router'
import { LearnScreenFrame } from '../components/LearnScreenFrame'
import { SourceLink } from '../components/SourceLink'
import { PUT_IT_INTO_WORDS } from '../config/features'
import { TOPICS, getTopic } from '../data/topics'
import { challengeForDate } from '../data/todaysFocus'
import { isPersistent } from '../services/localStore'
import { loadAttempts, saveAttempts, type ExplanationAttempt } from '../services/practiceProgress'

const SELF_REVIEW = [
  'I used simple, everyday words.',
  'I connected my explanation to the scripture.',
  'I was kind and respectful.',
  'I kept it short.',
  'I ended with a question that invites the person to share.',
] as const

const TIMER_SECONDS = 60

interface Draft {
  editingId: string | null
  topicId: string
  referenceId: string
  explanation: string
  followUpQuestion: string
  checked: string[]
}

function freshDraft(topicId: string): Draft {
  const topic = getTopic(topicId) ?? TOPICS[0]
  return {
    editingId: null,
    topicId: topic.id,
    referenceId: topic.references[0].id,
    explanation: '',
    followUpQuestion: '',
    checked: [],
  }
}

/** Today's prompt: the topic whose question matches the daily rotation. */
function defaultTopicId(): string {
  const ids = TOPICS.map((t) => t.id)
  return challengeForDate(new Date(), ids)
}

export function PutItIntoWordsScreen() {
  const [params] = useSearchParams()
  const [draft, setDraft] = useState<Draft>(() =>
    freshDraft(params.get('topic') ?? defaultTopicId()),
  )
  const [attempts, setAttempts] = useState<ExplanationAttempt[]>(() => loadAttempts())
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [showSample, setShowSample] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const ids = { topic: useId(), explanation: useId(), followUp: useId() }

  const topic = getTopic(draft.topicId) ?? TOPICS[0]

  function update(patch: Partial<Draft>) {
    setDraft((d) => ({ ...d, ...patch }))
    setError('')
    setStatus('')
  }

  function chooseTopic(topicId: string) {
    const t = getTopic(topicId) ?? TOPICS[0]
    update({ topicId: t.id, referenceId: t.references[0].id })
    setShowSample(false)
  }

  function toggleCheck(label: string) {
    update({
      checked: draft.checked.includes(label)
        ? draft.checked.filter((c) => c !== label)
        : [...draft.checked, label],
    })
  }

  function save() {
    if (!draft.explanation.trim()) {
      setError('Write your explanation before saving.')
      return
    }
    const attempt: ExplanationAttempt = {
      id: draft.editingId ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      topicId: draft.topicId,
      referenceId: draft.referenceId,
      explanation: draft.explanation.trim(),
      followUpQuestion: draft.followUpQuestion.trim(),
      checked: draft.checked,
      savedAt: new Date().toISOString(),
    }
    const next = draft.editingId
      ? attempts.map((a) => (a.id === draft.editingId ? attempt : a))
      : [attempt, ...attempts]
    saveAttempts(next)
    setAttempts(next)
    setDraft({ ...draft, editingId: attempt.id })
    setStatus(draft.editingId ? 'Changes saved.' : 'Saved to My Attempts.')
  }

  function startOver() {
    setDraft(freshDraft(draft.topicId))
    setError('')
    setStatus('')
    setShowSample(false)
  }

  function edit(attempt: ExplanationAttempt) {
    const t = getTopic(attempt.topicId)
    if (!t) return
    setDraft({
      editingId: attempt.id,
      topicId: t.id,
      referenceId: t.references.some((r) => r.id === attempt.referenceId)
        ? attempt.referenceId
        : t.references[0].id,
      explanation: attempt.explanation,
      followUpQuestion: attempt.followUpQuestion,
      checked: attempt.checked,
    })
    setStatus('')
    setError('')
    document.getElementById(ids.explanation)?.focus()
  }

  function remove(id: string) {
    const next = attempts.filter((a) => a.id !== id)
    saveAttempts(next)
    setAttempts(next)
    setConfirmDelete(null)
    if (draft.editingId === id) setDraft({ ...draft, editingId: null })
    setStatus('Attempt deleted.')
  }

  return (
    <LearnScreenFrame feature={PUT_IT_INTO_WORDS}>
      <form
        className="card practice"
        aria-labelledby="practice-heading"
        onSubmit={(event) => {
          event.preventDefault()
          save()
        }}
      >
        <h2 id="practice-heading" className="card__heading">
          {draft.editingId ? 'Edit your explanation' : 'Today’s practice'}
        </h2>

        <div className="field">
          <label htmlFor={ids.topic} className="field__label">
            1. Choose a question
          </label>
          <select
            id={ids.topic}
            className="field__control"
            value={draft.topicId}
            onChange={(event) => chooseTopic(event.target.value)}
          >
            {TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
          <p className="prompt">
            A person asks: <strong>&ldquo;{topic.question}&rdquo;</strong>
          </p>
        </div>

        <fieldset className="field">
          <legend className="field__label">2. Choose a key scripture</legend>
          <ul className="radio-list">
            {topic.references.map((ref) => (
              <li key={ref.id}>
                <label className="radio-row">
                  <input
                    type="radio"
                    name="reference"
                    value={ref.id}
                    checked={draft.referenceId === ref.id}
                    onChange={() => update({ referenceId: ref.id })}
                  />
                  <span>
                    <strong>{ref.scriptureReference}</strong>
                    <span className="muted"> · {ref.claimSummary}</span>
                  </span>
                </label>
                <SourceLink source={ref} hideBadge className="source-link--small">
                  Read it on JW.org
                </SourceLink>
              </li>
            ))}
          </ul>
        </fieldset>

        <div className="field">
          <label htmlFor={ids.explanation} className="field__label">
            3. Explain it in your own words
          </label>
          <p className="muted">Aim for about 30 to 60 seconds of speaking. The timer is optional.</p>
          <PracticeTimer />
          <textarea
            id={ids.explanation}
            className="field__control"
            rows={5}
            value={draft.explanation}
            onChange={(event) => update({ explanation: event.target.value })}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${ids.explanation}-error` : undefined}
          />
          {error && (
            <p id={`${ids.explanation}-error`} className="field__error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor={ids.followUp} className="field__label">
            4. Add a kind follow-up question
          </label>
          <input
            id={ids.followUp}
            className="field__control"
            value={draft.followUpQuestion}
            onChange={(event) => update({ followUpQuestion: event.target.value })}
            placeholder={`For example: ${topic.conversationQuestion}`}
          />
        </div>

        <fieldset className="field">
          <legend className="field__label">5. Look over your explanation</legend>
          <ul className="check-list">
            {SELF_REVIEW.map((label) => (
              <li key={label}>
                <label className="radio-row">
                  <input
                    type="checkbox"
                    checked={draft.checked.includes(label)}
                    onChange={() => toggleCheck(label)}
                  />
                  <span>{label}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>

        <div className="actions">
          <button type="submit" className="button button--primary">
            {draft.editingId ? 'Save changes' : 'Save to My Attempts'}
          </button>
          <button type="button" className="button button--secondary" onClick={startOver}>
            Start over
          </button>
        </div>
        <p className="status" role="status">
          {status}
        </p>

        <div className="sample">
          <button
            type="button"
            className="button button--secondary"
            aria-expanded={showSample}
            onClick={() => setShowSample((s) => !s)}
          >
            {showSample ? 'Hide sample approach' : 'See a sample approach'}
          </button>
          {showSample && (
            <div className="sample__body">
              <p>{topic.sampleApproach}</p>
              <p className="muted">
                One example written by HeartTeach, not the only right answer. Wording pending review.
              </p>
            </div>
          )}
        </div>
      </form>

      <section className="card" aria-labelledby="attempts-heading">
        <h2 id="attempts-heading" className="card__heading">
          My Attempts
        </h2>
        <p className="muted privacy-line">
          <Lock aria-hidden="true" size={16} />
          {isPersistent()
            ? 'Saved on this device only. Never shared.'
            : 'Your browser is blocking storage, so attempts will be lost when you leave.'}
        </p>
        {attempts.length === 0 ? (
          <p>No saved attempts yet. Your saved explanations will show here.</p>
        ) : (
          <ul className="attempt-list">
            {attempts.map((attempt) => {
              const t = getTopic(attempt.topicId)
              const ref = t?.references.find((r) => r.id === attempt.referenceId)
              return (
                <li key={attempt.id} className="attempt">
                  <h3 className="attempt__title">
                    {t?.title ?? 'Topic removed'}
                    {ref && <span className="muted"> · {ref.scriptureReference}</span>}
                  </h3>
                  <p className="attempt__date muted">
                    {new Date(attempt.savedAt).toLocaleDateString(undefined, {
                      dateStyle: 'medium',
                    })}
                  </p>
                  <p className="attempt__text">{attempt.explanation}</p>
                  {attempt.followUpQuestion && (
                    <p className="attempt__text">
                      <em>{attempt.followUpQuestion}</em>
                    </p>
                  )}
                  <div className="actions actions--small">
                    {confirmDelete === attempt.id ? (
                      <>
                        <button
                          type="button"
                          className="button button--danger"
                          onClick={() => remove(attempt.id)}
                        >
                          Yes, delete
                        </button>
                        <button
                          type="button"
                          className="button button--secondary"
                          onClick={() => setConfirmDelete(null)}
                        >
                          Keep it
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="button button--secondary"
                          onClick={() => edit(attempt)}
                          disabled={!t}
                        >
                          Edit or retry
                        </button>
                        <button
                          type="button"
                          className="button button--secondary"
                          onClick={() => setConfirmDelete(attempt.id)}
                          aria-label={`Delete attempt about ${t?.title ?? 'a removed topic'}`}
                        >
                          <Trash2 aria-hidden="true" size={16} />
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </LearnScreenFrame>
  )
}

/** Optional countdown. Reaching zero is only a gentle note, never a limit. */
function PracticeTimer() {
  const [remaining, setRemaining] = useState(TIMER_SECONDS)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  function toggle() {
    if (!running && remaining === 0) setRemaining(TIMER_SECONDS)
    setRunning((r) => !r)
  }

  return (
    <div className="timer">
      <button type="button" className="button button--secondary" onClick={toggle}>
        {running ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
        {running ? 'Pause timer' : remaining === TIMER_SECONDS ? 'Start 60-second timer' : remaining === 0 ? 'Restart timer' : 'Resume timer'}
      </button>
      <span className="timer__time" aria-live="off">
        {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
      </span>
      {remaining === 0 && (
        <span className="muted" role="status">
          Time&rsquo;s up. Finish your thought if you like.
        </span>
      )}
    </div>
  )
}
