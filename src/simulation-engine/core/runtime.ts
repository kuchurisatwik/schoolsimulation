import { Emitter } from './emitter'
import type { PointerInfo, RunStatus, Sample, SimState, SimulationDefinition } from './types'

export interface RuntimeSnapshot<S extends SimState> {
  state: S
  status: RunStatus
  /** Simulated seconds since the last reset. */
  time: number
  speed: number
  samples: Sample[]
  /** How many times the student has touched a control on this run. */
  interactions: number
  /** Bumped on every state change so consumers can memoise cheaply. */
  version: number
}

export type RuntimeEvents = {
  change: { reason: 'control' | 'action' | 'pointer' | 'tick' | 'reset' }
  interaction: { key: string }
  status: RunStatus
  complete: void
}

const MAX_FRAME_DT = 0.05 // clamp so tab-switching never teleports the scene
const DEFAULT_MAX_SAMPLES = 900

/**
 * Owns the clock, the state and the history of one simulation.
 *
 * The runtime is framework-agnostic — React binds to it through
 * `react/useSimulation`, and the canvas subscribes to raw frames so the
 * animation never depends on React re-rendering.
 */
export class SimulationRuntime<S extends SimState> {
  readonly def: SimulationDefinition<S>
  readonly events = new Emitter<RuntimeEvents>()

  private state: S
  private status: RunStatus = 'idle'
  /** True when the clock stopped because `isComplete` went true, not by the student. */
  private settled = false
  private time = 0
  private speed = 1
  private samples: Sample[] = []
  private interactions = 0
  private version = 0

  private frame: number | null = null
  private lastFrameTime = 0
  private listeners = new Set<(snapshot: RuntimeSnapshot<S>) => void>()
  private snapshot: RuntimeSnapshot<S>

  constructor(def: SimulationDefinition<S>) {
    this.def = def
    this.state = def.createState()
    this.applyPatch(def.derive?.(this.state))
    this.snapshot = this.buildSnapshot()
    this.record(true)
  }

  /* ------------------------------------------------------------- reading */

  getSnapshot(): RuntimeSnapshot<S> {
    return this.snapshot
  }

  getState(): S {
    return this.state
  }

  /** Subscribe to every state change, including each animation frame. */
  subscribe(listener: (snapshot: RuntimeSnapshot<S>) => void): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  /* ------------------------------------------------------------ mutation */

  /** Apply a control change. */
  setValue(key: string, value: unknown): void {
    this.state = { ...this.state, [key]: value }
    this.applyPatch(this.def.onControlChange?.(this.state, key, value))
    this.applyPatch(this.def.derive?.(this.state))
    this.interactions += 1
    this.events.emit('interaction', { key })
    this.commit('control')
    // Cause and effect has to be immediate. Several simulations only express a
    // control change through `step` — move the heater slider on a stopped
    // States of Matter and literally nothing happens, which reads as a broken
    // control. So a change wakes a simulation that has never run, or one the
    // clock stopped by itself because it had settled. A simulation the student
    // paused on purpose stays paused.
    if (this.status !== 'running' && (this.status === 'idle' || this.settled)) this.play()
  }

  /** Fire an `action` control. */
  dispatch(actionId: string): void {
    this.applyPatch(this.def.onAction?.(this.state, actionId))
    this.applyPatch(this.def.derive?.(this.state))
    this.interactions += 1
    this.events.emit('interaction', { key: actionId })
    this.commit('action')
  }

  /** Forward a pointer event on the stage, in scene coordinates. */
  pointer(info: PointerInfo): void {
    if (!this.def.onPointer) return
    this.applyPatch(this.def.onPointer(this.state, info))
    this.applyPatch(this.def.derive?.(this.state))
    if (info.phase === 'down') {
      this.interactions += 1
      this.events.emit('interaction', { key: 'stage' })
    }
    this.commit('pointer')
  }

  /* ------------------------------------------------------------ transport */

  play(): void {
    if (this.status === 'running') return
    // Only rewind for a genuinely finished run. A settled equilibrium (a pH that
    // has stopped drifting, say) is not something to throw away.
    if (this.def.isComplete?.(this.state) && this.time > 0 && !this.settled) this.reset()
    this.settled = false
    this.status = 'running'
    this.lastFrameTime = typeof performance !== 'undefined' ? performance.now() : Date.now()
    this.events.emit('status', this.status)
    this.commit('tick')
    this.loop()
  }

