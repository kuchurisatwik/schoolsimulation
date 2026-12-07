import { arrow, badge, circle, ground, rect, ruler, text } from '../objects/primitives'
import { clamp, displacementAfter, velocityAfter } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Motion (Class 9).
 * A car with a chosen initial velocity and constant acceleration. The two
 * graphs are the lesson: a straight v–t line and a curved s–t line come from
 * the same run.
 */

type State = {
  u: number
  a: number
  showEquations: boolean
  v: number
  s: number
  elapsed: number
  /** Where the tyres left marks — recorded during hard braking. */
  skidMarks: number[]
}

const SCENE = { width: 760, height: 340 }
const ORIGIN_X = 50
const TRACK_M = 120
const PX_PER_M = (SCENE.width - ORIGIN_X - 40) / TRACK_M
const ROAD_Y = 232

const createState = (): State => ({
  u: 5,
  a: 2,
  showEquations: true,
  v: 5,
  s: 0,
  elapsed: 0,
  skidMarks: [],
})

export const kinematicsGraphs: SimulationDefinition<State> = {
  id: 'kinematics-graphs',
  title: 'Motion Graphs',
  summary: 'Set the starting velocity and the acceleration, then read the story off both graphs.',
  subjectId: 'physics',
  tags: ['motion', 'velocity', 'acceleration', 'graph', 'kinematics', 'equations of motion'],

  scene: { ...SCENE, grid: 38 },
  hasClock: true,
  hint: 'Try a negative acceleration: watch the car slow down and the v–t line fall.',

  variables: [
    { key: 'u', label: 'Initial velocity', unit: 'm/s', role: 'input' },
    { key: 'a', label: 'Acceleration', unit: 'm/s²', role: 'input' },
    { key: 'v', label: 'Velocity now', unit: 'm/s', role: 'state' },
    { key: 's', label: 'Displacement', unit: 'm', role: 'state' },
  ],

  controls: [
    { kind: 'slider', key: 'u', label: 'Initial velocity (u)', min: 0, max: 30, step: 1, unit: 'm/s' },
    {
      kind: 'slider',
      key: 'a',
      label: 'Acceleration (a)',
      min: -5,
      max: 6,
      step: 0.5,
      unit: 'm/s²',
      tooltip: 'Negative acceleration means the car is slowing down.',
      hint: 'negative = braking',
    },
    { kind: 'toggle', key: 'showEquations', label: 'Show the equations on stage' },
  ],

  readouts: [
    { key: 'elapsed', label: 'Time', unit: 's', digits: 1 },
    {
      key: 'v',
      label: 'Velocity',
      unit: 'm/s',
      digits: 2,
      primary: true,
      note: (s) => `v = ${s.u} + (${s.a})(${s.elapsed.toFixed(1)})`,
    },
    {
      key: 's',
      label: 'Displacement',
      unit: 'm',
      digits: 1,
      note: () => 's = ut + ½at²',
    },
    {
      key: 'stopTime',
      label: 'Stops after',
      value: (s) => (s.a < 0 && s.u > 0 ? (s.u / -s.a).toFixed(1) : '—'),
      unit: 's',
      note: (s) => (s.a < 0 && s.u > 0 ? `distance ${(-(s.u * s.u) / (2 * s.a)).toFixed(1)} m` : 'not decelerating'),
    },
  ],

  graphs: [
    {
      id: 'v-t',
      title: 'Velocity–time  (slope = acceleration)',
      xLabel: 'time (s)',
      yLabel: 'v (m/s)',
      mode: 'history',
      series: [{ key: 'v', label: 'Velocity', color: '#2563eb' }],
      height: 160,
    },
    {
      id: 's-t',
      title: 'Distance–time  (slope = velocity)',
      xLabel: 'time (s)',
      yLabel: 's (m)',
      mode: 'history',
      series: [{ key: 's', label: 'Displacement', color: '#16a34a' }],
      height: 160,
    },
  ],

  createState,

  step: (s, dt) => {
    if (s.s >= TRACK_M) return
    const elapsed = s.elapsed + dt
    const v = velocityAfter(s.u, s.a, elapsed)
    // Once a braking car reaches zero it stays stopped rather than reversing.
    if (v <= 0 && s.a < 0) {
      const stopTime = s.u / -s.a
      return { elapsed, v: 0, s: displacementAfter(s.u, s.a, stopTime) }
    }
    const position = clamp(displacementAfter(s.u, s.a, elapsed), 0, TRACK_M)
    // Hard braking with the wheels still turning lays down rubber.
    const skidMarks =
      s.a < -1.5 && v > 0.5 && (s.skidMarks.length === 0 || position - s.skidMarks[s.skidMarks.length - 1] > 1.5)
        ? [...s.skidMarks, position]
        : s.skidMarks
    return { elapsed, v, s: position, skidMarks }
  },

  onControlChange: (s, key) => {
    if (key === 'u' || key === 'a') return { elapsed: 0, s: 0, v: s.u, skidMarks: [] }
  },

  isComplete: (s) => s.s >= TRACK_M || (s.a < 0 && s.v <= 0 && s.elapsed > 0.2),

  sample: (s, t) => ({ t: Number(t.toFixed(2)), v: s.v, s: s.s }),

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const x = ORIGIN_X + s.s * PX_PER_M

    nodes.push(...ground(ROAD_Y, 20, SCENE.width - 20, ctx.inkSoft))
    nodes.push(
      ...ruler({
        x: ORIGIN_X,
        y: ROAD_Y + 32,
        length: TRACK_M * PX_PER_M,
        pxPerUnit: PX_PER_M,
        step: 20,
        color: ctx.inkSoft,
        unit: 'm',
      }),
    )

    // Rubber left on the road by hard braking — it stays there.
    for (const mark of s.skidMarks) {
      const mx = ORIGIN_X + mark * PX_PER_M
      nodes.push(
        rect({ x: mx - 16, y: ROAD_Y - 5, w: 26, h: 3, r: 1.5, fill: ctx.dark ? '#1f2937' : '#334155', opacity: 0.55 }),
      )
    }

    // Car
    const carW = 62
    const carH = 26
    nodes.push(
      rect({ x: x - carW / 2, y: ROAD_Y - carH - 8, w: carW, h: carH, r: 7, fill: ctx.accent, shadow: true }),
      rect({ x: x - carW / 2 + 12, y: ROAD_Y - carH - 20, w: 34, h: 14, r: 5, fill: ctx.accent, opacity: 0.8 }),
      circle({ x: x - 16, y: ROAD_Y - 6, r: 8, fill: ctx.dark ? '#1f2937' : '#334155' }),
      circle({ x: x + 16, y: ROAD_Y - 6, r: 8, fill: ctx.dark ? '#1f2937' : '#334155' }),
    )

    // Brake lights come on whenever the car is decelerating.
    if (s.a < 0 && s.v > 0) {
      nodes.push(
        rect({ x: x - carW / 2 - 3, y: ROAD_Y - carH - 2, w: 5, h: 8, r: 2, fill: '#ef4444' }),
        circle({ x: x - carW / 2 - 1, y: ROAD_Y - carH + 2, r: 9, fill: '#ef4444', opacity: 0.28 }),
      )
    }

    // Velocity and acceleration vectors
    if (s.v > 0.05) {
      nodes.push(
        arrow({
          x1: x + carW / 2 + 6,
          y1: ROAD_Y - 48,
          x2: x + carW / 2 + 6 + Math.min(150, s.v * 5),
          y2: ROAD_Y - 48,
          stroke: '#2563eb',
          strokeWidth: 3.5,
          head: 10,
          label: `v = ${s.v.toFixed(1)} m/s`,
        }),
      )
    }
    if (Math.abs(s.a) > 0.01) {
      const len = Math.min(110, Math.abs(s.a) * 18)
      const dir = Math.sign(s.a)
      nodes.push(
        arrow({
          x1: x,
          y1: ROAD_Y - 84,
          x2: x + dir * len,
          y2: ROAD_Y - 84,
          stroke: s.a > 0 ? '#16a34a' : '#ef4444',
          strokeWidth: 3,
          head: 9,
          label: `a = ${s.a} m/s²`,
        }),
      )
    }

    if (s.showEquations) {
      nodes.push(
        text({ x: 30, y: 44, text: `v = u + at  →  ${s.v.toFixed(2)} m/s`, size: 14, fill: ctx.ink, align: 'left', font: 'math' }),
        text({
          x: 30,
          y: 70,
          text: `s = ut + ½at²  →  ${s.s.toFixed(1)} m`,
          size: 14,
          fill: ctx.ink,
          align: 'left',
          font: 'math',
        }),
        text({
          x: 30,
          y: 96,
          text: `v² = u² + 2as  →  ${(s.u * s.u + 2 * s.a * s.s).toFixed(0)}`,
          size: 14,
          fill: ctx.inkSoft,
          align: 'left',
          font: 'math',
        }),
      )
    }

    nodes.push(
      badge({
        x: SCENE.width - 30,
        y: 44,
        label: `t = ${s.elapsed.toFixed(1)} s`,
        color: ctx.ink,
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 15,
        align: 'right',
      }),
    )

    if (s.a < 0 && s.v <= 0.001 && s.elapsed > 0.2) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 116,
          label: `Came to rest after ${s.s.toFixed(1)} m`,
          color: '#ef4444',
          plate: ctx.dark ? 'rgba(239,68,68,0.16)' : 'rgba(239,68,68,0.1)',
          size: 13,
        }),
      )
    }

    return nodes
  },
}
