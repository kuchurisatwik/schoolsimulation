import { badge, circle, formulaHUD, line, path, text } from '../objects/primitives'
import { approach, clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Quadratic Equations (Class 10 · Chapter 4, Class 11 · Complex Numbers & Quadratics).
 * 
 * Interactive Parabola & Discriminant Studio.
 * Directly drag the vertex and roots on the Cartesian grid.
 * Inspect the geometric focus/directrix, vertex form y = a(x-h)² + k, and live algebraic roots.
 */

type State = {
  a: number
  b: number
  c: number
  showVertex: boolean
  showAxis: boolean
  showFocus: boolean
  discriminant: number
  root1: number
  root2: number
  vertexX: number
  vertexY: number
  rootCount: number
  da: number
  db: number
  dc: number
}

const SCENE = { width: 720, height: 400 }
const OX = 360
const OY = 210
const UNIT = 28

const createState = (): State => ({
  a: 1,
  b: -2,
  c: -3,
  showVertex: true,
  showAxis: true,
  showFocus: true,
  discriminant: 16,
  root1: -1,
  root2: 3,
  vertexX: 1,
  vertexY: -4,
  rootCount: 2,
  da: 1,
  db: -2,
  dc: -3,
})

export const quadraticExplorer: SimulationDefinition<State> = {
  id: 'quadratic-explorer',
  title: 'Parabola & Quadratic Formula Studio',
  summary: 'Drag the vertex and coefficients to see roots, discriminant zones, and focus-directrix geometry.',
  subjectId: 'mathematics',
  tags: ['quadratic', 'parabola', 'roots', 'discriminant', 'vertex', 'graph', 'algebra', 'focus'],

  scene: { ...SCENE, grid: UNIT },
  hasClock: false,
  autoRun: true,
  hint: 'Drag the glowing Vertex on the grid or adjust sliders to see the roots and discriminant react!',

  variables: [
    { key: 'a', label: 'Coefficient a (Curvature)', role: 'input' },
    { key: 'b', label: 'Coefficient b (Linear)', role: 'input' },
    { key: 'c', label: 'Constant c (y-intercept)', role: 'input' },
    { key: 'discriminant', label: 'Discriminant Δ = b² − 4ac', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'a',
      label: 'a  (Curvature & Direction)',
      min: -3,
      max: 3,
      step: 0.25,
      tooltip: 'a > 0 opens upwards (U-shape); a < 0 opens downwards.',
    },
    { kind: 'slider', key: 'b', label: 'b  (Horizontal shift factor)', min: -8, max: 8, step: 0.5 },
    { kind: 'slider', key: 'c', label: 'c  (Vertical y-intercept)', min: -8, max: 8, step: 0.5 },
    { kind: 'toggle', key: 'showVertex', label: 'Show Vertex (h, k)' },
    { kind: 'toggle', key: 'showAxis', label: 'Show Axis of Symmetry' },
    { kind: 'toggle', key: 'showFocus', label: 'Show Parabolic Focus & Directrix' },
  ],

  readouts: [
    {
      key: 'equation',
      label: 'Standard Form',
      value: (s) => `${s.a}x² ${s.b >= 0 ? '+' : '−'} ${Math.abs(s.b)}x ${s.c >= 0 ? '+' : '−'} ${Math.abs(s.c)} = 0`,
    },
    {
      key: 'discriminant',
      label: 'Discriminant Δ (b² − 4ac)',
      digits: 2,
      primary: true,
      note: (s) => `${s.b}² − 4(${s.a})(${s.c}) = ${s.discriminant.toFixed(1)}`,
    },
    {
      key: 'rootCount',
      label: 'Root Nature',
      digits: 0,
      note: (s) => (s.discriminant > 0 ? 'Two distinct real roots' : s.discriminant === 0 ? 'One repeated real root' : 'No real roots (Complex conjugate pair)'),
    },
    {
      key: 'roots',
      label: 'Roots x₁, x₂',
      value: (s) => (s.discriminant < 0 ? '± i√|Δ| / 2a' : `${s.root1.toFixed(2)}, ${s.root2.toFixed(2)}`),
    },
    {
      key: 'vertex',
      label: 'Vertex (h, k)',
      value: (s) => `(${s.vertexX.toFixed(2)}, ${s.vertexY.toFixed(2)})`,
    },
  ],

  graphs: [
    {
      id: 'curve',
      title: 'Plotted Curve: y = ax² + bx + c',
      xLabel: 'x',
      yLabel: 'y',
      mode: 'function',
      xRange: [-8, 8],
      series: [
        {
          key: 'y',
          label: 'y = ax² + bx + c',
          color: '#8b5cf6',
          points: (s: State) => {
            const pts = []
            for (let x = -8; x <= 8; x += 0.1) pts.push({ x, y: s.a * x * x + s.b * x + s.c })
            return pts
          },
        },
      ],
      height: 160,
    },
  ],

  createState,

  step: (s, dt) => ({
    da: approach(s.da, s.a, dt, 8),
    db: approach(s.db, s.b, dt, 8),
    dc: approach(s.dc, s.c, dt, 8),
  }),

  derive: (s) => {
    const a = s.a === 0 ? 0.25 : s.a
    const discriminant = s.b * s.b - 4 * a * s.c
    const rootCount = discriminant > 0 ? 2 : discriminant === 0 ? 1 : 0
    const sqrt = discriminant >= 0 ? Math.sqrt(discriminant) : 0
    return {
      a,
      discriminant,
      rootCount,
      root1: (-s.b - sqrt) / (2 * a),
      root2: (-s.b + sqrt) / (2 * a),
      vertexX: -s.b / (2 * a),
      vertexY: s.c - (s.b * s.b) / (4 * a),
    }
  },

  onPointer: (s, pointer) => {
    if (pointer.phase === 'move' || pointer.phase === 'down') {
      const mathX = (pointer.x - OX) / UNIT
      const mathY = (OY - pointer.y) / UNIT
      if (Math.abs(mathX) <= 6 && Math.abs(mathY) <= 6) {
        // Drag vertex directly: h = mathX, k = mathY => b = -2ah, c = k + ah^2
        const h = Math.round(mathX * 2) / 2
        const k = Math.round(mathY * 2) / 2
        const newB = -2 * s.a * h
        const newC = k + s.a * h * h
        return {
          b: clamp(newB, -8, 8),
          c: clamp(newC, -8, 8),
        }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // 1. Cartesian Grid Axes
    nodes.push(
      line({ x1: 20, y1: OY, x2: SCENE.width - 20, y2: OY, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      line({ x1: OX, y1: 20, x2: OX, y2: SCENE.height - 20, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      text({ x: SCENE.width - 26, y: OY - 8, text: 'x', size: 12, fill: ctx.inkSoft, font: 'math' }),
      text({ x: OX + 8, y: 28, text: 'y', size: 12, fill: ctx.inkSoft, font: 'math' }),
    )

    // Axis tick marks
    for (let x = -8; x <= 8; x += 2) {
      if (x === 0) continue
      const cx = OX + x * UNIT
      nodes.push(
        line({ x1: cx, y1: OY - 4, x2: cx, y2: OY + 4, stroke: ctx.inkSoft, strokeWidth: 1 }),
        text({ x: cx, y: OY + 16, text: String(x), size: 9, fill: ctx.inkSoft, align: 'center', font: 'mono' }),
      )
    }

    // 2. Parabola Curve Path
    const a = s.da === 0 ? 0.25 : s.da
    const b = s.db
    const c = s.dc
    const pts: Array<{ x: number; y: number }> = []

    for (let px = -11; px <= 11; px += 0.2) {
      const py = a * px * px + b * px + c
      const screenX = OX + px * UNIT
      const screenY = OY - py * UNIT
      if (screenY >= -50 && screenY <= SCENE.height + 50) {
        pts.push({ x: screenX, y: screenY })
      }
    }

    if (pts.length > 1) {
      nodes.push(
        path({
          points: pts,
          stroke: s.discriminant > 0 ? '#10b981' : s.discriminant === 0 ? '#f59e0b' : '#ef4444',
          strokeWidth: 3,
          glow: {
            color: s.discriminant > 0 ? '#10b981' : s.discriminant === 0 ? '#f59e0b' : '#ef4444',
            blur: 8,
          },
        }),
      )
    }

    // 3. Axis of Symmetry
    const vx = OX + s.vertexX * UNIT
    const vy = OY - s.vertexY * UNIT

    if (s.showAxis) {
      nodes.push(
        line({
          x1: vx,
          y1: 20,
          x2: vx,
          y2: SCENE.height - 20,
          stroke: '#a855f7',
          strokeWidth: 1.5,
          dash: [6, 4],
        }),
        text({
          x: vx + 6,
          y: 35,
          text: `x = ${s.vertexX.toFixed(2)}`,
          size: 10,
          weight: 700,
          fill: '#a855f7',
          font: 'mono',
        }),
      )
    }

    // 4. Parabolic Focus Point and Directrix Line
    if (s.showFocus && Math.abs(a) > 0.1) {
      const fDist = 1 / (4 * a)
      const focusY = OY - (s.vertexY + fDist) * UNIT
      const directrixY = OY - (s.vertexY - fDist) * UNIT

      nodes.push(
        // Focus point
        circle({ x: vx, y: focusY, r: 5, fill: '#ec4899', stroke: '#ffffff', strokeWidth: 1.5 }),
        text({ x: vx + 8, y: focusY - 4, text: 'Focus F', size: 9, fill: '#ec4899', weight: 700 }),
        // Directrix line
        line({ x1: 30, y1: directrixY, x2: SCENE.width - 30, y2: directrixY, stroke: '#ec4899', strokeWidth: 1, dash: [4, 4] }),
        text({ x: 35, y: directrixY - 6, text: 'Directrix', size: 9, fill: '#ec4899' }),
      )
    }

    // 5. Roots on x-axis
    if (s.discriminant > 0) {
      const rx1 = OX + s.root1 * UNIT
      const rx2 = OX + s.root2 * UNIT
      nodes.push(
        circle({ x: rx1, y: OY, r: 6, fill: '#10b981', stroke: '#ffffff', strokeWidth: 2 }),
        text({ x: rx1, y: OY - 12, text: `x₁ = ${s.root1.toFixed(2)}`, size: 10, weight: 700, fill: '#10b981', align: 'center', font: 'mono' }),
        circle({ x: rx2, y: OY, r: 6, fill: '#10b981', stroke: '#ffffff', strokeWidth: 2 }),
        text({ x: rx2, y: OY - 12, text: `x₂ = ${s.root2.toFixed(2)}`, size: 10, weight: 700, fill: '#10b981', align: 'center', font: 'mono' }),
      )
    } else if (s.discriminant === 0) {
      nodes.push(
        circle({ x: vx, y: OY, r: 7, fill: '#f59e0b', stroke: '#ffffff', strokeWidth: 2 }),
        text({ x: vx, y: OY - 14, text: `Double Root x = ${s.root1.toFixed(2)}`, size: 10, weight: 700, fill: '#f59e0b', align: 'center', font: 'mono' }),
      )
    }

    // 6. Draggable Vertex Point
    if (s.showVertex) {
      nodes.push(
        circle({
          x: vx,
          y: vy,
          r: 8,
          fill: '#38bdf8',
          stroke: '#ffffff',
          strokeWidth: 2.5,
          glow: { color: '#38bdf8', blur: 10 },
        }),
        text({
          x: vx,
          y: vy + (s.a > 0 ? 18 : -12),
          text: `Vertex (${s.vertexX.toFixed(1)}, ${s.vertexY.toFixed(1)})`,
          size: 10,
          weight: 800,
          fill: '#38bdf8',
          align: 'center',
          font: 'mono',
        }),
      )
    }

    // 7. Live Quadratic Formula & Discriminant HUD Card
    const discColor = s.discriminant > 0 ? '#10b981' : s.discriminant === 0 ? '#f59e0b' : '#ef4444'
    const discHUD = formulaHUD({
      x: 30,
      y: 25,
      w: 240,
      title: 'Quadratic Formula & Nature of Roots',
      formula: 'x = (-b ± √(b² - 4ac)) / 2a',
      values: [
        { label: 'Equation', value: `${s.a}x² ${s.b >= 0 ? '+' : '−'} ${Math.abs(s.b)}x ${s.c >= 0 ? '+' : '−'} ${Math.abs(s.c)} = 0`, color: '#38bdf8' },
        { label: 'Discriminant Δ', value: `${s.discriminant.toFixed(2)}`, color: discColor },
        { label: 'Vertex Form', value: `y = ${s.a}(x − ${s.vertexX.toFixed(1)})² ${s.vertexY >= 0 ? '+' : '−'} ${Math.abs(s.vertexY).toFixed(1)}`, color: '#a855f7' },
        { label: 'Root Nature', value: s.discriminant > 0 ? '2 Real & Distinct' : s.discriminant === 0 ? '1 Real Double Root' : 'No Real Roots (Complex)', color: discColor },
      ],
      ctx,
    })
    nodes.push(...discHUD)

    // Top status badge
    nodes.push(
      badge({
        x: SCENE.width - 150,
        y: 35,
        label: s.discriminant > 0 ? '🟢 Δ > 0 : 2 Real Roots' : s.discriminant === 0 ? '🟡 Δ = 0 : 1 Double Root' : '🔴 Δ < 0 : No Real Roots',
        color: discColor,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 12,
      }),
    )

    return nodes
  },
}
