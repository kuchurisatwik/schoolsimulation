import { useMemo, useState } from 'react'
import type { Topic } from '../data/types'
import { getNcertReference } from '../data'
import { getQuizQuestions } from '../data/quiz'
import { getNote } from '../services/notesService'
import { InteractiveQuiz } from './InteractiveQuiz'
import { LabNotes } from './LabNotes'
import { sound } from '../services/audioService'

type TabId = 'notes' | 'quiz' | 'record' | 'points' | 'concepts' | 'trivia'

interface Props {
  topic: Topic
  /** Opens the printable lab record. */
  onOpenLabRecord: () => void
  /** Live readouts from the running simulation, if there is one. */
  readings?: Array<{ label: string; value: string }>
}

/**
 * The supporting deck that sits *below* the simulation.
 *
 * Deliberately only six sections. The simulation demonstrates the concept; these
 * reinforce it. Anything that restated what the simulation already shows — the
 * overview paragraph, the objectives list, worked examples, applications — was
 * removed rather than moved, because repeating it here is what made the page
 * read like a textbook with a widget attached.
 */
export function TopicSupport({ topic, onOpenLabRecord, readings = [] }: Props) {
  const quiz = useMemo(() => getQuizQuestions(topic.id), [topic.id])
  const [tab, setTab] = useState<TabId>('notes')

  const tabs: Array<{ id: TabId; label: string; count?: number }> = [
    { id: 'notes', label: 'Notes' },
    ...(quiz.length > 0 ? [{ id: 'quiz' as const, label: 'Quiz', count: quiz.length }] : []),
    { id: 'record', label: 'Lab Record' },
    { id: 'points', label: 'Important Points', count: topic.importantPoints.length },
    { id: 'concepts', label: 'Key Concepts', count: topic.keyConcepts.length },
    { id: 'trivia', label: 'Did You Know' },
  ]

  return (
    <section className="support" aria-label="Supporting material">
      <div className="support__tabs" role="tablist" aria-label="Supporting material sections">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`support__tab${tab === item.id ? ' is-active' : ''}`}
            onClick={() => {
              sound.playClick()
              setTab(item.id)
            }}
          >
            {item.label}
            {item.count !== undefined && <span className="support__tab-count">{item.count}</span>}
          </button>
        ))}
      </div>

      <div className="support__body" role="tabpanel">
        {tab === 'notes' && <LabNotes topic={topic} />}

        {tab === 'quiz' && <InteractiveQuiz topicId={topic.id} topicTitle={topic.title} />}

        {tab === 'record' && (
          <LabRecord topic={topic} readings={readings} onOpenLabRecord={onOpenLabRecord} />
        )}

        {tab === 'points' && (
          <ol className="support__list">
            {topic.importantPoints.map((point, index) => (
              <li key={point}>
                <span className="support__marker">{index + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        )}

        {tab === 'concepts' && (
          <div className="support__concepts">
            {topic.keyConcepts.map((concept) => (
              <div key={concept.term} className="concept-item">
                <div className="concept-item__term">{concept.term}</div>
                <div className="concept-item__detail">{concept.detail}</div>
              </div>
            ))}
          </div>
        )}

        {tab === 'trivia' && <p className="support__trivia">{topic.didYouKnow}</p>}
      </div>
    </section>
  )
}

/**
 * What the student actually recorded this session: their note, and the
 * readings the simulation is showing right now, ready to be printed.
 */
function LabRecord({
  topic,
  readings,
  onOpenLabRecord,
}: {
  topic: Topic
  readings: Array<{ label: string; value: string }>
  onOpenLabRecord: () => void
}) {
  const note = getNote(topic.id).trim()
  const reference = getNcertReference(topic)

  return (
    <div className="lab-record">
      <div className="lab-record__grid">
        <div>
          <p className="lab-record__label">Readings</p>
          {readings.length > 0 ? (
            <dl className="lab-record__readings">
              {readings.map((r) => (
                <div key={r.label} className="lab-record__reading">
                  <dt>{r.label}</dt>
                  <dd className="mono">{r.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="soft">Run the simulation to capture readings.</p>
          )}
        </div>

        <div>
          <p className="lab-record__label">Your observation</p>
          {note ? (
            <p className="lab-record__note">{note}</p>
          ) : (
            <p className="soft">Nothing written yet. Add it under Notes.</p>
          )}
        </div>
      </div>

      <div className="lab-record__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={onOpenLabRecord}>
          Open printable record
        </button>
        {reference && (
          <span className="lab-record__source">
            Source: NCERT · {reference.bookLabel}
            {reference.chapters.length > 0 &&
              ` · Chapter ${reference.chapters.map((c) => c.number).join(', ')}`}
          </span>
        )}
      </div>
    </div>
  )
}
