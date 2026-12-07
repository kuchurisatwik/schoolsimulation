import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { BeakerIcon, PlayCircleIcon, SearchIcon, SubjectIcon } from '../components/icons'
import { getClass, getSubject, getTopicsUsingSimulation, simulationCatalog, subjects } from '../data'
import type { SubjectId } from '../data/types'

/** The simulation library: every lab, and which topics open it. */
export function SimulationLibrary() {
  const [query, setQuery] = useState('')
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all')

  const available = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return simulationCatalog.filter((simulation) => {
      if (subjectFilter !== 'all' && simulation.subjectId !== subjectFilter) return false
      if (!needle) return true
      return (
        simulation.title.toLowerCase().includes(needle) ||
        simulation.summary.toLowerCase().includes(needle) ||
        simulation.tags.some((tag) => tag.includes(needle))
      )
    })
  }, [query, subjectFilter])

  const usedSubjects = subjects.filter((subject) => simulationCatalog.some((s) => s.subjectId === subject.id))

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Breadcrumb items={[{ label: 'Simulations' }]} />
        </div>
        <p className="eyebrow">Simulation library</p>
        <h1 className="page-head__title">{simulationCatalog.length} labs, ready to open</h1>
        <p className="page-head__lede">
          Each simulation is shared by every topic that needs it: the same experiment can be explained at Class 9
          level or Class 11 level.
        </p>
      </div>

      <div className="toolbar">
        <div className="field">
          <span className="soft">
            <SearchIcon size={15} />
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search simulations"
            aria-label="Search simulations"
          />
        </div>
        <div className="segmented">
          <button
            type="button"
            className={`segmented__btn${subjectFilter === 'all' ? ' is-active' : ''}`}
            onClick={() => setSubjectFilter('all')}
          >
            All subjects
          </button>
          {usedSubjects.map((subject) => (
            <button
              key={subject.id}
              type="button"
              className={`segmented__btn${subjectFilter === subject.id ? ' is-active' : ''}`}
              onClick={() => setSubjectFilter(subject.id)}
            >
              {subject.name}
            </button>
          ))}
        </div>
      </div>

      {available.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state__title">No simulations match that search</p>
          <p>Try “force”, “circuit” or “angles”.</p>
        </div>
      ) : subjectFilter === 'all' && !query.trim() ? (
        /* Grouped by Subject Sections */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-9)', marginTop: 'var(--s-4)' }}>
          {usedSubjects.map((subj) => {
            const subjSims = simulationCatalog.filter((s) => s.subjectId === subj.id)
            if (!subjSims.length) return null
            return (
              <section key={subj.id}>
                <div className="section-head" style={{ marginBottom: 'var(--s-4)' }}>
                  <div>
                    <p className="eyebrow" style={{ color: subj.accent }}>
                      Scientific Subject
                    </p>
                    <h2 className="section-head__title" style={{ fontSize: 'var(--t-xl)' }}>
                      {subj.name} Laboratories
                    </h2>
                    <p className="section-head__sub">{subj.tagline}</p>
                  </div>
                  <Link
                    to={`/subjects/${subj.id}`}
                    className="btn btn--ghost btn--sm"
                    style={{ fontSize: 'var(--t-xs)' }}
                  >
                    View All {subj.name} Topics →
                  </Link>
                </div>

                <div className="grid grid--topics">
                  {subjSims.map((simulation, index) => {
                    const usedBy = getTopicsUsingSimulation(simulation.id)
                    const primary = usedBy[0]
                    return (
                      <article
                        key={simulation.id}
                        className="card topic-card animate-in"
                        style={{
                          ['--accent-color' as string]: subj.accent,
                          ['--accent-color-2' as string]: subj.accent2,
                          animationDelay: `${index * 35}ms`,
                        }}
                      >
                        <div className="topic-card__top">
                          <div>
                            <span className="chip chip--accent">
                              <SubjectIcon name={subj.icon} size={12} />
                              {subj.name}
                            </span>
                            <h3 className="topic-card__title" style={{ marginTop: 8 }}>
                              {simulation.title}
                            </h3>
                          </div>
                        </div>
                        <p className="topic-card__desc">{simulation.summary}</p>

                        <div className="topic-card__meta">
                          <BeakerIcon size={13} />
                          Used by {usedBy.length} {usedBy.length === 1 ? 'topic' : 'topics'}:
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                          {usedBy.map((topic) => (
                            <Link
                              key={topic.id}
                              to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
                              className="chip chip--outline"
                            >
                              {getClass(topic.classId)?.title} · {topic.title}
                            </Link>
                          ))}
                        </div>

                        {primary && (
                          <Link
                            to={`/learn/${primary.classId}/${primary.subjectId}/${primary.id}`}
                            className="btn btn--secondary btn--block"
                            style={{ marginTop: 'var(--s-3)' }}
                          >
                            <PlayCircleIcon size={16} />
                            Open the lab
                          </Link>
                        )}
                      </article>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div className="grid grid--topics">
          {available.map((simulation, index) => {
            const subject = getSubject(simulation.subjectId)
            const usedBy = getTopicsUsingSimulation(simulation.id)
            const primary = usedBy[0]
            return (
              <article
                key={simulation.id}
                className="card topic-card animate-in"
                style={{
                  ['--accent-color' as string]: subject?.accent ?? 'var(--brand-500)',
                  ['--accent-color-2' as string]: subject?.accent2 ?? 'var(--accent-400)',
                  animationDelay: `${index * 35}ms`,
                }}
              >
                <div className="topic-card__top">
                  <div>
                    <span className="chip chip--accent">
                      <SubjectIcon name={subject?.icon ?? 'atom'} size={12} />
                      {subject?.name}
                    </span>
                    <h3 className="topic-card__title" style={{ marginTop: 8 }}>
                      {simulation.title}
                    </h3>
                  </div>
                </div>
                <p className="topic-card__desc">{simulation.summary}</p>

                <div className="topic-card__meta">
                  <BeakerIcon size={13} />
                  Used by {usedBy.length} {usedBy.length === 1 ? 'topic' : 'topics'}:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {usedBy.map((topic) => (
                    <Link
                      key={topic.id}
                      to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
                      className="chip chip--outline"
                    >
                      {getClass(topic.classId)?.title} · {topic.title}
                    </Link>
                  ))}
                </div>

                {primary && (
                  <Link
                    to={`/learn/${primary.classId}/${primary.subjectId}/${primary.id}`}
                    className="btn btn--secondary btn--block"
                    style={{ marginTop: 'var(--s-3)' }}
                  >
                    <PlayCircleIcon size={16} />
                    Open the lab
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
