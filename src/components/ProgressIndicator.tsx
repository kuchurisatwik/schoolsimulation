import { STATUS_LABELS, type TopicStatus } from '../services/progressService'
import { CheckIcon } from './icons'

/** A thin bar. Colour comes from the surrounding `--accent-color`. */
export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progress'}
    >
      <span className="progress-bar__fill" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** A compact ring used on topic cards. */
export function ProgressRing({ value, size = 34 }: { value: number; size?: number }) {
  const pct = Math.min(1, Math.max(0, value))
  const stroke = 3.5
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  return (
    <div className="progress-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--surface-inset)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--accent-color, var(--brand-500))"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 380ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <span className="progress-ring__label">{Math.round(pct * 100)}</span>
    </div>
  )
}

export function StatusPill({ status }: { status: TopicStatus }) {
  return (
    <span className={`status-pill status-pill--${status}`}>
      {status === 'completed' ? <CheckIcon size={12} /> : <span className="chip__dot" />}
      {STATUS_LABELS[status]}
    </span>
  )
}

export function DifficultyMeter({ level }: { level: 'beginner' | 'intermediate' | 'advanced' }) {
  return (
    <span className={`difficulty difficulty--${level}`} title={`Difficulty: ${level}`}>
      <span className="difficulty__bars">
        <span className="difficulty__bar" />
        <span className="difficulty__bar" />
        <span className="difficulty__bar" />
      </span>
      {level.charAt(0).toUpperCase() + level.slice(1)}
    </span>
  )
}
