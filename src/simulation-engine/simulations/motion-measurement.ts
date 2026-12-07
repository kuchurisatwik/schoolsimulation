import { arrow, badge, circle, ground, rect, ruler, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Motion and Measurement (Class 6).
 * A walker crosses a measured track at a chosen steady speed. The point is
 * to feel that time = distance ÷ speed before ever writing the formula.
 */

type State = {
  speed: number
  distance: number
  showRuler: boolean
  position: number
  elapsed: number
  predictedTime: number
  finished: boolean
  /** Seconds spent resting after arriving. */
  restTime: number
}

const SCENE = { width: 760, height: 330 }
const ORIGIN_X = 60
const TRACK_PX = SCENE.width - ORIGIN_X - 60
const GROUND_Y = 236

const createState = (): State => ({
  speed: 2,
  distance: 12,
  showRuler: true,
  position: 0,
  elapsed: 0,
  predictedTime: 6,
  finished: false,
  restTime: 0,
})

export const motionMeasurement: SimulationDefinition<State> = {
  id: 'motion-measurement',
  title: 'Distance, Time and Speed',
  summary: 'Set how fast the walker moves and how far they go: then time the journey.',
  subjectId: 'physics',
  tags: ['motion', 'speed', 'distance', 'time', 'measurement', 'uniform motion'],

  scene: { ...SCENE, grid: 38 },
  hasClock: true,
  hint: 'Pick a speed and a distance, then press Start and watch the clock.',

  variables: [
    { key: 'speed', label: 'Speed', unit: 'm/s', role: 'input' },
    { key: 'distance', label: 'Distance', unit: 'm', role: 'input' },
    { key: 'elapsed', label: 'Time taken', unit: 's', role: 'state' },
    { key: 'predictedTime', label: 'Predicted time', unit: 's', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'speed',
      label: 'Speed',
      min: 0.5,
      max: 8,
      step: 0.5,
      unit: 'm/s',
      tooltip: 'How many metres the walker covers every second.',
      hint: 'faster → less time',
    },
    {
      kind: 'slider',
      key: 'distance',
      label: 'Distance to cover',
      min: 2,
      max: 20,
      step: 1,
      unit: 'm',
      tooltip: 'The length of the journey.',
      hint: 'farther → more time',
    },
    { kind: 'toggle', key: 'showRuler', label: 'Show measuring tape' },
  ],

  readouts: [
    { key: 'speed', label: 'Speed', unit: 'm/s', digits: 1 },
    { key: 'distance', label: 'Distance', unit: 'm', digits: 0 },
    {
      key: 'predictedTime',
      label: 'Time = d ÷ v',
      unit: 's',
      digits: 1,
      primary: true,
      note: (s) => `${s.distance} ÷ ${s.speed}`,
    },
    { key: 'elapsed', label: 'Stopwatch', unit: 's', digits: 1 },
    { key: 'position', label: 'Covered so far', unit: 'm', digits: 1 },
  ],

  graphs: [
    {
      id: 'd-t',
      title: 'Distance against time',
      xLabel: 'time (s)',
      yLabel: 'distance (m)',
      mode: 'history',
      series: [{ key: 'd', label: 'Distance covered', color: '#0ea5e9' }],
      height: 160,
    },
  ],

  createState,

  derive: (s) => ({ predictedTime: s.distance / s.speed }),

  step: (s, dt) => {
    // Arrived — the walker stops and stands there breathing.
    if (s.position >= s.distance) return { finished: true, restTime: s.restTime + dt }
    return {
      position: clamp(s.position + s.speed * dt, 0, s.distance),
      elapsed: s.elapsed + dt,
    }
  },

  onControlChange: (_s, key) => {
    // Changing the setup restarts the run — otherwise the stopwatch lies.
    if (key === 'speed' || key === 'distance') return { position: 0, elapsed: 0, finished: false }
  },

  isComplete: (s) => s.position >= s.distance,

  sample: (s, t) => ({ t: Number(t.toFixed(2)), d: s.position }),

  build: (s, ctx): SceneNode[] => {
    const pxPerM = TRACK_PX / Math.max(s.distance, 1)
    const x = ORIGIN_X + s.position * pxPerM
    const nodes: SceneNode[] = []

    nodes.push(...ground(GROUND_Y, 24, SCENE.width - 24, ctx.inkSoft))

    // Start and finish flags
    nodes.push(
      rect({ x: ORIGIN_X - 2, y: GROUND_Y - 74, w: 3, h: 74, fill: ctx.inkSoft, opacity: 0.6 }),
      text({ x: ORIGIN_X, y: GROUND_Y - 82, text: 'START', size: 10, fill: ctx.inkSoft, align: 'center' }),
      rect({ x: ORIGIN_X + TRACK_PX, y: GROUND_Y - 74, w: 3, h: 74, fill: '#16a34a', opacity: 0.8 }),
      text({
        x: ORIGIN_X + TRACK_PX,
        y: GROUND_Y - 82,
        text: `${s.distance} m`,
        size: 11,
        fill: '#16a34a',
        align: 'center',
        font: 'mono',
      }),
    )

    if (s.showRuler) {
      nodes.push(
        ...ruler({
          x: ORIGIN_X,
          y: GROUND_Y + 30,
          length: TRACK_PX,
          pxPerUnit: pxPerM,
          step: Math.max(1, Math.round(s.distance / 8)),
          color: ctx.inkSoft,
          unit: 'm',
        }),
      )
    }

    // The walker — a simple stick figure whose legs swing with distance covered
    const swing = Math.sin(s.position * 3) * 9
    nodes.push(
      circle({ x, y: GROUND_Y - 60 + (s.finished ? Math.sin(s.restTime * 3.4) * 1.6 : 0), r: 11, fill: ctx.accent }),
      rect({ x: x - 3, y: GROUND_Y - 49, w: 6, h: 28, r: 3, fill: ctx.accent }),
      { type: 'line', x1: x, y1: GROUND_Y - 21, x2: x + swing, y2: GROUND_Y, stroke: ctx.accent, strokeWidth: 4 },
      { type: 'line', x1: x, y1: GROUND_Y - 21, x2: x - swing, y2: GROUND_Y, stroke: ctx.accent, strokeWidth: 4 },
      { type: 'line', x1: x, y1: GROUND_Y - 44, x2: x + swing * 0.8, y2: GROUND_Y - 28, stroke: ctx.accent, strokeWidth: 3 },
    )

    if (s.speed > 0 && !s.finished) {
      nodes.push(
        arrow({
          x1: x + 16,
          y1: GROUND_Y - 66,
          x2: x + 16 + s.speed * 14,
          y2: GROUND_Y - 66,
          stroke: '#16a34a',
          strokeWidth: 3,
          head: 9,
          label: `${s.speed} m/s`,
        }),
      )
    }

    nodes.push(
      badge({
        x: 24,
        y: 32,
        label: `time = distance ÷ speed = ${s.distance} ÷ ${s.speed} = ${(s.distance / s.speed).toFixed(1)} s`,
        color: ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.05)',
        size: 13,
        align: 'left',
      }),
      badge({
        x: SCENE.width - 24,
        y: 32,
        label: `⏱ ${s.elapsed.toFixed(1)} s`,
        color: ctx.ink,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 15,
        align: 'right',
      }),
    )

    if (s.position >= s.distance) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 72,
          label: `Arrived in ${s.elapsed.toFixed(1)} s: exactly ${s.distance} ÷ ${s.speed}`,
          color: '#16a34a',
          plate: ctx.dark ? 'rgba(22,163,74,0.16)' : 'rgba(22,163,74,0.12)',
          size: 12,
        }),
      )
    }

    return nodes
  },
}
