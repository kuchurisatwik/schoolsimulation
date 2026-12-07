import { arc, badge, circle, line, rect, text } from '../objects/primitives'
import { clamp, toRadians } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Oscillations (Class 11 · Physics Part-II, Chapter 13).
 *
 * A real pendulum, not a perfect one: air resistance bleeds energy away, so
 * the swing decays and the bob eventually comes to rest. Turn damping off to
 * recover the textbook simple harmonic motion.
 */

type State = {
  length: number
  mass: number
  startAngle: number
  damping: number
  gravity: number
  useSmallAngle: boolean
  /** Live motion, in radians. */
  angle: number
  angularVelocity: number
  /** Derived */
  period: number
  frequency: number
  amplitude: number
  energy: number
  atRest: boolean
  swings: number
}

const SCENE = { width: 720, height: 400 }
const PIVOT_X = 300
const PIVOT_Y = 70
const PX_PER_M = 150

const createState = (): State => ({
  length: 1,
  mass: 1,
  startAngle: 25,
  damping: 0.12,
  gravity: 9.8,
  useSmallAngle: true,
  angle: toRadians(25),
  angularVelocity: 0,
  period: 2,
  frequency: 0.5,
  amplitude: toRadians(25),
  energy: 0,
  atRest: false,
  swings: 0,
})

