import { Link } from 'react-router-dom'
import { ClassCard } from '../components/ClassCard'
import { ArrowRightIcon, BeakerIcon, PlayCircleIcon } from '../components/icons'
import { classes, getClass, getPlatformCounts, getSubject, getTopic, simulationCatalog, topics } from '../data'
import { getProfile } from '../services/profileService'
import { getRecentTopics } from '../services/progressService'
import { useProgress } from '../services/useProgress'
import { formatRelativeTime } from '../utils/format'

const STEPS = [
  { title: 'Pick your class', desc: 'Everything you see is written for your year, not a generic textbook.' },
  { title: 'Choose a topic', desc: 'Each topic opens a virtual lab you can actually play with.' },
  { title: 'Change something', desc: 'Drag a slider, add force, heat the beaker. The scene responds instantly.' },
  { title: 'Read why', desc: 'Short explanations sit beside the experiment: never a wall of text.' },
]

export function Home() {
  useProgress()
  const counts = getPlatformCounts()
  const profile = getProfile()
  const recent = getRecentTopics(1)[0]
  const recentTopic = recent ? getTopic(recent.topicId) : undefined
  const featured = getTopic('c11-phy-laws-of-motion')

  const bookmarkedTopics = profile.bookmarks
    .map((id) => getTopic(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__inner">
          <div>
            <span className="hero__eyebrow">
              Classes 6 – 12
            </span>
            <h1 className="hero__title">
              Stop reading about science.
              <br />
              <em>Start experimenting with it.</em>
            </h1>
            <p className="hero__lede">
              Every topic on LabMate opens a working virtual simulation. Change the force, heat the beaker, adjust the
              voltage, then explore the interactive tutor and guided challenges.
            </p>
            <div className="hero__actions">
              <Link to="/classes" className="btn btn--primary btn--lg">
                Choose your class
                <ArrowRightIcon size={17} />
              </Link>
              <Link to="/simulations" className="btn btn--secondary btn--lg">
                <BeakerIcon size={17} />
                Browse simulations
              </Link>
              <Link to="/revision" className="btn btn--ghost btn--lg">
                📇 Revision Hub
              </Link>
            </div>
            <div className="hero__stats">
              <div className="hero__stat">
                <strong>{counts.classes}</strong>
                <span>Classes</span>
              </div>
              <div className="hero__stat">
                <strong>{counts.subjects}</strong>
                <span>Subjects</span>
              </div>
              <div className="hero__stat">
                <strong>{counts.topics}</strong>
                <span>Topics</span>
              </div>
              <div className="hero__stat">
                <strong>{counts.simulations}</strong>
                <span>Simulations</span>
              </div>
            </div>
          </div>

          {featured && (
            <div className="hero__panel">
              <div className="hero__panel-title">
                <span>Featured lab</span>
                <span>{getClass(featured.classId)?.title}</span>
              </div>
              <div className="hero__preview">
                <ForceIllustration />
              </div>
              <p style={{ fontWeight: 700, marginTop: 'var(--s-3)' }}>{featured.title}</p>
              <p style={{ fontSize: 'var(--t-sm)', color: 'rgba(255,255,255,0.78)' }}>
                Push a block, change its mass, and watch F = m × a decide how fast it speeds up.
              </p>
              <Link
                to={`/learn/${featured.classId}/${featured.subjectId}/${featured.id}`}
                className="btn btn--primary btn--block"
                style={{ marginTop: 'var(--s-4)' }}
              >
                <PlayCircleIcon size={17} />
                Open this lab
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Student Daily Challenge & Streak Shelf */}
      <div className="home-streak-shelf">
        <div className="home-streak-card">
          <div className="home-streak-icon">🔥</div>
          <div>
            <h3 className="home-streak-title">{profile.streak}-Day Learning Streak!</h3>
            <p className="home-streak-sub">
              You're level {profile.level} ({profile.levelTitle}). Experiment with a new lab today to earn +50 XP and keep
              your streak active.
            </p>
          </div>
        </div>

        <div className="home-daily-mission-card">
          <div className="home-daily-badge">Daily Mission</div>
          <p className="home-daily-desc">
            🎯 <strong>Master Ohm's Law Circuit:</strong> Achieve 0.50 A current using supply voltage & resistance.
          </p>
          <Link to="/learn/class-10/science/c10-sci-electricity" className="btn btn--primary btn--xs">
            Start Challenge →
          </Link>
        </div>
      </div>

      {/* Bookmarked Topics Shelf (if any) */}
      {bookmarkedTopics.length > 0 && (
        <section style={{ marginTop: 'var(--s-6)' }}>
          <div className="section-head">
            <div>
              <p className="eyebrow">Quick Access</p>
              <h2 className="section-head__title">⭐ Your Bookmarked Labs</h2>
            </div>
          </div>
          <div className="grid grid--topics">
            {bookmarkedTopics.map((topic) => {
              const subject = getSubject(topic.subjectId)
              return (
                <Link
                  key={topic.id}
                  to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
                  className="card card--interactive topic-card animate-in"
                  style={{
                    ['--accent-color' as string]: subject?.accent ?? 'var(--brand-500)',
                    ['--accent-color-2' as string]: subject?.accent2 ?? 'var(--accent-400)',
                  }}
                >
                  <div className="topic-card__top">
                    <h3 className="topic-card__title">{topic.title}</h3>
                  </div>
                  <p className="topic-card__desc">{topic.description}</p>
                  <div className="topic-card__footer">
                    <span className="chip chip--accent">{subject?.name}</span>
                    <span className="soft" style={{ fontSize: 'var(--t-xs)' }}>
                      {getClass(topic.classId)?.title}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {recentTopic && recent && (
        <Link
          to={`/learn/${recentTopic.classId}/${recentTopic.subjectId}/${recentTopic.id}`}
          className="resume-card"
          style={{
            ['--accent-color' as string]: getSubject(recentTopic.subjectId)?.accent ?? 'var(--brand-500)',
            ['--accent-color-2' as string]: getSubject(recentTopic.subjectId)?.accent2 ?? 'var(--accent-400)',
          }}
        >
          <span className="resume-card__icon">
            <PlayCircleIcon size={22} />
          </span>
          <div className="resume-card__body">
            <div className="resume-card__label">Continue where you left off</div>
            <div className="resume-card__title">{recentTopic.title}</div>
            <div className="resume-card__path">
              {getClass(recentTopic.classId)?.title} · {getSubject(recentTopic.subjectId)?.name} ·{' '}
              {formatRelativeTime(recent.lastOpened)}
            </div>
          </div>
          <span className="btn btn--secondary">
            Resume
            <ArrowRightIcon size={15} />
          </span>
        </Link>
      )}

      {/* Choose your class (Classes 6 to 12) */}
      <section style={{ marginTop: 'var(--s-6)' }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Start by choosing your class</p>
            <h2 className="section-head__title">Select Your Class</h2>
            <p className="section-head__sub">NCERT curriculum tailored for every grade level from Class 6 to Class 12.</p>
          </div>
          <Link to="/classes" className="btn btn--secondary btn--sm">
            All 7 classes
            <ArrowRightIcon size={14} />
          </Link>
        </div>
        <div className="grid grid--classes">
          {classes.map((level, index) => (
            <ClassCard key={level.id} level={level} index={index} />
          ))}
        </div>
      </section>

      <section style={{ marginTop: 'var(--s-8)' }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="section-head__title">Four steps, every single topic</h2>
          </div>
        </div>
        <div className="steps">
          {STEPS.map((step, index) => (
            <article key={step.title} className="step">
              <span className="step__num">{index + 1}</span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__desc">{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 'var(--s-9)' }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">Simulation library</p>
            <h2 className="section-head__title">{counts.simulations} labs you can open right now</h2>
          </div>
          <Link to="/simulations" className="btn btn--secondary btn--sm">
            Browse all
            <ArrowRightIcon size={14} />
          </Link>
        </div>
        <div className="grid grid--topics">
          {simulationCatalog.slice(0, 6).map((simulation, index) => {
            const topic = topics.find((t) => t.simulationId === simulation.id)
            const subject = getSubject(simulation.subjectId)
            if (!topic) return null
            return (
              <Link
                key={simulation.id}
                to={`/learn/${topic.classId}/${topic.subjectId}/${topic.id}`}
                className="card card--interactive topic-card animate-in"
                style={{
                  ['--accent-color' as string]: subject?.accent ?? 'var(--brand-500)',
                  ['--accent-color-2' as string]: subject?.accent2 ?? 'var(--accent-400)',
                  animationDelay: `${index * 40}ms`,
                }}
              >
                <div className="topic-card__top">
                  <h3 className="topic-card__title">{simulation.title}</h3>
                </div>
                <p className="topic-card__desc">{simulation.summary}</p>
                <div className="topic-card__footer">
                  <span className="chip chip--accent">{subject?.name}</span>
                  <span className="soft" style={{ fontSize: 'var(--t-xs)' }}>
                    {getClass(topic.classId)?.title}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function ForceIllustration() {
  return (
    <svg viewBox="0 0 320 150" width="100%" height="150" role="img" aria-label="Illustration of a force pushing a block">
      <defs>
        <linearGradient id="blockGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <line x1="16" y1="112" x2="304" y2="112" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line
          key={i}
          x1={24 + i * 38}
          y1="112"
          x2={16 + i * 38}
          y2="122"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
        />
      ))}
      <rect x="150" y="62" width="50" height="50" rx="8" fill="url(#blockGrad)" />
      <text x="175" y="93" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7c2d12" fontFamily="monospace">
        4 kg
      </text>
      <line x1="86" y1="80" x2="140" y2="80" stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" />
      <polygon points="150,80 136,73 136,87" fill="#67e8f9" />
      <text x="104" y="66" fontSize="12" fill="#67e8f9" fontFamily="monospace" fontWeight="700">
        F = 20 N
      </text>
      <line x1="212" y1="52" x2="266" y2="52" stroke="#86efac" strokeWidth="3" strokeLinecap="round" />
      <polygon points="274,52 262,46 262,58" fill="#86efac" />
      <text x="228" y="42" fontSize="11" fill="#86efac" fontFamily="monospace">
        a = 5 m/s²
      </text>
      <text x="16" y="28" fontSize="12" fill="rgba(255,255,255,0.9)" fontFamily="monospace">
        a = F ÷ m = 20 ÷ 4
      </text>
    </svg>
  )
}
