import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { ArrowLeftIcon, ArrowRightIcon, BeakerIcon, CheckIcon } from '../components/icons'
import { ProgressBar, StatusPill } from '../components/ProgressIndicator'
import { ScientificToolsDrawer } from '../components/ScientificToolsDrawer'
import { TopicSupport } from '../components/TopicSupport'
import { getClass, getSiblingTopics, getSubject, getTopic, getTopicAccent } from '../data'
import type { SimulationRuntime } from '../simulation-engine/core/runtime'
import { getSimulation } from '../simulation-engine/registry'
import { SimulationView } from '../simulation-engine/react/SimulationView'
import { LabReportModal } from '../simulation-engine/tools/LabReportModal'
import { formatNumber } from '../simulation-engine/core/format'
import { sound } from '../services/audioService'
import { isBookmarked, toggleBookmark } from '../services/profileService'
import {
  addTimeSpent,
  getCompletionRatio,
  getStatus,
  getTopicProgress,
  markCompleted,
  openTopic,
  recordInteraction,
} from '../services/progressService'
import { useProgress } from '../services/useProgress'
import { NotFound } from './NotFound'

const TIME_TICK_MS = 10_000
const INTERACTION_FLUSH_MS = 700

export function Learning() {
  const { topicId } = useParams<{ topicId: string }>()
  useProgress()

  const topic = getTopic(topicId)
  const runtimeRef = useRef<SimulationRuntime<never> | null>(null)
  const pendingInteraction = useRef<number | null>(null)
  const [runtimeReady, setRuntimeReady] = useState(false)
  const [reportOpen, setReportOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [bookmarked, setBookmarked] = useState(() => (topic ? isBookmarked(topic.id) : false))
  const [simState, setSimState] = useState<Record<string, unknown>>({})
  const [simTouched, setSimTouched] = useState(false)

  const definition = useMemo(() => getSimulation(topic?.simulationId), [topic?.simulationId])
  const subject = getSubject(topic?.subjectId)
  const level = getClass(topic?.classId)

  useEffect(() => {
    if (!topic) return
    openTopic(topic.id)
    setBookmarked(isBookmarked(topic.id))
  }, [topic?.id])

  useEffect(() => {
    if (!topic) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') addTimeSpent(topic.id, TIME_TICK_MS)
    }, TIME_TICK_MS)
    return () => window.clearInterval(timer)
  }, [topic?.id])

  useEffect(() => {
    return () => {
      if (pendingInteraction.current !== null) window.clearTimeout(pendingInteraction.current)
      pendingInteraction.current = null
    }
  }, [])

  const handleInteraction = useCallback(() => {
    if (!topic || pendingInteraction.current !== null) return
    pendingInteraction.current = window.setTimeout(() => {
      pendingInteraction.current = null
      recordInteraction(topic.id)
    }, INTERACTION_FLUSH_MS)
  }, [topic?.id])

  const handleRuntimeReady = useCallback((runtime: SimulationRuntime<never>) => {
    runtimeRef.current = runtime
    setRuntimeReady(true)
    // Seed from the current state first: `subscribe` only fires on change, so
    // without this the Lab Record shows dashes until the student touches
    // something, even though the readouts above are already showing values.
    setSimState(runtime.getState() as Record<string, unknown>)
    setSimTouched(false)
    return runtime.subscribe((snapshot) => {
      setSimState(snapshot.state as Record<string, unknown>)
      setSimTouched(snapshot.status !== 'idle' || snapshot.time > 0 || snapshot.interactions > 0)
    })
  }, [])

  if (!topic || !subject || !level) {
    return <NotFound message="That topic does not exist." />
  }

  const entry = getTopicProgress(topic.id)
  const status = getStatus(topic.id)
  const ratio = getCompletionRatio(topic.id)
  const siblings = getSiblingTopics(topic)
  const { accent, accent2 } = getTopicAccent(topic)
  const previous = siblings[siblings.length - 1]
  const next = siblings[0]

  // The readings a student would copy into a lab record — the simulation's own
  // readouts, resolved against its live state.
  const readings =
    definition && runtimeReady
      ? definition.readouts.map((readout) => {
          const raw = readout.value
            ? readout.value(simState as never)
            : (simState as Record<string, unknown>)[readout.key]
          const value = typeof raw === 'number' ? formatNumber(raw, readout.digits ?? 2) : String(raw ?? '—')
          return { label: readout.label, value: readout.unit ? `${value} ${readout.unit}` : value }
        })
      : []

  return (
    <div className="learn" style={{ ['--accent-color' as string]: accent, ['--accent-color-2' as string]: accent2 }}>
      <header className="learn-topbar">
        <div className="learn-topbar__main">
          <Breadcrumb
            items={[
              { label: 'Classes', to: '/classes' },
              { label: level.title, to: `/classes/${topic.classId}` },
              { label: subject.name, to: `/classes/${topic.classId}/${topic.subjectId}` },
              { label: topic.title },
            ]}
          />
          <h1 className="learn-topbar__title">
            {topic.title}
            <StatusPill status={status} />
            <button
              type="button"
              className={`bookmark-star-btn${bookmarked ? ' is-active' : ''}`}
              onClick={() => setBookmarked(toggleBookmark(topic.id))}
              title={bookmarked ? 'Saved to bookmarks' : 'Bookmark this lab'}
              aria-label="Bookmark topic"
            >
              {bookmarked ? '★' : '☆'}
            </button>
          </h1>
          {/* The one line that says what this lab is for. */}
          <p className="learn-topbar__objective">{definition?.summary ?? topic.description}</p>
        </div>

        <div className="learn-topbar__actions">
          <div className="learn-progress" title={`${entry?.interactions ?? 0} interactions so far`}>
            <ProgressBar value={ratio} label={`${topic.title} progress`} />
            <span className="mono">{Math.round(ratio * 100)}%</span>
          </div>

          {definition && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              disabled={!runtimeReady || !simTouched}
              title={simTouched ? 'Back to the starting setup' : 'Nothing to reset yet'}
              onClick={() => {
                sound.playClick()
                runtimeRef.current?.reset()
                setSimTouched(false)
              }}
            >
              Reset
            </button>
          )}

          <button
            type="button"
            className="btn btn--primary btn--sm"
            disabled={status === 'completed'}
            onClick={() => {
              sound.playSuccess()
              markCompleted(topic.id)
            }}
          >
            <CheckIcon size={14} />
            {status === 'completed' ? 'Completed' : 'Mark complete'}
          </button>
        </div>
      </header>

      {/* The simulation is the page. It gets the full width and the top of the view. */}
      <main className="learn-stage">
        {definition ? (
          <SimulationView
            key={topic.id}
            def={definition}
            accent={accent}
            hideTitle
            onRuntimeReady={handleRuntimeReady}
            onInteraction={handleInteraction}
            onOpenCalculator={() => setToolsOpen(true)}
          />
        ) : (
          <div className="empty-state">
            <span className="soft">
              <BeakerIcon size={28} />
            </span>
            <p className="empty-state__title" style={{ marginTop: 'var(--s-3)' }}>
              A simulation for this topic is on the way
            </p>
            <p>Use the notes, quiz and key concepts below in the meantime.</p>
          </div>
        )}
      </main>

      <div className="learn-support">
        <TopicSupport topic={topic} readings={readings} onOpenLabRecord={() => setReportOpen(true)} />

        <nav className="learn-nav" aria-label="Topic navigation">
          <Link to={`/classes/${topic.classId}/${topic.subjectId}`} className="btn btn--ghost btn--sm">
            <ArrowLeftIcon size={15} />
            All {subject.name} topics
          </Link>
          <span className="spacer" />
          {previous && previous.id !== next?.id && (
            <Link
              to={`/learn/${previous.classId}/${previous.subjectId}/${previous.id}`}
              className="btn btn--secondary btn--sm"
            >
              <ArrowLeftIcon size={14} />
              {previous.title}
            </Link>
          )}
          {next && (
            <Link
              to={`/learn/${next.classId}/${next.subjectId}/${next.id}`}
              className="btn btn--secondary btn--sm"
            >
              {next.title}
              <ArrowRightIcon size={14} />
            </Link>
          )}
        </nav>
      </div>

      <LabReportModal topic={topic} isOpen={reportOpen} onClose={() => setReportOpen(false)} />
      <ScientificToolsDrawer isOpen={toolsOpen} onClose={() => setToolsOpen(false)} />
    </div>
  )
}
