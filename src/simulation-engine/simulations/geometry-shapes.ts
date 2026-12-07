import { arc, badge, circle, line, polygon, text } from '../objects/primitives'
import { approach, toRadians } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Basic Geometry (Class 6).
 * Build a regular polygon, split it into triangles from one vertex, and see
 * why the angle sum is always (n − 2) × 180°.
 */

type State = {
  sides: number
  rotation: number
  showTriangles: boolean
  showAngles: boolean
  /** Eased copy of `rotation` so the shape turns rather than jumping. */
  spin: number
  angleSum: number
  eachAngle: number
  triangles: number
}

const SCENE = { width: 700, height: 420 }
const CX = 300
const CY = 210
const R = 140

const createState = (): State => ({
  sides: 5,
  rotation: 0,
  showTriangles: true,
  showAngles: true,
  spin: 0,
  angleSum: 540,
  eachAngle: 108,
  triangles: 3,
})

function vertices(n: number, rotation: number) {
  const points = []
  for (let i = 0; i < n; i++) {
    const angle = toRadians(rotation - 90 + (360 * i) / n)
    points.push({ x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) })
  }
  return points
}

export const geometryShapes: SimulationDefinition<State> = {
  id: 'geometry-shapes',
  title: 'Shape and Angle Explorer',
  summary: 'Add sides to the shape and watch the angle sum follow a simple rule.',
  subjectId: 'mathematics',
  tags: ['geometry', 'polygon', 'angle', 'triangle', 'angle sum', 'shapes'],

  scene: { ...SCENE, grid: 35 },
  hasClock: false,
  autoRun: true,
  hint: 'Drag the Sides slider: count how many triangles the shape splits into.',

  variables: [
    { key: 'sides', label: 'Number of sides', unit: '', role: 'input' },
    { key: 'angleSum', label: 'Angle sum', unit: '°', role: 'derived' },
    { key: 'eachAngle', label: 'Each interior angle', unit: '°', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'sides',
      label: 'Sides (n)',
      min: 3,
      max: 12,
      step: 1,
      tooltip: 'Triangle, quadrilateral, pentagon… all the way to a 12-sided shape.',
    },
    { kind: 'slider', key: 'rotation', label: 'Rotate shape', min: 0, max: 360, step: 5, unit: '°' },
    {
      kind: 'toggle',
      key: 'showTriangles',
      label: 'Split into triangles',
      tooltip: 'Draw every diagonal from one vertex. You always get n − 2 triangles.',
    },
    { kind: 'toggle', key: 'showAngles', label: 'Show angle marks' },
  ],

  readouts: [
    { key: 'sides', label: 'Sides', digits: 0 },
    { key: 'triangles', label: 'Triangles inside', digits: 0, note: (s) => `n − 2 = ${s.sides} − 2` },
    {
      key: 'angleSum',
      label: 'Angle sum',
      unit: '°',
      digits: 0,
      primary: true,
      note: (s) => `${s.triangles} × 180°`,
    },
    { key: 'eachAngle', label: 'Each angle', unit: '°', digits: 1, note: () => 'sum ÷ n (regular shape)' },
  ],

  createState,

  step: (s, dt) => ({ spin: approach(s.spin, s.rotation, dt, 5) }),

  derive: (s) => ({
    triangles: s.sides - 2,
    angleSum: (s.sides - 2) * 180,
    eachAngle: ((s.sides - 2) * 180) / s.sides,
  }),

  build: (s, ctx): SceneNode[] => {
    const pts = vertices(s.sides, s.spin)
    const nodes: SceneNode[] = []

    nodes.push(
      polygon({
        points: pts,
        fill: ctx.dark ? 'rgba(167,139,250,0.16)' : 'rgba(124,58,237,0.1)',
        stroke: ctx.accent,
        strokeWidth: 2.5,
      }),
    )

    if (s.showTriangles) {
      for (let i = 2; i < s.sides - 1; i++) {
        nodes.push(line({ x1: pts[0].x, y1: pts[0].y, x2: pts[i].x, y2: pts[i].y, stroke: ctx.accent, strokeWidth: 1.4, dash: [5, 4], opacity: 0.85 }))
      }
      // Number each triangle so the (n − 2) rule is countable, not just stated.
      for (let i = 0; i < s.sides - 2; i++) {
        const a = pts[0]
        const b = pts[i + 1]
        const c = pts[i + 2]
        nodes.push(
          text({
            x: (a.x + b.x + c.x) / 3,
            y: (a.y + b.y + c.y) / 3 + 4,
            text: String(i + 1),
            size: 12,
            fill: ctx.accent,
            align: 'center',
            font: 'mono',
          }),
        )
      }
    }

    pts.forEach((p, i) => {
      nodes.push(circle({ x: p.x, y: p.y, r: 5, fill: ctx.accent, stroke: ctx.surface, strokeWidth: 2 }))
      if (s.showAngles) {
        const prev = pts[(i - 1 + s.sides) % s.sides]
        const next = pts[(i + 1) % s.sides]
        const a1 = Math.atan2(prev.y - p.y, prev.x - p.x)
        const a2 = Math.atan2(next.y - p.y, next.x - p.x)
        let start = a1
        let end = a2
        // Always draw the interior side of the angle.
        let delta = end - start
        while (delta <= -Math.PI) delta += Math.PI * 2
        while (delta > Math.PI) delta -= Math.PI * 2
        if (delta < 0) {
          start = a2
          end = a1
        }
        nodes.push(
          arc({
            x: p.x,
            y: p.y,
            r: 22,
            start: (start * 180) / Math.PI,
            end: (end * 180) / Math.PI,
            stroke: '#f59e0b',
            strokeWidth: 2,
          }),
        )
      }
    })

    // Side-length ticks show the shape is regular
    for (let i = 0; i < s.sides; i++) {
      const a = pts[i]
      const b = pts[(i + 1) % s.sides]
      const mx = (a.x + b.x) / 2
      const my = (a.y + b.y) / 2
      const nx = (b.y - a.y) / Math.hypot(b.x - a.x, b.y - a.y)
      const ny = -(b.x - a.x) / Math.hypot(b.x - a.x, b.y - a.y)
      nodes.push(line({ x1: mx - nx * 5, y1: my - ny * 5, x2: mx + nx * 5, y2: my + ny * 5, stroke: ctx.inkSoft, strokeWidth: 1.6 }))
    }

    const names = ['Triangle', 'Quadrilateral', 'Pentagon', 'Hexagon', 'Heptagon', 'Octagon', 'Nonagon', 'Decagon', 'Hendecagon', 'Dodecagon']
    const panelX = 500

    nodes.push(
      badge({
        x: panelX,
        y: 60,
        label: names[s.sides - 3] ?? `${s.sides}-gon`,
        color: ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 15,
      }),
      text({ x: panelX, y: 120, text: 'S = (n − 2) × 180°', size: 15, fill: ctx.ink, align: 'center', font: 'math' }),
      text({
        x: panelX,
        y: 152,
        text: `= (${s.sides} − 2) × 180°`,
        size: 14,
        fill: ctx.inkSoft,
        align: 'center',
        font: 'math',
      }),
      text({
        x: panelX,
        y: 188,
        text: `= ${s.angleSum}°`,
        size: 20,
        weight: 800,
        fill: ctx.accent,
        align: 'center',
        font: 'math',
      }),
      text({
        x: panelX,
        y: 232,
        text: `each angle = ${s.eachAngle.toFixed(1)}°`,
        size: 13,
        fill: ctx.inkSoft,
        align: 'center',
        font: 'mono',
      }),
    )

    return nodes
  },
}
