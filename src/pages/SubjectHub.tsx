import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { ArrowLeftIcon, ArrowRightIcon, SearchIcon, SubjectIcon } from '../components/icons'
import { TopicCard } from '../components/TopicCard'
import {
  classes,
  getAllTopicsForSubject,
  getSubject,
  getSubjectSummaryCounts,
} from '../data'
import { sound } from '../services/audioService'
import type { ClassId, SubjectId } from '../data/types'

// Primary subjects in priority order
const PRIMARY_SUBJECTS: SubjectId[] = ['physics', 'chemistry', 'biology', 'mathematics', 'computer-science', 'science']

export function SubjectHub() {
  const { subjectId } = useParams<{ subjectId?: SubjectId }>()
  const [selectedClass, setSelectedClass] = useState<ClassId | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // If a specific subject is selected in the URL
  const currentSubject = subjectId ? getSubject(subjectId) : undefined

  const topics = useMemo(() => {
    if (!subjectId) return []
    return getAllTopicsForSubject(subjectId)
  }, [subjectId])

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return topics.filter((t) => {
      if (selectedClass !== 'all' && t.classId !== selectedClass) return false
      if (!q) return true
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.includes(q))
      )
    })
  }, [topics, selectedClass, searchQuery])

  // Group topics by class level
  const groupedByClass = useMemo(() => {
    const map = new Map<ClassId, typeof filteredTopics>()
    for (const t of filteredTopics) {
      if (!map.has(t.classId)) map.set(t.classId, [])
      map.get(t.classId)!.push(t)
    }
    return map
  }, [filteredTopics])

  // If viewing the main Subject Hub index (`/subjects`)
  if (!subjectId || !currentSubject) {
    return (
      <div className="page">
        <div className="page-head">
          <div className="page-head__bar">
            <Breadcrumb items={[{ label: 'Subjects' }]} />
          </div>
          <p className="eyebrow">Subject-Wise Curriculum</p>
          <h1 className="page-head__title">Browse Labs by Subject</h1>
          <p className="page-head__lede">
            Explore authentic NCERT simulations, formulas, and guided experiments organized strictly by scientific discipline
            across Classes 6 through 12.
          </p>
        </div>

        <div className="grid grid--subjects" style={{ marginTop: 'var(--s-6)' }}>
          {PRIMARY_SUBJECTS.map((sId, index) => {
            const subject = getSubject(sId)
            if (!subject) return null
            const summary = getSubjectSummaryCounts(sId)
            return (
              <Link
                key={subject.id}
                to={`/subjects/${subject.id}`}
                className="card card--interactive subject-card animate-in"
                style={{
                  ['--accent-color' as string]: subject.accent,
                  ['--accent-color-2' as string]: subject.accent2,
                  animationDelay: `${index * 50}ms`,
                }}
                onClick={() => sound.playClick()}
              >
                <div className="subject-card__icon">
                  <SubjectIcon name={subject.icon} size={28} />
                </div>
                <h2 className="subject-card__title">{subject.name}</h2>
                <p className="subject-card__tagline">{subject.tagline}</p>
                <p className="subject-card__desc">{subject.description}</p>
                <div className="subject-card__footer">
                  <span className="chip chip--accent">{summary.topics} Topics</span>
                  <span className="chip">{summary.simulations} Simulations</span>
                  <span className="soft" style={{ fontSize: 'var(--t-xs)', marginLeft: 'auto' }}>
                    {summary.classes} Classes →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    )
  }

  // Viewing a specific subject detail (`/subjects/:subjectId`)
  const summary = getSubjectSummaryCounts(currentSubject.id)

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Link to="/subjects" className="btn btn--ghost btn--sm" onClick={() => sound.playClick()}>
            <ArrowLeftIcon size={15} />
            All Subjects
          </Link>
          <Breadcrumb items={[{ label: 'Subjects', to: '/subjects' }, { label: currentSubject.name }]} />
        </div>
      </div>

      <div
        className="page-head__banner"
        style={{ ['--accent-color' as string]: currentSubject.accent, ['--accent-color-2' as string]: currentSubject.accent2 }}
      >
        <span className="page-head__banner-glyph">
          <SubjectIcon name={currentSubject.icon} size={28} />
        </span>
        <div style={{ minWidth: 0 }}>
          <h1>{currentSubject.name} Laboratory</h1>
          <p>{currentSubject.description}</p>
        </div>
        <div className="page-head__banner-stats">
          <div className="stat">
            <span className="stat__value">{summary.topics}</span>
            <span className="stat__label">Total Topics</span>
          </div>
          <div className="stat">
            <span className="stat__value">{summary.simulations}</span>
            <span className="stat__label">Simulations</span>
          </div>
        </div>
      </div>

      {/* Class Level Selector Bar */}
      <div className="toolbar" style={{ marginTop: 'var(--s-6)' }}>
        <div className="field">
          <span className="soft">
            <SearchIcon size={15} />
          </span>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${currentSubject.name} topics…`}
            aria-label="Search subject topics"
          />
        </div>

        <div className="segmented">
          <button
            type="button"
            className={`segmented__btn${selectedClass === 'all' ? ' is-active' : ''}`}
            onClick={() => {
              sound.playClick()
              setSelectedClass('all')
            }}
          >
            All Classes
          </button>
          {classes.map((cls) => {
            const hasTopicsInClass = topics.some((t) => t.classId === cls.id)
            if (!hasTopicsInClass) return null
            return (
              <button
                key={cls.id}
                type="button"
                className={`segmented__btn${selectedClass === cls.id ? ' is-active' : ''}`}
                onClick={() => {
                  sound.playClick()
                  setSelectedClass(cls.id)
                }}
              >
                {cls.title}
              </button>
            )
          })}
        </div>

        <span className="spacer" />
        <span className="soft" style={{ fontSize: 'var(--t-sm)' }}>
          {filteredTopics.length} of {topics.length} topics
        </span>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 'var(--s-6)' }}>
          <p className="empty-state__title">No {currentSubject.name} topics found</p>
          <p>Try clearing your search query or choosing "All Classes".</p>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            style={{ marginTop: 'var(--s-3)' }}
            onClick={() => {
              setSearchQuery('')
              setSelectedClass('all')
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div style={{ marginTop: 'var(--s-6)', display: 'flex', flexDirection: 'column', gap: 'var(--s-8)' }}>
          {classes.map((cls) => {
            const classTopics = groupedByClass.get(cls.id)
            if (!classTopics?.length) return null
            return (
              <section key={cls.id}>
                <div className="section-head" style={{ marginBottom: 'var(--s-3)' }}>
                  <div>
                    <p className="eyebrow" style={{ color: currentSubject.accent }}>
                      NCERT Curriculum
                    </p>
                    <h2 className="section-head__title">
                      {cls.title} · {currentSubject.name}
                    </h2>
                  </div>
                  <Link
                    to={`/classes/${cls.id}`}
                    className="btn btn--ghost btn--sm"
                    style={{ fontSize: 'var(--t-xs)' }}
                  >
                    View Class Overview
                    <ArrowRightIcon size={13} />
                  </Link>
                </div>

                <div className="grid grid--topics">
                  {classTopics.map((topic, index) => (
                    <TopicCard key={topic.id} topic={topic} index={index} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </div>
  )
}