export const pendulumShm: SimulationDefinition<State> = {
  id: 'pendulum-shm',
  title: 'The Real Pendulum',
  summary: 'Swing a pendulum and watch air resistance slowly steal its energy until it stops.',
  subjectId: 'physics',
  tags: ['oscillation', 'pendulum', 'shm', 'period', 'frequency', 'damping', 'amplitude', 'simple harmonic motion'],

  scene: SCENE,
  hasClock: true,
  autoRun: true,
  hint: 'Change the length: the period changes. Change the mass: it does not.',

  variables: [
    { key: 'length', label: 'Length', unit: 'm', role: 'input' },
    { key: 'mass', label: 'Bob mass', unit: 'kg', role: 'input' },
    { key: 'damping', label: 'Air resistance', unit: '', role: 'input' },
    { key: 'period', label: 'Period', unit: 's', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'length',
      label: 'Length (L)',
      min: 0.2,
      max: 1.8,
      step: 0.1,
      unit: 'm',
      tooltip: 'The only thing (besides gravity) that changes the period.',
      hint: 'longer → slower swing',
    },
    {
      kind: 'slider',
      key: 'mass',
      label: 'Bob mass (m)',
      min: 0.2,
      max: 5,
      step: 0.2,
      unit: 'kg',
      tooltip: 'Try it: the period does not depend on mass at all.',
      hint: 'changes energy, not period',
    },
    { kind: 'slider', key: 'startAngle', label: 'Release angle', min: 5, max: 75, step: 1, unit: '°' },
    {
      kind: 'slider',
      key: 'damping',
      label: 'Air resistance',
      min: 0,
      max: 0.6,
      step: 0.02,
      tooltip: 'Zero is the textbook pendulum that swings forever. Everything real has some.',
      hint: '0 = swings forever',
    },
    {
      kind: 'slider',
      key: 'gravity',
      label: 'Gravity (g)',
      min: 1.6,
      max: 24.8,
      step: 0.2,
      unit: 'm/s²',
      hint: 'Moon 1.6 · Earth 9.8 · Jupiter 24.8',
    },
    { kind: 'action', id: 'release', label: 'Pull back and release', variant: 'primary' },
  ],

  readouts: [
    {
      key: 'period',
      label: 'Period T',
      unit: 's',
      digits: 2,
      primary: true,
      note: (s) => `2π√(${s.length.toFixed(1)} ÷ ${s.gravity.toFixed(1)})`,
    },
    { key: 'frequency', label: 'Frequency', unit: 'Hz', digits: 3 },
    {
      key: 'angleNow',
      label: 'Angle now',
      unit: '°',
      value: (s) => ((s.angle * 180) / Math.PI).toFixed(1),
    },
    {
      key: 'amplitudeDeg',
      label: 'Amplitude left',
      unit: '°',
      value: (s) => ((s.amplitude * 180) / Math.PI).toFixed(1),
      note: (s) => (s.damping > 0 ? 'air resistance is eating it' : 'no damping: it keeps going'),
    },
    { key: 'energy', label: 'Energy', unit: 'J', digits: 3, note: () => 'lost as heat to the air' },
    { key: 'swings', label: 'Swings', digits: 0, note: (s) => (s.atRest ? 'come to rest' : 'still going') },
  ],

  graphs: [
    {
      id: 'angle-time',
      title: 'Angle against time: the decaying sine of a real oscillator',
      xLabel: 'time (s)',
      yLabel: 'angle (°)',
      mode: 'history',
      series: [{ key: 'deg', label: 'Angle', color: '#2563eb' }],
      height: 175,
    },
  ],

  createState,

  derive: (s) => {
    const period = 2 * Math.PI * Math.sqrt(s.length / s.gravity)
    // Height risen above the lowest point gives the energy still in the swing.
    const height = s.length * (1 - Math.cos(s.amplitude))
    return {
      period,
      frequency: 1 / period,
      energy: s.mass * s.gravity * height,
      atRest: Math.abs(s.amplitude) < toRadians(0.6),
    }
  },

  onAction: (s, id) => {
    if (id === 'release') {
      return {
        angle: toRadians(s.startAngle),
        angularVelocity: 0,
        amplitude: toRadians(s.startAngle),
        swings: 0,
        atRest: false,
      }
    }
  },

  onControlChange: (s, key) => {
    if (key === 'startAngle' || key === 'length' || key === 'gravity') {
      return { angle: toRadians(s.startAngle), angularVelocity: 0, amplitude: toRadians(s.startAngle), swings: 0 }
    }
  },

  step: (s, dt) => {
    // θ'' = −(g/L)·sin θ − b·θ'  — the full equation, not the small-angle
    // approximation, so a wide swing really is slightly slower.
    const restoring = s.useSmallAngle ? -(s.gravity / s.length) * s.angle : -(s.gravity / s.length) * Math.sin(s.angle)
    const drag = -s.damping * s.angularVelocity
    const angularVelocity = s.angularVelocity + (restoring + drag) * dt
    const angle = s.angle + angularVelocity * dt

    // Count a swing every time it passes through the lowest point.
    const swings = Math.sign(angle) !== Math.sign(s.angle) && Math.abs(s.angle) > 0.01 ? s.swings + 1 : s.swings

    // The amplitude is the largest angle it still reaches; it decays with drag.
    const amplitude = Math.max(Math.abs(angle), s.amplitude - s.damping * dt * 0.55)

    return { angle, angularVelocity, amplitude: clamp(amplitude, 0, Math.PI), swings }
  },

  sample: (s, t) => ({ t: Number(t.toFixed(2)), deg: (s.angle * 180) / Math.PI }),


  onPointer: (_s, pointer) => {
    if (!pointer.down) return
    const dx = pointer.x - PIVOT_X
    const dy = pointer.y - PIVOT_Y
    if (dy > 20) {
      const angle = Math.atan2(dx, dy)
      const deg = clamp(Math.round((angle * 180) / Math.PI), -75, 75)
      return {
        angle: toRadians(deg),
        angularVelocity: 0,
        startAngle: Math.abs(deg),
        amplitude: toRadians(Math.abs(deg)),
        atRest: false,
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const lengthPx = s.length * PX_PER_M
    const bobX = PIVOT_X + Math.sin(s.angle) * lengthPx
    const bobY = PIVOT_Y + Math.cos(s.angle) * lengthPx
    const bobR = 14 + s.mass * 3.5

    // 1. Rigid Laboratory Ceiling Mount
    nodes.push(
      rect({ x: PIVOT_X - 50, y: PIVOT_Y - 18, w: 100, h: 18, r: 4, fill: ctx.dark ? '#1e293b' : '#94a3b8', shadow: true }),
      circle({ x: PIVOT_X, y: PIVOT_Y, r: 6, fill: '#334155', stroke: '#cbd5e1', strokeWidth: 2 }),
      // Equilibrium dotted line (vertical)
      line({
        x1: PIVOT_X,
        y1: PIVOT_Y,
        x2: PIVOT_X,
        y2: PIVOT_Y + lengthPx + 20,
        stroke: ctx.inkSoft,
        strokeWidth: 1.5,
        dash: [4, 4],
        opacity: 0.5,
      }),
    )

    // 2. Trajectory Arc
    const maxDeg = (s.amplitude * 180) / Math.PI
    if (maxDeg > 1) {
      nodes.push(
        arc({
          x: PIVOT_X,
          y: PIVOT_Y,
          r: lengthPx,
          start: 90 - maxDeg,
          end: 90 + maxDeg,
          stroke: ctx.dark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(56, 189, 248, 0.35)',
          strokeWidth: 1.5,
        }),
      )
    }

    // 3. High-Tension Pendulum Rod & Polished Brass Bob
    nodes.push(
      line({ x1: PIVOT_X, y1: PIVOT_Y, x2: bobX, y2: bobY, stroke: '#94a3b8', strokeWidth: 2.5 }),
      circle({
        x: bobX,
        y: bobY,
        r: bobR,
        fill: '#f59e0b',
        stroke: '#ffffff',
        strokeWidth: 2,
        shadow: true,
        glow: { color: '#f59e0b', blur: 10 },
      }),
      circle({ x: bobX - bobR * 0.3, y: bobY - bobR * 0.3, r: bobR * 0.35, fill: '#fef08a', opacity: 0.7 }),
      text({
        x: bobX,
        y: bobY + 5,
        text: `${s.mass.toFixed(1)}kg`,
        size: 11,
        weight: 800,
        fill: '#78350f',
        align: 'center',
        font: 'mono',
      }),
    )

    // 4. Tangential Velocity Vector Arrow
    const speed = Math.abs(s.angularVelocity) * lengthPx
    if (speed > 5) {
      const dir = Math.sign(s.angularVelocity)
      const tangentX = Math.cos(s.angle) * dir
      const tangentY = -Math.sin(s.angle) * dir
      nodes.push({
        type: 'arrow',
        x1: bobX,
        y1: bobY,
        x2: bobX + tangentX * Math.min(100, speed * 0.38),
        y2: bobY + tangentY * Math.min(100, speed * 0.38),
        stroke: '#16a34a',
        strokeWidth: 3.5,
        head: 11,
        label: `v = ${(Math.abs(s.angularVelocity) * s.length).toFixed(2)} m/s`,
        glow: { color: '#22c55e', blur: 6 },
      })
    }

    // 5. Angular Displacement Protractor Arc
    nodes.push(
      arc({
        x: PIVOT_X,
        y: PIVOT_Y,
        r: 48,
        start: 90 - Math.max(0, (s.angle * 180) / Math.PI),
        end: 90 - Math.min(0, (s.angle * 180) / Math.PI),
        stroke: '#38bdf8',
        strokeWidth: 2.5,
      }),
      text({
        x: PIVOT_X + 60,
        y: PIVOT_Y + 36,
        text: `θ = ${((s.angle * 180) / Math.PI).toFixed(1)}°`,
        size: 13,
        weight: 800,
        fill: '#0284c7',
        align: 'left',
        font: 'mono',
      }),
    )

    // 6. Live Energy Exchange HUD (KE vs PE Bars)
    const panelX = 490
    const h = s.length * (1 - Math.cos(s.angle))
    const v = Math.abs(s.angularVelocity) * s.length
    const ke = 0.5 * s.mass * v * v
    const pe = s.mass * s.gravity * h
    const totalE = Math.max(0.01, ke + pe)

    nodes.push(
      rect({
        x: panelX,
        y: 60,
        w: 210,
        h: 290,
        r: 12,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({ x: panelX + 16, y: 82, text: 'SHM FORMULA & ENERGY', size: 11, weight: 800, fill: ctx.accent, align: 'left' }),
      text({ x: panelX + 16, y: 108, text: 'T = 2π √(L ÷ g)', size: 16, weight: 800, fill: ctx.ink, align: 'left', font: 'mono' }),
      text({
        x: panelX + 16,
        y: 130,
        text: `= 2π √(${s.length.toFixed(1)} ÷ ${s.gravity.toFixed(1)}) = ${s.period.toFixed(2)} s`,
        size: 13,
        weight: 700,
        fill: '#0284c7',
        align: 'left',
        font: 'mono',
      }),
      rect({ x: panelX + 16, y: 146, w: 178, h: 1, fill: ctx.inkSoft, opacity: 0.3 }),

      // Kinetic Energy Bar
      text({ x: panelX + 16, y: 170, text: `Kinetic Energy (KE): ${ke.toFixed(2)} J`, size: 10, weight: 700, fill: '#16a34a', align: 'left' }),
      rect({ x: panelX + 16, y: 178, w: 178, h: 10, r: 5, fill: ctx.gridColor }),
      rect({ x: panelX + 16, y: 178, w: 178 * clamp(ke / totalE, 0, 1), h: 10, r: 5, fill: '#16a34a', glow: { color: '#22c55e', blur: 4 } }),

      // Potential Energy Bar
      text({ x: panelX + 16, y: 210, text: `Potential Energy (PE): ${pe.toFixed(2)} J`, size: 10, weight: 700, fill: '#0284c7', align: 'left' }),
      rect({ x: panelX + 16, y: 218, w: 178, h: 10, r: 5, fill: ctx.gridColor }),
      rect({ x: panelX + 16, y: 218, w: 178 * clamp(pe / totalE, 0, 1), h: 10, r: 5, fill: '#0284c7', glow: { color: '#38bdf8', blur: 4 } }),

      // Total Mechanical Energy
      text({
        x: panelX + 16,
        y: 252,
        text: `Total Energy E = KE + PE = ${totalE.toFixed(2)} J`,
        size: 10,
        weight: 700,
        fill: ctx.ink,
        align: 'left',
      }),

      badge({
        x: panelX + 105,
        y: 310,
        label: `Swings Completed: ${s.swings}`,
        color: ctx.accent,
        plate: 'rgba(0,0,0,0.06)',
        size: 11,
      }),
    )

    // 7. Header Callout
    nodes.push(
      badge({
        x: 24,
        y: 24,
        label: s.atRest
          ? '🛑 AT REST: Air damping turned all mechanical energy into heat'
          : s.damping === 0
            ? '♾️ UNDAMPED SHM: Mechanical Energy E is perfectly conserved'
            : `🔄 OSCILLATING: Amplitude = ${((s.amplitude * 180) / Math.PI).toFixed(1)}° · Drag bob to pull`,
        color: s.atRest ? '#ef4444' : ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 12,
        align: 'left',
      }),
    )

    return nodes
  },
}

