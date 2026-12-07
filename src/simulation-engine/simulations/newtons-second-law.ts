import { arrow, badge, circle, ground, line, rect, ruler, text } from '../objects/primitives'
import { G, clamp, integrate } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Newton's Second Law — the reference simulation.
 *
 * A block on a track. The student sets the applied force, the mass and the
 * friction, presses Start, and watches F = ma play out: the acceleration
 * readout, the length of the force arrows, the velocity trace and the
 * a-versus-F line all update from the same three numbers.
 */

type State = {
  /** Inputs */
  force: number
  mass: number
  friction: number
  showVectors: boolean
  /** Derived */
  frictionForce: number
  netForce: number
  acceleration: number
  /** Motion state */
  velocity: number
  position: number
  trail: number[]
  /** Friction does work on the track and warms it — 0 to 1. */
  trackHeat: number
  /** Squash on impact with the 10 m barrier, then it settles. */
  impact: number
}

const TRACK_LENGTH = 10 // metres
const SCENE = { width: 760, height: 380 }
const ORIGIN_X = 70
const PX_PER_M = (SCENE.width - ORIGIN_X - 50) / TRACK_LENGTH
const GROUND_Y = 286

const createState = (): State => ({
  force: 20,
  mass: 4,
  friction: 0.1,
  showVectors: true,
  frictionForce: 0,
  netForce: 0,
  acceleration: 0,
  velocity: 0,
  position: 0,
  trail: [],
  trackHeat: 0,
  impact: 0,
})

