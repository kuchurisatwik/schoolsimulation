import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Breadcrumb } from '../components/Breadcrumb'
import { CertificateModal } from '../components/CertificateModal'
import { ArrowRightIcon } from '../components/icons'
import { ProgressBar, StatusPill } from '../components/ProgressIndicator'
import { getClass, getPlatformCounts, getSubject, getTopic, topics } from '../data'
import { sound } from '../services/audioService'
import {
  ALL_ACHIEVEMENTS,
  getLevelInfo,
  getProfile,
  subscribeProfile,
  updateProfile,
  type StudentProfile,
} from '../services/profileService'
import { getCompletionRatio, getRecentTopics, getStatus, getSummary, getTopicProgress, resetAll } from '../services/progressService'
import { useProgress } from '../services/useProgress'
import { formatDuration, formatRelativeTime } from '../utils/format'

export function ProgressOverview() {
  useProgress()
  const summary = getSummary()
  const recent = getRecentTopics(20)
  const platform = getPlatformCounts()

  const [profile, setProfile] = useState<StudentProfile>(getProfile)
  const [certOpen, setCertOpen] = useState(false)
  const [achFilter, setAchFilter] = useState<'all' | 'unlocked' | 'locked'>('all')
  const [activeTab, setActiveTab] = useState<'student' | 'teacher'>('student')

  useEffect(() => {
    return subscribeProfile(setProfile)
  }, [])

  const levelInfo = getLevelInfo(profile.xp)

  const filteredAchievements = ALL_ACHIEVEMENTS.filter((a) => {
    const isUnlocked = profile.achievements.includes(a.id)
    if (achFilter === 'unlocked') return isUnlocked
    if (achFilter === 'locked') return !isUnlocked
    return true
  })

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-head__bar">
          <Breadcrumb items={[{ label: 'My Progress' }]} />
        </div>
        <p className="eyebrow">Academic Journey & Achievements</p>
        <h1 className="page-head__title">Student Progress & Mastery</h1>
        <p className="page-head__lede">
          Track your laboratory hours, guided challenges solved, quiz scores, XP leveling, and verified certificates.
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="progress-mode-tabs">
        <button
          type="button"
          className={`progress-tab-btn${activeTab === 'student' ? ' is-active' : ''}`}
          onClick={() => {
            sound.playClick()
            setActiveTab('student')
          }}
        >
          My progress
        </button>
        <button
          type="button"
          className={`progress-tab-btn${activeTab === 'teacher' ? ' is-active' : ''}`}
          onClick={() => {
            sound.playClick()
            setActiveTab('teacher')
            updateProfile({ isTeacherMode: true })
          }}
        >
          Teacher view
        </button>
      </div>

      {activeTab === 'student' && (
        <>
          {/* Profile Hero Card */}
          <div className="profile-hero-card">
            <div className="profile-hero__main">
              <span className="profile-hero__avatar">{profile.avatar}</span>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-3)' }}>
                  <h2 className="profile-hero__name">{profile.name}</h2>
                  <span className="chip chip--accent">
                    Level {levelInfo.level} · {levelInfo.title}
                  </span>
                </div>
                <p className="profile-hero__sub">
                  Target Grade: <strong>{profile.targetGrade.replace('class-', 'Class ')}</strong> · Active Streak:{' '}
                  <strong>🔥 {profile.streak} Days</strong>
                </p>
              </div>
            </div>

            <div className="profile-hero__xp-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--t-xs)', fontWeight: 600 }}>
                <span>⭐ {profile.xp} Total XP</span>
                <span>Next Tier: {levelInfo.nextLevelXp} XP</span>
              </div>
              <div className="profile-xp-bar" style={{ marginTop: 6 }}>
                <div className="profile-xp-fill" style={{ width: `${levelInfo.progressPercent}%` }} />
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm btn--block"
                style={{ marginTop: 'var(--s-3)' }}
                onClick={() => {
                  sound.playSuccess()
                  setCertOpen(true)
                }}
              >
                🏆 Generate Certificate of Mastery
              </button>
            </div>
          </div>

          {/* Quick Metrics Tiles */}
          <div className="progress-summary" style={{ marginTop: 'var(--s-6)' }}>
            <div className="summary-tile">
              <div className="summary-tile__value">
                {summary.started}
                <span className="soft" style={{ fontSize: 'var(--t-lg)' }}>
                  /{platform.topics}
                </span>
              </div>
              <div className="summary-tile__label">Topics Opened</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">{summary.explored}</div>
              <div className="summary-tile__label">Labs Explored</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">{profile.missionsCompleted}</div>
              <div className="summary-tile__label">Challenges Solved</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">{profile.quizzesCompleted}</div>
              <div className="summary-tile__label">Quizzes Completed</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value" style={{ fontSize: 'var(--t-xl)' }}>
                {formatDuration(summary.totalTimeMs)}
              </div>
              <div className="summary-tile__label">Time in Labs</div>
            </div>
          </div>

          {/* Achievements Grid Section */}
          <div className="section-head" style={{ marginTop: 'var(--s-8)' }}>
            <div>
              <h2 className="section-head__title">
                🏆 Scientific Achievements ({profile.achievements.length} / {ALL_ACHIEVEMENTS.length})
              </h2>
              <p className="section-head__sub">Unlock badges by solving challenges, running experiments, and acing quizzes.</p>
            </div>

            <div className="ach-filter-group">
              <button
                type="button"
                className={`btn btn--xs ${achFilter === 'all' ? 'btn--primary' : 'btn--ghost'}`}
                onClick={() => setAchFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={`btn btn--xs ${achFilter === 'unlocked' ? 'btn--primary' : 'btn--ghost'}`}
                onClick={() => setAchFilter('unlocked')}
              >
                Unlocked ({profile.achievements.length})
              </button>
              <button
                type="button"
                className={`btn btn--xs ${achFilter === 'locked' ? 'btn--primary' : 'btn--ghost'}`}
                onClick={() => setAchFilter('locked')}
              >
                Locked
              </button>
            </div>
          </div>

          <div className="achievements-card-grid">
            {filteredAchievements.map((ach) => {
              const isUnlocked = profile.achievements.includes(ach.id)
              return (
                <div key={ach.id} className={`ach-badge-card${isUnlocked ? ' is-unlocked' : ''}`}>
                  <span className="ach-badge-icon">{ach.icon}</span>
                  <div style={{ flex: 1 }}>
                    <h4 className="ach-badge-title">{ach.title}</h4>
                    <p className="ach-badge-desc">{ach.description}</p>
                  </div>
                  <span className={`ach-status-tag${isUnlocked ? ' is-done' : ''}`}>
                    {isUnlocked ? '✓ Unlocked' : 'Locked'}
                  </span>
                </div>
              )
            })}
          </div>

          {/* History List Section */}
          <div className="section-head" style={{ marginTop: 'var(--s-8)' }}>
            <div>
              <h2 className="section-head__title">Recently Opened Virtual Labs</h2>
              <p className="section-head__sub">Chronological experiment logs on this device.</p>
            </div>
            {recent.length > 0 && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  sound.playAlert()
                  if (window.confirm('Clear all saved progress on this device?')) resetAll()
                }}
              >
                Clear All Progress
              </button>
            )}
          </div>

          {recent.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">No labs opened yet</p>
              <p>Pick any topic from the classes library and start experimenting!</p>
              <Link to="/classes" className="btn btn--primary" style={{ marginTop: 'var(--s-4)' }}>
                Choose a Class
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          ) : (
            <div className="history-list">
              {recent.map((entry) => {
                const topic = getTopic(entry.topicId)
                if (!topic) return null
                const subject = getSubject(topic.subjectId)
                return (
                  <Link
                    key={entry.topicId}
                    to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
                    className="history-row"
                    style={{
                      ['--accent-color' as string]: subject?.accent ?? 'var(--brand-500)',
                      ['--accent-color-2' as string]: subject?.accent2 ?? 'var(--accent-400)',
                    }}
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div className="history-row__title">{topic.title}</div>
                      <div className="history-row__path">
                        {getClass(topic.classId)?.title} · {subject?.name} · {formatRelativeTime(entry.lastOpened)}
                      </div>
                      <div style={{ maxWidth: 220, marginTop: 6 }}>
                        <ProgressBar value={getCompletionRatio(topic.id)} />
                      </div>
                    </div>
                    <div className="history-row__meta">
                      <span>{entry.interactions} experiments</span>
                      <span>{entry.sessions} visits</span>
                      <span>{formatDuration(entry.timeSpentMs)}</span>
                      <StatusPill status={entry.status} />
                    </div>
                  </Link>
                )
              })}
            </div>
          )}
        </>
      )}

      {activeTab === 'teacher' && (
        <div className="teacher-analytics-dashboard">
          <div className="teacher-banner">
            <div>
              <h3>Classroom gradebook</h3>
              <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
                Class performance analytics, topic coverage distribution, and student report logs.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => {
                sound.playSuccess()
                window.print()
              }}
            >
              Print gradebook
            </button>
          </div>

          <div className="teacher-stats-row">
            <div className="summary-tile">
              <div className="summary-tile__value">
                {summary.completed} / {platform.topics}
              </div>
              <div className="summary-tile__label">Topics Completed</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">
                {Math.round((summary.completed / (platform.topics || 1)) * 100)}%
              </div>
              <div className="summary-tile__label">Class Mastery Rate</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">{profile.perfectQuizzes}</div>
              <div className="summary-tile__label">Perfect Quiz Scores</div>
            </div>
            <div className="summary-tile">
              <div className="summary-tile__value">{profile.reportsGenerated}</div>
              <div className="summary-tile__label">Submitted Reports</div>
            </div>
          </div>

          <div className="teacher-table-wrap" style={{ marginTop: 'var(--s-6)' }}>
            <h3 style={{ marginBottom: 'var(--s-3)' }}>NCERT Syllabus Completion Matrix</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Class Level</th>
                  <th>Subject</th>
                  <th>Topic</th>
                  <th>Status</th>
                  <th>Experiments Run</th>
                  <th>Time Spent</th>
                </tr>
              </thead>
              <tbody>
                {topics.map((t) => {
                  // Real per-topic figures. This table previously showed a
                  // hardcoded "12+" for every started topic and the topic's
                  // *estimated* duration in a column headed "Time Spent".
                  const entry = getTopicProgress(t.id)
                  const started = getCompletionRatio(t.id) > 0
                  return (
                    <tr key={t.id}>
                      <td>{getClass(t.classId)?.title}</td>
                      <td>{getSubject(t.subjectId)?.name}</td>
                      <td>
                        <strong>{t.title}</strong>
                      </td>
                      <td>
                        <StatusPill status={getStatus(t.id)} />
                      </td>
                      <td className="mono">{entry?.interactions ?? 0}</td>
                      <td className="mono">{started ? formatDuration(entry?.timeSpentMs ?? 0) : '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      <CertificateModal
        title={`Class ${profile.targetGrade.replace('class-', '')} Science & Mathematics Curriculum`}
        subtitle="Virtual Laboratory Experiments & Physics Simulations"
        isOpen={certOpen}
        onClose={() => setCertOpen(false)}
      />
    </div>
  )
}
