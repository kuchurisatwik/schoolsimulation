import { Link, useParams } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { ArrowLeftIcon, BookIcon } from '../components/icons'
import { SubjectCard, UpcomingSubjectCard } from '../components/SubjectCard'
import { getClass, getClassCounts, getSubjectsForClass, getUpcomingSubjectsForClass } from '../data'
import type { ClassId } from '../data/types'
import { NotFound } from './NotFound'

export function SubjectSelection() {
  const { classId } = useParams<{ classId: ClassId }>()
  const level = getClass(classId)

  if (!level || !classId) return <NotFound message="That class does not exist yet." />

  const subjects = getSubjectsForClass(classId as ClassId)
  const upcoming = getUpcomingSubjectsForClass(classId as ClassId)
  const counts = getClassCounts(classId as ClassId)

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Link to="/classes" className="btn btn--ghost btn--sm">
            <ArrowLeftIcon size={15} />
            Classes
          </Link>
          <Breadcrumb items={[{ label: 'Classes', to: '/classes' }, { label: level.title }]} />
        </div>
      </div>

      <div
        className="page-head__banner"
        style={{ ['--accent-color' as string]: level.accent, ['--accent-color-2' as string]: level.accent2 }}
      >
        <span className="page-head__banner-glyph">
          <BookIcon size={26} />
        </span>
        <div style={{ minWidth: 0 }}>
          <h1>{level.title}</h1>
          <p>{level.description}</p>
        </div>
        <div className="page-head__banner-stats">
          <div className="stat">
            <span className="stat__value">{counts.topics}</span>
            <span className="stat__label">Topics</span>
          </div>
          <div className="stat">
            <span className="stat__value">{counts.simulations}</span>
            <span className="stat__label">Simulations</span>
          </div>
        </div>
      </div>

      <div className="section-head">
        <div>
          <p className="eyebrow">Step 2 of 3</p>
          <h2 className="section-head__title">Choose a subject</h2>
        </div>
      </div>

      <div className="grid grid--subjects">
        {subjects.map((subject, index) => (
          <SubjectCard key={subject.id} subject={subject} classId={classId as ClassId} index={index} />
        ))}
      </div>

      {upcoming.length > 0 && (
        <section style={{ marginTop: 'var(--s-8)' }}>
          <div className="section-head">
            <div>
              <h2 className="section-head__title" style={{ fontSize: 'var(--t-lg)' }}>
                Not in {level.title} yet
              </h2>
              <p className="section-head__sub">
                These subjects exist on LabMate but have no {level.title} content so far.
              </p>
            </div>
          </div>
          <div className="grid grid--subjects">
            {upcoming.map((subject) => (
              <UpcomingSubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

