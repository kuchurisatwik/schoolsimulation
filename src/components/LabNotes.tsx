import { useEffect, useRef, useState } from 'react'
import type { Topic } from '../data/types'
import { getNote, getNoteUpdatedAt, saveNote } from '../services/notesService'
import { formatRelativeTime } from '../utils/format'
import { BookIcon, CheckIcon } from './icons'

const SAVE_DEBOUNCE_MS = 600

/**
 * Lab notes, sitting directly under the simulation.
 *
 * Left: the handful of lines worth copying into a notebook, pulled straight
 * from the topic content. Right: the student's own notes, saved on this
 * device per topic.
 */
export function LabNotes({ topic }: { topic: Topic }) {
  const [text, setText] = useState(() => getNote(topic.id))
  const [saved, setSaved] = useState(true)
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  // Switching topics loads that topic's note.
  useEffect(() => {
    setText(getNote(topic.id))
    setSaved(true)
  }, [topic.id])

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const onChange = (value: string) => {
    setText(value)
    setSaved(false)
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      saveNote(topic.id, value)
      setSaved(true)
    }, SAVE_DEBOUNCE_MS)
  }

  const noteLines = buildNoteLines(topic)

  const copyPoints = async () => {
    const plain = [`${topic.title}: key points`, ...noteLines.map((line) => `• ${line.text}`)].join('\n')
    try {
      await navigator.clipboard.writeText(plain)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard can be blocked; the text is on screen to copy by hand.
      setCopied(false)
    }
  }

  const updatedAt = getNoteUpdatedAt(topic.id)

  return (
    <section className="lab-notes" aria-label="Lab notes">
      <header className="lab-notes__head">
        <h3 className="lab-notes__title">
          <BookIcon size={16} />
          Key points
        </h3>
        <span className="spacer" />
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => void copyPoints()}>
          {copied ? <CheckIcon size={13} /> : null}
          {copied ? 'Copied' : 'Copy key points'}
        </button>
      </header>

      <div className="lab-notes__body">
        <div>
          <p className="lab-notes__col-title">Worth writing down</p>
          <div>
            {noteLines.map((line, index) => (
              <div key={line.text} className="note-line">
                <span className="note-line__marker">{index + 1}</span>
                <span className={line.kind === 'formula' ? 'note-line__formula' : undefined}>{line.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="lab-notes__col-title">My notes</p>
          <textarea
            className="notes-editor"
            value={text}
            placeholder={`What did you change, and what happened?\n\nExample: doubling the mass halved the acceleration. A = F/m.`}
            aria-label={`My notes for ${topic.title}`}
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="lab-notes__footer">
            <span>{saved ? (text.trim() ? 'Saved on this device' : 'Nothing written yet') : 'Saving…'}</span>
            {updatedAt && saved && text.trim() ? <span>· last edited {formatRelativeTime(updatedAt)}</span> : null}
            <span className="spacer" />
            {text.trim() ? (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setText('')
                  saveNote(topic.id, '')
                  setSaved(true)
                }}
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

interface NoteLine {
  text: string
  kind: 'formula' | 'point'
}

/**
 * The lines worth copying into a notebook: the formulas and the one-line
 * takeaway.
 *
 * Deliberately not the important points — those have their own tab now, and
 * printing the same three bullets in both places is exactly the repetition that
 * made the page feel like a textbook.
 */
function buildNoteLines(topic: Topic): NoteLine[] {
  const lines: NoteLine[] = topic.formulas
    .slice(0, 3)
    .map((formula) => ({ text: `${formula.name}:  ${formula.expression}`, kind: 'formula' as const }))
  lines.push({ text: topic.keyTakeaway, kind: 'point' })
  return lines
}
