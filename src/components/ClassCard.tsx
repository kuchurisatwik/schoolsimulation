import { Link } from 'react-router-dom'
import { getClassCounts } from '../data'
import type { ClassLevel } from '../data/types'
import { ArrowRightIcon } from './icons'

/** Large interactive card for one class, with live counts from the catalog. */
export function ClassCard({ level, index = 0 }: { level: ClassLevel; index?: number }) {
  const counts = getClassCounts(level.id)

  return (
    <Link
      to={`/classes/${level.id}`}
      className="card card--interactive class-card animate-in"
      style={{
        ['--accent-color' as string]: level.accent,
        ['--accent-color-2' as string]: level.accent2,
        animationDelay: `${index * 45}ms`,
      }}
      aria-label={`${level.title}: ${counts.topics} topics, ${counts.simulations} simulations`}
    >
      <div className="class-card__head">
        <div className="class-card__badge">
          <span>Class</span>
          <strong>{level.grade}</strong>
        </div>
        <div style={{ minWidth: 0 }}>
          <h3 className="class-card__title">{level.title}</h3>
          <span className="chip chip--outline">{level.stage}</span>
        </div>
      </div>

      <p className="class-card__desc">{level.description}</p>

      <div className="class-card__stats">
        <div className="stat">
          <span className="stat__value">{counts.subjects}</span>
          <span className="stat__label">Subjects</span>
        </div>
        <div className="stat">
          <span className="stat__value">{counts.topics}</span>
          <span className="stat__label">Topics</span>
        </div>
        <div className="stat">
          <span className="stat__value">{counts.simulations}</span>
          <span className="stat__label">Simulations</span>
        </div>
      </div>

      <span className="class-card__cta">
        Explore class <ArrowRightIcon size={15} />
      </span>
    </Link>
  )
}
