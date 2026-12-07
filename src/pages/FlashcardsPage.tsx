import { useState } from 'react'
import { Breadcrumb } from '../components/Breadcrumb'
import { FlashcardsModal } from '../components/FlashcardsModal'
import { classes, getAllTopicsForSubject, getTopics, getClass } from '../data'
import { sound } from '../services/audioService'
import type { ClassId, SubjectId, Topic } from '../data/types'

type ViewMode = 'subject' | 'class'

const coreDisciplines: Array<{ id: SubjectId; name: string; icon: string; accent: string }> = [
  { id: 'physics', name: 'Physics', icon: '⚛️', accent: 'var(--blue-400)' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪', accent: 'var(--amber-400)' },
  { id: 'biology', name: 'Biology', icon: '🌿', accent: 'var(--emerald-400)' },
  { id: 'mathematics', name: 'Mathematics', icon: '📐', accent: 'var(--purple-400)' },
  { id: 'computer-science', name: 'Computer Science', icon: '💻', accent: 'var(--cyan-400)' },
]

export function FlashcardsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('subject')
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('physics')
  const [selectedClass, setSelectedClass] = useState<ClassId>('class-9')
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null)

  const handleSelectMode = (mode: ViewMode) => {
    sound.playClick()
    setViewMode(mode)
  }

  const handleSelectSubject = (subjId: SubjectId) => {
    sound.playClick()
    setSelectedSubject(subjId)
  }

  const handleSelectClass = (clsId: ClassId) => {
    sound.playClick()
    setSelectedClass(clsId)
  }

  const displayedTopics: Topic[] =
    viewMode === 'subject'
      ? getAllTopicsForSubject(selectedSubject)
      : getTopics(selectedClass, 'science').concat(
          getTopics(selectedClass, 'physics'),
          getTopics(selectedClass, 'chemistry'),
          getTopics(selectedClass, 'biology'),
          getTopics(selectedClass, 'mathematics'),
          getTopics(selectedClass, 'computer-science')
        )

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Breadcrumb items={[{ label: 'Revision Hub' }]} />
        </div>
        <p className="eyebrow">Active Recall & NCERT Revision</p>
        <h1 className="page-head__title">Active Recall Revision Hub</h1>
        <p className="page-head__lede">
          Master key principles, laws, definitions, and mathematical equations with interactive spaced repetition
          flashcard decks organized by Subject Disciplines and Class Curricula.
        </p>
      </div>

      {/* Mode Switcher */}
      <div style={{ display: 'flex', gap: 'var(--s-2)', marginBottom: 'var(--s-4)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--s-3)' }}>
        <button
          type="button"
          className={`btn ${viewMode === 'subject' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => handleSelectMode('subject')}
          style={{ borderRadius: '999px' }}
        >
          By subject
        </button>
        <button
          type="button"
          className={`btn ${viewMode === 'class' ? 'btn--primary' : 'btn--ghost'}`}
          onClick={() => handleSelectMode('class')}
          style={{ borderRadius: '999px' }}
        >
          By class
        </button>
      </div>

      {/* Filter Selector Bar */}
      {viewMode === 'subject' ? (
        <div className="subject-pills-bar" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--s-2)' }}>
          {coreDisciplines.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`subject-pill-btn${selectedSubject === s.id ? ' is-active' : ''}`}
              onClick={() => handleSelectSubject(s.id)}
            >
              <span>{s.icon}</span> {s.name}
            </button>
          ))}
        </div>
      ) : (
        <div className="class-pills-bar">
          {classes.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`class-pill-btn${selectedClass === c.id ? ' is-active' : ''}`}
              onClick={() => handleSelectClass(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>
      )}

      {/* Topic Decks Grid */}
      <div className="revision-grid" style={{ marginTop: 'var(--s-6)' }}>
        {displayedTopics.map((topic) => {
          const cardCount = topic.keyConcepts.length + topic.formulas.length + topic.importantPoints.length
          const classInfo = getClass(topic.classId)
          return (
            <div key={topic.id} className="revision-card">
              <div className="revision-card__header">
                <span className="chip chip--accent">{classInfo?.title ?? topic.classId}</span>
                <span className="chip chip--muted">{topic.stream ? topic.stream.toUpperCase() : topic.subjectId.toUpperCase()}</span>
                <span className="mono" style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                  {cardCount} cards
                </span>
              </div>
              <h3 className="revision-card__title" style={{ marginTop: 'var(--s-2)' }}>{topic.title}</h3>
              <p className="revision-card__desc">{topic.description}</p>

              <div className="revision-card__footer">
                <button
                  type="button"
                  className="btn btn--primary btn--block"
                  onClick={() => {
                    sound.playClick()
                    setActiveTopic(topic)
                  }}
                >
                  Start flashcards
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {activeTopic && (
        <FlashcardsModal topic={activeTopic} isOpen={Boolean(activeTopic)} onClose={() => setActiveTopic(null)} />
      )}
    </div>
  )
}
