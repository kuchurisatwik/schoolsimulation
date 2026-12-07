import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { ArrowLeftIcon, SearchIcon, SubjectIcon } from '../components/icons'
import { TopicCard } from '../components/TopicCard'
import { bookLabel, bookUrl, getBook, getClass, getSubject, getSubjectCounts, getTopics } from '../data'
import type { ClassId, Difficulty, SubjectId } from '../data/types'
import { getStatus } from '../services/progressService'
import { useProgress } from '../services/useProgress'
import { NotFound } from './NotFound'

type StatusFilter = 'all' | 'not-started' | 'in-progress' | 'completed'

const DIFFICULTIES: Array<{ value: Difficulty | 'all'; label: string }> = [
  { value: 'all', label: 'All levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
]

const STREAM_META: Record<string, { label: string; icon: string; accent: string }> = {
  physics: { label: 'Physics', icon: 'atom', accent: 'var(--subj-physics)' },
  chemistry: { label: 'Chemistry', icon: 'flask', accent: 'var(--subj-chemistry)' },
  biology: { label: 'Biology', icon: 'leaf', accent: 'var(--subj-biology)' },
}

export function TopicSelection() {
  const { classId, subjectId } = useParams<{ classId: ClassId; subjectId: SubjectId }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const streamParam = searchParams.get('stream')

  const progress = useProgress()

  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [selectedStream, setSelectedStream] = useState<string>(() => streamParam ?? 'all')

  const level = getClass(classId)
  const subject = getSubject(subjectId)

  const topics = useMemo(
    () => (classId && subjectId ? getTopics(classId as ClassId, subjectId as SubjectId) : []),
    [classId, subjectId],
  )

  const availableStreams = useMemo(() => {
    const s = new Set<string>()
    for (const t of topics) {
      if (t.stream) s.add(t.stream)
    }
    return Array.from(s)
  }, [topics])

  const hasDifficulty = topics.some((topic) => topic.difficulty)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return topics.filter((topic) => {
      if (selectedStream !== 'all' && topic.stream !== selectedStream) return false
      if (difficulty !== 'all' && topic.difficulty !== difficulty) return false
      if (status !== 'all') {
        const current = getStatus(topic.id)
        if (status === 'completed' && current !== 'completed') return false
        if (status === 'not-started' && current !== 'not-started') return false
        if (status === 'in-progress' && (current === 'not-started' || current === 'completed')) return false
      }
      if (!needle) return true
      return (
        topic.title.toLowerCase().includes(needle) ||
        topic.description.toLowerCase().includes(needle) ||
        topic.tags.some((tag) => tag.includes(needle))
      )
    })
  }, [topics, query, difficulty, status, selectedStream, progress])

  // Group by stream when viewing All Streams in a multi-stream subject (like Science)
  const streamGroups = useMemo(() => {
    if (availableStreams.length <= 1 || selectedStream !== 'all' || query.trim()) {
      return null
    }
    const map = new Map<string, typeof filtered>()
    for (const t of filtered) {
      const st = t.stream ?? 'general'
      if (!map.has(st)) map.set(st, [])
      map.get(st)!.push(t)
    }
    return map
  }, [filtered, availableStreams, selectedStream, query])

  if (!level || !subject || !classId || !subjectId) {
    return <NotFound message="That subject is not available for this class." />
  }

  const counts = getSubjectCounts(classId as ClassId, subjectId as SubjectId)
  const book = getBook(classId as ClassId, subjectId as SubjectId)

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Link to={`/classes/${classId}`} className="btn btn--ghost btn--sm">
            <ArrowLeftIcon size={15} />
            {level.title}
          </Link>
          <Breadcrumb
            items={[
              { label: 'Classes', to: '/classes' },
              { label: level.title, to: `/classes/${classId}` },
              { label: subject.name },
            ]}
          />
        </div>
      </div>

      <div
        className="page-head__banner"
        style={{ ['--accent-color' as string]: subject.accent, ['--accent-color-2' as string]: subject.accent2 }}
      >
        <span className="page-head__banner-glyph">
          <SubjectIcon name={subject.icon} size={26} />
        </span>
        <div style={{ minWidth: 0 }}>
          <h1>
            {subject.name} · {level.title}
          </h1>
          <p>{subject.description}</p>
          {book && (
            <p style={{ marginTop: 6, fontSize: 'var(--t-xs)', fontWeight: 600 }}>
              Following NCERT{' '}
              <a
                href={bookUrl(book)}
                target="_blank"
                rel="noreferrer noopener"
                style={{ textDecoration: 'underline' }}
              >
                {bookLabel(book)}
              </a>{' '}
              · {book.chapterCount} chapters
            </p>
          )}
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
          <p className="eyebrow">Step 3 of 3</p>
          <h2 className="section-head__title">Pick a topic to explore</h2>
        </div>
      </div>

      <div className="toolbar">
        <div className="field">
          <span className="soft">
            <SearchIcon size={15} />
          </span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${subject.name.toLowerCase()} topics`}
            aria-label="Search topics"
          />
        </div>

        {/* Science Subject Stream Tabs (Physics, Chemistry, Biology) */}
        {availableStreams.length > 1 && (
          <div className="segmented">
            <button
              type="button"
              className={`segmented__btn${selectedStream === 'all' ? ' is-active' : ''}`}
              onClick={() => {
                setSelectedStream('all')
                setSearchParams({})
              }}
            >
              All Disciplines
            </button>
            {availableStreams.map((st) => {
              const meta = STREAM_META[st]
              const count = topics.filter((t) => t.stream === st).length
              return (
                <button
                  key={st}
                  type="button"
                  className={`segmented__btn${selectedStream === st ? ' is-active' : ''}`}
                  onClick={() => {
                    setSelectedStream(st)
                    setSearchParams({ stream: st })
                  }}
                >
                  {meta?.label ?? st} ({count})
                </button>
              )
            })}
          </div>
        )}

        {/* Difficulty filter for senior classes */}
        {hasDifficulty && (
          <div className="segmented">
            {DIFFICULTIES.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`segmented__btn${difficulty === item.value ? ' is-active' : ''}`}
                onClick={() => setDifficulty(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <div className="segmented">
          {(
            [
              { value: 'all', label: 'Any status' },
              { value: 'not-started', label: 'Not started' },
              { value: 'in-progress', label: 'Started' },
              { value: 'completed', label: 'Completed' },
            ] as Array<{ value: StatusFilter; label: string }>
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              className={`segmented__btn${status === item.value ? ' is-active' : ''}`}
              onClick={() => setStatus(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="spacer" />
        <span className="soft" style={{ fontSize: 'var(--t-sm)' }}>
          {filtered.length} of {topics.length} shown
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p className="empty-state__title">No topics match those filters</p>
          <p>Try clearing the search box or choosing “All Disciplines”.</p>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            style={{ marginTop: 'var(--s-4)' }}
            onClick={() => {
              setQuery('')
              setDifficulty('all')
              setStatus('all')
              setSelectedStream('all')
              setSearchParams({})
            }}
          >
            Clear filters
          </button>
        </div>
      ) : streamGroups ? (
        /* Grouped display by Subject Stream */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-8)', marginTop: 'var(--s-4)' }}>
          {Array.from(streamGroups.entries()).map(([st, streamTopicList]) => {
            const meta = STREAM_META[st]
            return (
              <section key={st}>
                <div className="section-head" style={{ marginBottom: 'var(--s-3)' }}>
                  <div>
                    <h3 className="section-head__title" style={{ fontSize: 'var(--t-lg)' }}>
                      {meta ? `${meta.label} Strand` : 'Topics'}
                    </h3>
                    <p className="section-head__sub">
                      {streamTopicList.length} {meta?.label ?? ''} laboratory topics
                    </p>
                  </div>
                </div>
                <div className="grid grid--topics">
                  {streamTopicList.map((topic, index) => (
                    <TopicCard key={topic.id} topic={topic} index={index} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div className="grid grid--topics">
          {filtered.map((topic, index) => (
            <TopicCard key={topic.id} topic={topic} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}