export const newtonsSecondLaw: SimulationDefinition<State> = {
  id: 'newtons-second-law',
  title: "Newton's Second Law",
  summary: 'Change the force and the mass, then watch the acceleration obey F = m × a.',
  subjectId: 'physics',
  tags: ['force', 'mass', 'acceleration', 'newton', 'friction', 'motion', 'f=ma'],

  scene: { ...SCENE, grid: 38 },
  hasClock: true,
  hint: 'Drag Force or Mass, press Start, and watch how quickly the block speeds up.',

  variables: [
    { key: 'force', label: 'Applied force', unit: 'N', role: 'input', description: 'The push you apply to the block.' },
    { key: 'mass', label: 'Mass', unit: 'kg', role: 'input', description: 'How much matter the block contains.' },
    { key: 'friction', label: 'Friction coefficient', unit: '', role: 'input', description: 'How rough the track is.' },
    { key: 'acceleration', label: 'Acceleration', unit: 'm/s²', role: 'derived', description: 'Net force divided by mass.' },
    { key: 'velocity', label: 'Velocity', unit: 'm/s', role: 'state', description: 'Current speed of the block.' },
    { key: 'position', label: 'Distance', unit: 'm', role: 'state', description: 'How far along the track it has travelled.' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'force',
      label: 'Force (F)',
      min: 0,
      max: 50,
      step: 1,
      unit: 'N',
      tooltip: 'The push applied to the block, in newtons.',
      hint: 'more force → more acceleration',
    },
    {
      kind: 'slider',
      key: 'mass',
      label: 'Mass (m)',
      min: 1,
      max: 20,
      step: 0.5,
      unit: 'kg',
      tooltip: 'Heavier blocks resist acceleration: that is inertia.',
      hint: 'more mass → less acceleration',
    },
    {
      kind: 'slider',
      key: 'friction',
      label: 'Friction (μ)',
      min: 0,
      max: 0.6,
      step: 0.05,
      tooltip: 'Coefficient of friction between the block and the track. Set it to 0 for a frictionless surface.',
      hint: 'opposes the applied force',
    },
    {
      kind: 'toggle',
      key: 'showVectors',
      label: 'Show force arrows',
      tooltip: 'Draw the applied force, friction and velocity vectors on the block.',
    },
  ],

  readouts: [
    { key: 'force', label: 'Force', unit: 'N', digits: 0 },
    { key: 'mass', label: 'Mass', unit: 'kg', digits: 1 },
    {
      key: 'netForce',
      label: 'Net force',
      unit: 'N',
      digits: 1,
      tooltip: 'Applied force minus friction. Only this produces acceleration.',
      note: (s) => `${s.force.toFixed(0)} − ${s.frictionForce.toFixed(1)}`,
    },
    {
      key: 'acceleration',
      label: 'Acceleration',
      unit: 'm/s²',
      digits: 2,
      primary: true,
      tooltip: 'a = net force ÷ mass',
      note: (s) => `${s.netForce.toFixed(1)} ÷ ${s.mass.toFixed(1)}`,
    },
    { key: 'velocity', label: 'Velocity', unit: 'm/s', digits: 2 },
    { key: 'position', label: 'Distance', unit: 'm', digits: 2 },
  ],

  graphs: [
    {
      id: 'v-t',
      title: 'Velocity against time',
      xLabel: 'time (s)',
      yLabel: 'v (m/s)',
      mode: 'history',
      series: [
        { key: 'v', label: 'Velocity', color: '#2563eb' },
        { key: 'a', label: 'Acceleration', color: '#f59e0b' },
      ],
      height: 170,
    },
    {
      id: 'a-f',
      title: 'Acceleration against force (at this mass)',
      xLabel: 'F (N)',
      yLabel: 'a (m/s²)',
      mode: 'function',
      xRange: [0, 50],
      series: [
        {
          key: 'line',
          label: 'a = (F − μmg) / m',
          color: '#7c3aed',
          points: (s: State) => {
            const points = []
            for (let f = 0; f <= 50; f += 1) {
              points.push({ x: f, y: Math.max(0, (f - s.friction * s.mass * G) / s.mass) })
            }
            return points
          },
        },
        {
          key: 'now',
          label: 'You are here',
          color: '#ef4444',
          points: (s: State) => [{ x: s.force, y: Math.max(0, s.acceleration) }],
        },
      ],
      height: 170,
    },
  ],

  createState,

  derive: (s) => {
    const maxFriction = s.friction * s.mass * G
    // At rest, friction only cancels the push — it never drives the block backwards.
    const stationary = Math.abs(s.velocity) < 1e-4
    const frictionForce = stationary ? Math.min(maxFriction, s.force) : maxFriction
    const netForce = stationary ? Math.max(0, s.force - frictionForce) : s.force - frictionForce
    return {
      frictionForce,
      netForce,
      acceleration: netForce / s.mass,
    }
  },

  step: (s, dt) => {
    // Hold the final reading once the block crosses the 10 m mark, but let the
    // impact squash settle and the warmed track cool down.
    if (s.position >= TRACK_LENGTH) {
      return {
        impact: Math.max(0, s.impact - dt * 2.2),
        trackHeat: Math.max(0, s.trackHeat - dt * 0.25),
      }
    }

    const next = integrate(s.position, s.velocity, s.acceleration, dt)
    const velocity = Math.max(0, next.velocity) // the block never reverses on its own
    const position = clamp(next.position, 0, TRACK_LENGTH)
    const trail = position > 0 && s.trail[s.trail.length - 1] !== position ? [...s.trail.slice(-60), position] : s.trail

    // Friction turns work into heat: rate = f × v. It cools between runs.
    const generated = s.frictionForce * velocity * 0.0016
    const trackHeat = clamp(s.trackHeat + (generated - s.trackHeat * 0.25) * dt, 0, 1)

    // Reaching the barrier is a real collision, not a teleport to a stop.
    const impact = position >= TRACK_LENGTH ? Math.min(1, velocity / 12) : Math.max(0, s.impact - dt * 2.2)

    return { velocity, position, trail, trackHeat, impact }
  },

  isComplete: (s) => s.position >= TRACK_LENGTH,

  sample: (s, t) => ({ t: Number(t.toFixed(2)), v: s.velocity, a: s.acceleration, s: s.position }),


  onPointer: (s, pointer) => {
    if (!pointer.down) return
    const blockX = ORIGIN_X + s.position * PX_PER_M
    // Dragging horizontally adjusts the applied force
    if (pointer.y > GROUND_Y - 120 && pointer.y < GROUND_Y + 40) {
      const dragForce = clamp(Math.round((pointer.x - blockX) * 0.35), 0, 50)
      if (dragForce >= 0 && dragForce <= 50) {
        return { force: dragForce }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const side = 44 + s.mass * 2.2
    const blockX = ORIGIN_X + s.position * PX_PER_M
    const blockY = GROUND_Y - side - 8 // Raised slightly for wheels
    const finishX = ORIGIN_X + TRACK_LENGTH * PX_PER_M

    // 1. High-Precision Air Track / Laboratory Surface
    nodes.push(
      rect({ x: ORIGIN_X - 20, y: GROUND_Y, w: finishX - ORIGIN_X + 60, h: 18, r: 4, fill: ctx.dark ? '#1e293b' : '#e2e8f0', stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      ...ground(GROUND_Y + 18, ORIGIN_X - 30, finishX + 45, ctx.inkSoft),
      ...ruler({
        x: ORIGIN_X,
        y: GROUND_Y + 28,
        length: TRACK_LENGTH * PX_PER_M,
        pxPerUnit: PX_PER_M,
        step: 1,
        color: ctx.inkSoft,
        unit: 'm',
      }),
    )

    // 2. Heavy Steel Impact Barrier at 10 m
    nodes.push(
      rect({ x: finishX, y: GROUND_Y - 80, w: 14, h: 80, r: 3, fill: '#64748b', stroke: '#334155', strokeWidth: 2, shadow: true }),
      // Warning stripes on barrier
      line({ x1: finishX + 2, y1: GROUND_Y - 70, x2: finishX + 12, y2: GROUND_Y - 60, stroke: '#eab308', strokeWidth: 3 }),
      line({ x1: finishX + 2, y1: GROUND_Y - 50, x2: finishX + 12, y2: GROUND_Y - 40, stroke: '#eab308', strokeWidth: 3 }),
      line({ x1: finishX + 2, y1: GROUND_Y - 30, x2: finishX + 12, y2: GROUND_Y - 20, stroke: '#eab308', strokeWidth: 3 }),
      text({
        x: finishX + 7,
        y: GROUND_Y - 90,
        text: '10.0 m',
        size: 11,
        weight: 700,
        fill: ctx.accent,
        align: 'center',
        font: 'mono',
      }),
    )

    // 3. Motion trail & Speed streaks
    for (let i = 0; i < s.trail.length; i += 3) {
      nodes.push(
        circle({
          x: ORIGIN_X + s.trail[i] * PX_PER_M + side / 2,
          y: GROUND_Y - 3,
          r: 2.5,
          fill: ctx.accent,
          opacity: 0.15 + (i / s.trail.length) * 0.45,
        }),
      )
    }

    if (s.velocity > 1.5) {
      // Aerodynamic speed lines behind the cart
      for (let k = 0; k < 3; k++) {
        const sy = blockY + 10 + k * (side / 3)
        const streakLen = Math.min(60, s.velocity * 6)
        nodes.push(
          line({
            x1: blockX - streakLen,
            y1: sy,
            x2: blockX - 8,
            y2: sy,
            stroke: ctx.accent,
            strokeWidth: 1.5,
            opacity: 0.45,
          }),
        )
      }
    }

    // 4. Friction Heat dissipation
    if (s.trackHeat > 0.02) {
      nodes.push(
        rect({
          x: Math.max(ORIGIN_X, blockX - 30),
          y: GROUND_Y - 2,
          w: side + 60,
          h: 6,
          r: 3,
          fill: '#f97316',
          opacity: s.trackHeat * 0.65,
          glow: { color: '#ea580c', blur: 10 },
        }),
      )
    }

    // 5. Physics Dynamics Cart with Ball-Bearing Wheels
    const squash = s.impact * 0.18
    const wheelR = 7
    const wheel1X = blockX + side * 0.22
    const wheel2X = blockX + side * 0.78
    const wheelY = GROUND_Y - wheelR

    // Wheels & Axles
    nodes.push(
      circle({ x: wheel1X, y: wheelY, r: wheelR, fill: '#334155', stroke: '#94a3b8', strokeWidth: 1.5, shadow: true }),
      circle({ x: wheel1X, y: wheelY, r: 2.5, fill: '#e2e8f0' }),
      circle({ x: wheel2X, y: wheelY, r: wheelR, fill: '#334155', stroke: '#94a3b8', strokeWidth: 1.5, shadow: true }),
      circle({ x: wheel2X, y: wheelY, r: 2.5, fill: '#e2e8f0' }),
    )

    // Cart Chassis Body
    nodes.push(
      rect({
        x: blockX,
        y: blockY + side * squash,
        w: side * (1 - squash),
        h: side * (1 - squash * 0.4),
        r: 8,
        fill: ctx.accent,
        stroke: ctx.dark ? '#0b0f1a' : '#ffffff',
        strokeWidth: 2,
        shadow: true,
      }),
      // Metallic Mass Badge
      rect({
        x: blockX + 6,
        y: blockY + side * squash + 6,
        w: side * (1 - squash) - 12,
        h: side * (1 - squash * 0.4) - 12,
        r: 5,
        fill: ctx.dark ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.2)',
      }),
      text({
        x: blockX + side / 2,
        y: blockY + side / 2 + 5,
        text: `${s.mass.toFixed(1)} kg`,
        size: 14,
        weight: 800,
        fill: '#ffffff',
        align: 'center',
        font: 'mono',
      }),
    )

    // 6. Complete Free Body Diagram (FBD) Vectors
    if (s.showVectors) {
      const cx = blockX + side / 2
      const cy = blockY + side / 2

      // Applied Force (Push)
      if (s.force > 0) {
        const len = 24 + s.force * 3.4
        nodes.push(
          arrow({
            x1: blockX - len,
            y1: cy,
            x2: blockX - 4,
            y2: cy,
            stroke: '#2563eb',
            strokeWidth: 5,
            head: 14,
            label: `F_app = ${s.force} N`,
            glow: { color: '#3b82f6', blur: 8 },
          }),
        )
      }

      // Friction Force (Opposing)
      if (s.frictionForce > 0.05) {
        const len = 20 + s.frictionForce * 3.4
        nodes.push(
          arrow({
            x1: blockX + side + len,
            y1: GROUND_Y - 8,
            x2: blockX + side + 4,
            y2: GROUND_Y - 8,
            stroke: '#ef4444',
            strokeWidth: 4,
            head: 12,
            label: `f_k = ${s.frictionForce.toFixed(1)} N`,
          }),
        )
      }

      // Net Acceleration Vector (Golden Glowing Arrow)
      if (s.acceleration > 0.05) {
        const aLen = Math.min(140, 20 + s.acceleration * 16)
        nodes.push(
          arrow({
            x1: cx,
            y1: blockY - 26,
            x2: cx + aLen,
            y2: blockY - 26,
            stroke: '#eab308',
            strokeWidth: 4.5,
            head: 12,
            label: `a = ${s.acceleration.toFixed(2)} m/s²`,
            glow: { color: '#facc15', blur: 10 },
          }),
        )
      }

      // Normal Reaction (N = mg) Upwards
      nodes.push(
        arrow({
          x1: cx,
          y1: cy,
          x2: cx,
          y2: cy - 44,
          stroke: '#06b6d4',
          strokeWidth: 2,
          head: 8,
          dash: [4, 3],
          label: 'N = mg',
        }),
        // Weight (W = mg) Downwards
        arrow({
          x1: cx,
          y1: cy,
          x2: cx,
          y2: cy + 48,
          stroke: '#a855f7',
          strokeWidth: 2,
          head: 8,
          dash: [4, 3],
          label: 'W = mg',
        }),
      )
    }

    // 7. Real-Time Pedagogical Formula Card
    nodes.push(
      rect({
        x: 24,
        y: 18,
        w: 420,
        h: 60,
        r: 8,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: 36,
        y: 34,
        text: "NEWTON'S 2ND LAW:  F_net = m × a  ⟹  a = F_net ÷ m",
        size: 10,
        weight: 800,
        fill: ctx.accent,
        align: 'left',
      }),
      text({
        x: 36,
        y: 58,
        text: `a = (${s.force} − ${s.frictionForce.toFixed(1)}) ÷ ${s.mass.toFixed(1)} = ${s.acceleration.toFixed(2)} m/s²`,
        size: 14,
        weight: 800,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: 430,
        y: 58,
        text: `v = ${s.velocity.toFixed(1)} m/s`,
        size: 13,
        weight: 800,
        fill: '#16a34a',
        align: 'right',
        font: 'mono',
      }),
    )

    if (s.netForce <= 0.001 && s.force > 0) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 100,
          label: '⚖️ STATIC EQUILIBRIUM: Friction cancels Applied Force. No Acceleration',
          color: '#ef4444',
          plate: 'rgba(239, 68, 68, 0.18)',
          size: 12,
        }),
      )
    }

    if (s.position >= TRACK_LENGTH) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 100,
          label: `🏁 REACHED FINISH (10 m) · Final Velocity = ${s.velocity.toFixed(2)} m/s`,
          color: '#16a34a',
          plate: 'rgba(22, 163, 74, 0.2)',
          size: 13,
        }),
      )
    }

    return nodes
  },
}

