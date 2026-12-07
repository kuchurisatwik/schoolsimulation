import { Link } from 'react-router-dom'
import { getSubjectCounts } from '../data'
import type { ClassId, Subject } from '../data/types'
import { ArrowRightIcon, BeakerIcon, BookIcon, SubjectIcon } from './icons'

interface Props {
  subject: Subject
  classId: ClassId
  index?: number
}

/**
 * Subject card. Each subject carries its own accent pair and icon, so the
 * cards read as a family while still being individually recognisable.
 */
export function SubjectCard({ subject, classId, index = 0 }: Props) {
  const counts = getSubjectCounts(classId, subject.id)

  return (
    <Link
      to={`/classes/${classId}/${subject.id}`}
      className="card card--interactive subject-card animate-in"
      style={{
        ['--accent-color' as string]: subject.accent,
        ['--accent-color-2' as string]: subject.accent2,
        animationDelay: `${index * 45}ms`,
      }}
    >
      <span className="subject-card__glyph">
        <SubjectIcon name={subject.icon} size={26} />
      </span>
      <h3 className="subject-card__title">{subject.name}</h3>
      <p className="subject-card__desc">{subject.tagline}</p>
      <div className="subject-card__meta">
        <span className="chip">
          <BookIcon size={12} />
          {counts.topics} {counts.topics === 1 ? 'topic' : 'topics'}
        </span>
        <span className="chip chip--accent">
          <BeakerIcon size={12} />
          {counts.simulations} {counts.simulations === 1 ? 'simulation' : 'simulations'}
        </span>
        <span className="class-card__cta" style={{ marginLeft: 'auto', marginTop: 0 }}>
          <ArrowRightIcon size={15} />
        </span>
      </div>
    </Link>
  )
}

/** A subject the platform supports but which has no content yet for this class. */
export function UpcomingSubjectCard({ subject }: { subject: Subject }) {
  return (
    <div
      className="card subject-card subject-card--empty"
      style={{ ['--accent-color' as string]: subject.accent, ['--accent-color-2' as string]: subject.accent2 }}
    >
      <span className="subject-card__glyph" style={{ opacity: 0.55 }}>
        <SubjectIcon name={subject.icon} size={26} />
      </span>
      <h3 className="subject-card__title">{subject.name}</h3>
      <p className="subject-card__desc">{subject.tagline}</p>
      <div className="subject-card__meta">
        <span className="chip chip--warn">Content coming soon</span>
      </div>
    </div>
  )
}
