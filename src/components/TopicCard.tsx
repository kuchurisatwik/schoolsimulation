import { Link } from 'react-router-dom'
import { getSimulationSummary, getTopicAccent } from '../data'
import type { Topic } from '../data/types'
import { StreamChip } from './NcertBadge'
import { getCompletionRatio, getStatus } from '../services/progressService'
import { useProgress } from '../services/useProgress'
import { BeakerIcon } from './icons'
import { ProgressRing, StatusPill } from './ProgressIndicator'

/**
 * Topic card. Four things only: what it is called, what you can experiment with,
 * whether there is a simulation, and how far the student has got.
 *
 * No chapter badge, no difficulty meter, no time estimate — the question a
 * student is answering at this point is "what can I try here?", and every extra
 * chip made that harder to see.
 */
export function TopicCard({ topic, index = 0 }: { topic: Topic; index?: number }) {
  // Subscribing keeps the card's ring in step with the progress store.
  useProgress()
  const accent = getTopicAccent(topic)
  const status = getStatus(topic.id)
  const ratio = getCompletionRatio(topic.id)
  // The simulation's own summary is already phrased as "what you can try here",
  // which is the question a student is actually asking on this card.
  const objective = getSimulationSummary(topic.simulationId)?.summary ?? topic.description

  return (
    <Link
      to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
      className="card card--interactive topic-card animate-in"
      style={{
        ['--accent-color' as string]: accent.accent,
        ['--accent-color-2' as string]: accent.accent2,
        animationDelay: `${index * 40}ms`,
      }}
    >
      <div className="topic-card__top">
        <div style={{ minWidth: 0 }}>
          <StreamChip topic={topic} />
          <h3 className="topic-card__title">{topic.title}</h3>
        </div>
        {status !== 'not-started' && <ProgressRing value={ratio} />}
      </div>

      <p className="topic-card__desc">{objective}</p>

      <div className="topic-card__footer">
        {topic.simulationId ? (
          <span className="chip chip--accent">
            <BeakerIcon size={12} />
            Simulation
          </span>
        ) : (
          <span className="chip">Notes only</span>
        )}
        <StatusPill status={status} />
      </div>
    </Link>
  )
}