  pause(): void {
    if (this.status !== 'running') return
    this.settled = false
    this.status = 'paused'
    this.stopLoop()
    this.events.emit('status', this.status)
    this.commit('tick')
  }

  toggle(): void {
    if (this.status === 'running') this.pause()
    else this.play()
  }

  /** Advance one small slice of time while paused - the "step" button. */
  stepOnce(dt = 0.1): void {
    if (this.status === 'running') this.pause()
    // Step is a discrete nudge, not playback, so it should move the clock by the
    // amount asked for regardless of the playback speed or the definition's
    // timeScale. Passing dt straight to advance() scaled it twice: change-lab
    // (timeScale 0.6) moved 0.06 s per press, and against a clock rounded to one
    // decimal place every other press appeared to do nothing at all.
    const scale = this.speed * (this.def.timeScale ?? 1)
    this.advance(scale > 0 ? dt / scale : dt)
    this.commit('tick')
  }

  reset(): void {
    this.stopLoop()
    this.status = 'idle'
    this.settled = false
    this.time = 0
    this.samples = []
    this.state = this.def.createState()
    this.applyPatch(this.def.derive?.(this.state))
    this.record(true)
    this.events.emit('status', this.status)
    this.commit('reset')
  }

  setSpeed(speed: number): void {
    this.speed = speed
    this.commit('control')
  }

  /**
   * Detach from the view: stops the clock and drops subscribers. The runtime
   * object stays usable, so a remount can simply subscribe again.
   */
  destroy(): void {
    this.stopLoop()
    this.listeners.clear()
    this.events.clear()
  }

  /* -------------------------------------------------------------- internal */

  private loop = (): void => {
    if (this.status !== 'running') return
    // The runtime also runs headlessly (smoke tests, the control sweep, SSR),
    // where there is no animation frame to schedule against. Those callers
    // drive time with stepOnce() instead, so simply not looping is correct.
    if (typeof requestAnimationFrame !== 'function') return
    this.frame = requestAnimationFrame(() => {
      const now = performance.now()
      const raw = (now - this.lastFrameTime) / 1000
      this.lastFrameTime = now
      this.advance(Math.min(raw, MAX_FRAME_DT))
      this.commit('tick')
      this.loop()
    })
  }

  private stopLoop(): void {
    if (this.frame !== null) {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(this.frame)
      this.frame = null
    }
  }

  private advance(realDt: number): void {
    const dt = realDt * this.speed * (this.def.timeScale ?? 1)
    if (dt <= 0) return
    this.time += dt
    this.applyPatch(this.def.step?.(this.state, dt))
    this.applyPatch(this.def.derive?.(this.state))
    this.record(false)

    if (this.def.isComplete?.(this.state) && this.status === 'running') {
      this.status = 'paused'
      this.settled = true
      this.stopLoop()
      this.events.emit('status', this.status)
      this.events.emit('complete', undefined)
    }
  }

  private record(force: boolean): void {
    if (!this.def.sample) return
    const sample = this.def.sample(this.state, this.time)
    if (!sample) return
    const last = this.samples[this.samples.length - 1]
    // Skip duplicate x values so graphs stay clean when paused.
    if (!force && last && Math.abs(last.t - sample.t) < 1e-6) return
    this.samples.push(sample)
    const max = this.def.maxSamples ?? DEFAULT_MAX_SAMPLES
    if (this.samples.length > max) this.samples.splice(0, this.samples.length - max)
  }

  /** Merge a returned patch; `undefined`/`void` means "state was mutated". */
  private applyPatch(patch: Partial<S> | void | undefined): void {
    if (patch && Object.keys(patch).length > 0) {
      this.state = { ...this.state, ...patch }
    }
  }

  private buildSnapshot(): RuntimeSnapshot<S> {
    return {
      state: this.state,
      status: this.status,
      time: this.time,
      speed: this.speed,
      samples: this.samples,
      interactions: this.interactions,
      version: this.version,
    }
  }

  private commit(reason: RuntimeEvents['change']['reason']): void {
    this.version += 1
    // A new object identity every commit — React and the canvas both rely on it.
    this.state = { ...this.state }
    this.snapshot = this.buildSnapshot()
    for (const listener of Array.from(this.listeners)) listener(this.snapshot)
    this.events.emit('change', { reason })
  }
}
