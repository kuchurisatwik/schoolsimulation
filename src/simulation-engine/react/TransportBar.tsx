import { formatSeconds } from '../core/format'
import type { SimulationRuntime } from '../core/runtime'
import type { RunStatus, SimState } from '../core/types'

interface TransportProps<S extends SimState> {
  runtime: SimulationRuntime<S>
  status: RunStatus
  time: number
  speed: number
  /** Simulations without a clock only get a Reset button. */
  hasClock: boolean
  /** Control changes so far — used to know whether there is anything to reset. */
  interactions: number
}

const SPEEDS = [0.25, 0.5, 1, 2]

export function TransportBar<S extends SimState>({
  runtime,
  status,
  time,
  speed,
  hasClock,
  interactions,
}: TransportProps<S>) {
  const running = status === 'running'
  // An untouched simulation has nothing to reset. Leaving the button live meant
  // a student could press it, see nothing happen, and reasonably conclude it
  // was broken.
  const pristine = status === 'idle' && time === 0 && interactions === 0

  return (
    <div className="sim__transport">
      {hasClock && (
        <>
          <button type="button" className="btn btn--primary" onClick={() => runtime.toggle()}>
            {running ? <PauseIcon /> : <PlayIcon />}
            {/* A clock still at zero has never run, whatever the internal status
                says — several simulations auto-pause on the first frame because
                they start at equilibrium, and "Resume" there is meaningless. */}
            {running ? 'Pause' : status === 'paused' && time > 0 ? 'Resume' : 'Start'}
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => runtime.stepOnce(0.1)}
            title="Advance 0.1 s"
          >
            <StepIcon />
            Step
          </button>
        </>
      )}
      <button
        type="button"
        className="btn btn--secondary"
        onClick={() => runtime.reset()}
        disabled={pristine}
        title={pristine ? 'Nothing to reset yet' : 'Back to the starting setup'}
      >
        <ResetIcon />
        Reset
      </button>

      <span className="sim__transport-spacer" />

      {hasClock && (
        <>
          <span className="speed-control">
            <span className="mono">t = {formatSeconds(time)}</span>
          </span>
          <span className="speed-control">
            Speed
            <span className="segmented">
              {SPEEDS.map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`segmented__btn${speed === value ? ' is-active' : ''}`}
                  onClick={() => runtime.setSpeed(value)}
                >
                  {value}×
                </button>
              ))}
            </span>
          </span>
        </>
      )}
    </div>
  )
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4.5 2.8v10.4a.6.6 0 0 0 .93.5l8-5.2a.6.6 0 0 0 0-1l-8-5.2a.6.6 0 0 0-.93.5Z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <rect x="3.5" y="2.5" width="3.5" height="11" rx="1" />
      <rect x="9" y="2.5" width="3.5" height="11" rx="1" />
    </svg>
  )
}

function StepIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M3.5 3.2v9.6a.6.6 0 0 0 .93.5l6.4-4.8a.6.6 0 0 0 0-1L4.43 2.7a.6.6 0 0 0-.93.5Z" />
      <rect x="11.5" y="2.6" width="2" height="10.8" rx="1" />
    </svg>
  )
}

function ResetIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13 8a5 5 0 1 1-1.6-3.66"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M13.2 1.8v3.2H10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
