import { badge, circle, formulaHUD, line, path, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Application of Derivatives (Class 12 · Maths Part-I, Chapter 6).
 * 
 * Interactive Calculus & Rate of Change Studio.
 * Put a ball on any polynomial or trigonometric curve and let go.
 * The ball accelerates downhill along the gradient vector -f'(x) and settles at stationary points (dy/dx = 0).
 */

type CurveKind = 'cubic' | 'parabola' | 'wave' | 'quartic'

type State = {
  curve: CurveKind
  x: number
  showTangent: boolean
  showSecant: boolean
  rolling: boolean
  velocity: number
  y: number
  slope: number
  secondDerivative: number
  nature: string
  settled: boolean
}

const SCENE = { width: 720, height: 400 }
const OX = 360
const OY = 220
const UNIT_X = 64
const UNIT_Y = 28

function f(kind: CurveKind, x: number): number {
  switch (kind) {
    case 'parabola':
      return x * x - 2
    case 'cubic':
      return (x * x * x) / 3 - 2 * x
    case 'wave':
      return 2 * Math.sin(x * 1.4)
    case 'quartic':
      return 0.35 * x * x * x * x - 2 * x * x + 1
  }
}

function df(kind: CurveKind, x: number): number {
  switch (kind) {
    case 'parabola':
      return 2 * x
    case 'cubic':
      return x * x - 2
    case 'wave':
      return 2.8 * Math.cos(x * 1.4)
    case 'quartic':
      return 1.4 * x * x * x - 4 * x
  }
}

function d2f(kind: CurveKind, x: number): number {
  switch (kind) {
    case 'parabola':
      return 2
    case 'cubic':
      return 2 * x
    case 'wave':
      return -3.92 * Math.sin(x * 1.4)
    case 'quartic':
      return 4.2 * x * x - 4
  }
}

const EXPRESSIONS: Record<CurveKind, { f: string; df: string; d2f: string }> = {
  parabola: { f: 'y = x² − 2', df: 'dy/dx = 2x', d2f: 'd²y/dx² = 2' },
  cubic: { f: 'y = x³/3 − 2x', df: 'dy/dx = x² − 2', d2f: 'd²y/dx² = 2x' },
  wave: { f: 'y = 2 sin(1.4x)', df: 'dy/dx = 2.8 cos(1.4x)', d2f: 'd²y/dx² = -3.92 sin(1.4x)' },
  quartic: { f: 'y = 0.35x⁴ − 2x² + 1', df: 'dy/dx = 1.4x³ − 4x', d2f: 'd²y/dx² = 4.2x² − 4' },
}

const createState = (): State => ({
  curve: 'cubic',
  x: -2.6,
  showTangent: true,
  showSecant: false,
  rolling: false,
  velocity: 0,
  y: 0,
  slope: 0,
  secondDerivative: 0,
  nature: '',
  settled: false,
})

export const derivativeExplorer: SimulationDefinition<State> = {
  id: 'derivative-explorer',
  title: 'Calculus & Tangent Gradient Studio',
  summary: 'Slide along the curve to inspect tangent slope (dy/dx) or release the ball to roll to the local minimum.',
  subjectId: 'mathematics',
  tags: ['derivative', 'tangent', 'gradient', 'maxima', 'minima', 'calculus', 'stationary point', 'slope'],

  scene: { ...SCENE, grid: 32 },
  hasClock: true,
  autoRun: true,
  hint: 'Drag the glowing handle along the curve or click "Let it roll" to find stationary points!',

  variables: [
    { key: 'x', label: 'Input x', role: 'input' },
    { key: 'slope', label: 'Gradient dy/dx', role: 'derived' },
    { key: 'y', label: 'Function Value f(x)', role: 'derived' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'curve',
      label: 'Polynomial / Trigonometric Function',
      variant: 'chips',
      options: [
        { value: 'parabola', label: 'Parabola: x² − 2' },
        { value: 'cubic', label: 'Cubic: x³/3 − 2x' },
        { value: 'wave', label: 'Sine: 2 sin(1.4x)' },
        { value: 'quartic', label: 'Double Well: 0.35x⁴ − 2x² + 1' },
      ],
    },
    {
      kind: 'slider',
      key: 'x',
      label: 'Evaluation Point x',
      min: -3.8,
      max: 3.8,
      step: 0.05,
      disabled: (s) => s.rolling,
    },
    { kind: 'toggle', key: 'showTangent', label: 'Show Tangent Line & Slope Vector' },
    { kind: 'toggle', key: 'showSecant', label: 'Show Secant Line Approximation (Δx = 0.5)' },
    { kind: 'action', id: 'roll', label: '🚀 Release Ball (Roll to Minima)', variant: 'primary', disabled: (s) => s.rolling },
    { kind: 'action', id: 'stop', label: '⏹ Catch / Hold Ball', disabled: (s) => !s.rolling },
  ],

  readouts: [
    { key: 'x', label: 'Abscissa x', digits: 2 },
    { key: 'y', label: 'Value f(x)', digits: 2 },
    {
      key: 'slope',
      label: 'First Derivative dy/dx',
      digits: 3,
      primary: true,
      note: (s) => EXPRESSIONS[s.curve].df,
    },
    {
      key: 'secondDerivative',
      label: 'Second Derivative d²y/dx²',
      digits: 2,
      note: (s) => (s.secondDerivative > 0 ? 'Concave Up (∪)' : s.secondDerivative < 0 ? 'Concave Down (∩)' : 'Inflection Point'),
    },
    {
      key: 'nature',
      label: 'Critical State',
      value: (s) => s.nature,
    },
  ],

  graphs: [
    {
      id: 'derivatives',
      title: 'f(x) and its Derivative f\'(x)',
      xLabel: 'x',
      yLabel: 'y',
      mode: 'function',
      xRange: [-3.8, 3.8],
      series: [
        {
          key: 'f',
          label: 'f(x) curve',
          color: '#8b5cf6',
          points: (s: State) => {
            const pts = []
            for (let x = -3.8; x <= 3.8; x += 0.1) pts.push({ x, y: f(s.curve, x) })
            return pts
          },
        },
        {
          key: 'df',
          label: "f'(x) gradient",
          color: '#f59e0b',
          points: (s: State) => {
            const pts = []
            for (let x = -3.8; x <= 3.8; x += 0.1) pts.push({ x, y: df(s.curve, x) })
            return pts
          },
        },
        { key: 'current', label: 'You are here', color: '#ef4444', points: (s: State) => [{ x: s.x, y: f(s.curve, s.x) }] },
      ],
      height: 160,
    },
  ],

  createState,

  derive: (s) => {
    const y = f(s.curve, s.x)
    const slope = df(s.curve, s.x)
    const secondDerivative = d2f(s.curve, s.x)

    let nature = ''
    if (Math.abs(slope) < 0.08) {
      if (secondDerivative > 0.1) nature = '🎯 Local Minimum (f\'=0, f">0)'
      else if (secondDerivative < -0.1) nature = '⛰️ Local Maximum (f\'=0, f"<0)'
      else nature = '🔄 Saddle / Inflection Point'
    } else if (slope > 0) {
      nature = '↗️ Strictly Increasing (dy/dx > 0)'
    } else {
      nature = '↘️ Strictly Decreasing (dy/dx < 0)'
    }

    return { y, slope, secondDerivative, nature }
  },

  step: (s, dt) => {
    if (!s.rolling) return

    // Physics of a ball rolling along a potential energy surface: a = -g * sin(theta)
    const g = 18
    const slope = df(s.curve, s.x)
    const acceleration = -g * (slope / (1 + slope * slope)) - s.velocity * 1.8

    const velocity = s.velocity + acceleration * dt
    const x = clamp(s.x + velocity * dt, -3.8, 3.8)
    const settled = Math.abs(velocity) < 0.02 && Math.abs(slope) < 0.05

    return {
      x,
      velocity: settled ? 0 : velocity,
      rolling: !settled,
      settled,
    }
  },

  onAction: (_s, id) => {
    if (id === 'roll') return { rolling: true, velocity: 0, settled: false }
    if (id === 'stop') return { rolling: false, velocity: 0 }
  },

  onPointer: (s, pointer) => {
    if (s.rolling) return
    if (pointer.phase === 'down' || pointer.phase === 'move') {
      const mathX = (pointer.x - OX) / UNIT_X
      if (mathX >= -3.8 && mathX <= 3.8) {
        return { x: clamp(mathX, -3.8, 3.8) }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // 1. Cartesian Plane Axes
    nodes.push(
      line({ x1: 20, y1: OY, x2: SCENE.width - 20, y2: OY, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      line({ x1: OX, y1: 20, x2: OX, y2: SCENE.height - 20, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      text({ x: SCENE.width - 24, y: OY - 6, text: 'x', size: 11, fill: ctx.inkSoft, font: 'math' }),
      text({ x: OX + 8, y: 28, text: 'y', size: 11, fill: ctx.inkSoft, font: 'math' }),
    )

    // X-axis tick marks
    for (let x = -3; x <= 3; x++) {
      if (x === 0) continue
      const cx = OX + x * UNIT_X
      nodes.push(
        line({ x1: cx, y1: OY - 3, x2: cx, y2: OY + 3, stroke: ctx.inkSoft, strokeWidth: 1 }),
        text({ x: cx, y: OY + 15, text: String(x), size: 9, fill: ctx.inkSoft, align: 'center', font: 'mono' }),
      )
    }

    // 2. Curve Geometry Path
    const pts: Array<{ x: number; y: number }> = []
    for (let px = -3.8; px <= 3.8; px += 0.08) {
      const py = f(s.curve, px)
      const screenX = OX + px * UNIT_X
      const screenY = OY - py * UNIT_Y
      if (screenY >= -20 && screenY <= SCENE.height + 20) {
        pts.push({ x: screenX, y: screenY })
      }
    }

    if (pts.length > 1) {
      nodes.push(
        path({
          points: pts,
          stroke: '#8b5cf6',
          strokeWidth: 3.5,
          glow: { color: '#8b5cf6', blur: 8 },
        }),
      )
    }

    // Current point coordinates
    const curScreenX = OX + s.x * UNIT_X
    const curScreenY = OY - s.y * UNIT_Y

    // 3. Tangent Line and Gradient Vector
    if (s.showTangent) {
      const tLen = 65
      const angle = Math.atan(s.slope * (UNIT_Y / UNIT_X))
      const tx1 = curScreenX - tLen * Math.cos(angle)
      const ty1 = curScreenY + tLen * Math.sin(angle)
      const tx2 = curScreenX + tLen * Math.cos(angle)
      const ty2 = curScreenY - tLen * Math.sin(angle)

      const slopeColor = Math.abs(s.slope) < 0.08 ? '#10b981' : s.slope > 0 ? '#06b6d4' : '#f97316'

      nodes.push(
        line({ x1: tx1, y1: ty1, x2: tx2, y2: ty2, stroke: slopeColor, strokeWidth: 3, glow: { color: slopeColor, blur: 6 } }),
        text({
          x: tx2 + 8,
          y: ty2 - 4,
          text: `Tangent: dy/dx = ${s.slope.toFixed(2)}`,
          size: 10,
          weight: 700,
          fill: slopeColor,
          font: 'mono',
        }),
      )
    }

    // 4. Secant Line Approximation (Delta x = 0.5)
    if (s.showSecant) {
      const dx = 0.6
      const x2 = s.x + dx
      const y2 = f(s.curve, x2)
      const secScreenX = OX + x2 * UNIT_X
      const secScreenY = OY - y2 * UNIT_Y
      const secSlope = (y2 - s.y) / dx

      nodes.push(
        line({ x1: curScreenX, y1: curScreenY, x2: secScreenX, y2: secScreenY, stroke: '#eab308', strokeWidth: 2, dash: [4, 4] }),
        circle({ x: secScreenX, y: secScreenY, r: 4, fill: '#eab308' }),
        text({
          x: (curScreenX + secScreenX) / 2,
          y: (curScreenY + secScreenY) / 2 - 12,
          text: `Δy/Δx = ${secSlope.toFixed(2)}`,
          size: 9,
          fill: '#eab308',
          align: 'center',
          font: 'mono',
        }),
      )
    }

    // 5. Rolling Ball / Handle Point
    nodes.push(
      line({ x1: curScreenX, y1: OY, x2: curScreenX, y2: curScreenY, stroke: ctx.inkSoft, strokeWidth: 1, dash: [3, 3] }),
      circle({
        x: curScreenX,
        y: curScreenY,
        r: 9,
        fill: '#38bdf8',
        stroke: '#ffffff',
        strokeWidth: 2.5,
        glow: { color: '#38bdf8', blur: 10 },
      }),
      text({
        x: curScreenX,
        y: curScreenY - 14,
        text: `(${s.x.toFixed(2)}, ${s.y.toFixed(2)})`,
        size: 9,
        weight: 700,
        fill: ctx.ink,
        align: 'center',
        font: 'mono',
      }),
    )

    // Top status banner
    nodes.push(
      badge({
        x: OX,
        y: 28,
        label: `${s.nature} · Slope dy/dx = ${s.slope.toFixed(3)}`,
        color: Math.abs(s.slope) < 0.08 ? '#10b981' : ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 13,
      }),
    )

    // 6. Live Calculus & Stationary Points HUD Card
    const expr = EXPRESSIONS[s.curve]
    const calcHUD = formulaHUD({
      x: 30,
      y: 45,
      w: 245,
      title: 'Calculus & Derivatives',
      formula: 'dy/dx = lim(Δx→0) Δy/Δx · d²y/dx² = d/dx (dy/dx)',
      values: [
        { label: 'Function f(x)', value: expr.f, color: '#8b5cf6' },
        { label: 'Gradient f\'(x)', value: `${s.slope.toFixed(3)} (${expr.df})`, color: '#38bdf8' },
        { label: 'Curvature f"(x)', value: `${s.secondDerivative.toFixed(2)} (${expr.d2f})`, color: '#f59e0b' },
        { label: 'Stationary Check', value: Math.abs(s.slope) < 0.08 ? 'f\'(x) = 0 (Extremum!)' : 'Non-zero gradient', color: '#10b981' },
      ],
      ctx,
    })
    nodes.push(...calcHUD)

    return nodes
  },
}
