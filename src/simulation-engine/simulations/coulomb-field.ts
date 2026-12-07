import { arrow, badge, circle, rect, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Electrostatics (Class 12).
 * Two draggable charges. The field arrows, the force arrows and the readouts
 * all come from Coulomb's law, so the inverse square is something you feel by
 * pulling the charges apart.
 */

type State = {
  q1: number
  q2: number
  x1: number
  x2: number
  y1: number
  y2: number
  showField: boolean
  /** Let the charges respond to the force instead of standing still. */
  freeToMove: boolean
  vx1: number
  vy1: number
  vx2: number
  vy2: number
  dragging: 0 | 1 | 2
  distance: number
  force: number
  fieldMid: number
  collided: boolean
}

const SCENE = { width: 720, height: 400 }
const PX_PER_M = 200 // 200 px = 1 metre
const K = 9e9

const createState = (): State => ({
  q1: 4,
  q2: -4,
  x1: 230,
  y1: 200,
  x2: 490,
  y2: 200,
  showField: true,
  freeToMove: true,
  vx1: 0,
  vy1: 0,
  vx2: 0,
  vy2: 0,
  dragging: 0,
  distance: 1.3,
  force: 0,
  fieldMid: 0,
  collided: false,
})

/** Field from one charge (µC) at a scene point, in N/C. */
function fieldAt(px: number, py: number, cx: number, cy: number, qMicro: number) {
  const dx = (px - cx) / PX_PER_M
  const dy = (py - cy) / PX_PER_M
  const r2 = dx * dx + dy * dy
  if (r2 < 0.0025) return { x: 0, y: 0 }
  const r = Math.sqrt(r2)
  const magnitude = (K * qMicro * 1e-6) / r2
  return { x: (magnitude * dx) / r, y: (magnitude * dy) / r }
}

export const coulombField: SimulationDefinition<State> = {
  id: 'coulomb-field',
  title: "Coulomb's Law and the Electric Field",
  summary: 'Drag the charges apart and watch the force collapse as the square of the distance.',
  subjectId: 'physics',
  tags: ['electrostatics', 'coulomb', 'charge', 'electric field', 'inverse square', 'dipole', 'field lines'],

  scene: { ...SCENE, grid: 40 },
  hasClock: true,
  hint: 'Press Start and let go: unlike charges rush together, like charges fly apart.',

  variables: [
    { key: 'q1', label: 'Charge 1', unit: 'µC', role: 'input' },
    { key: 'q2', label: 'Charge 2', unit: 'µC', role: 'input' },
    { key: 'distance', label: 'Separation', unit: 'm', role: 'derived' },
    { key: 'force', label: 'Force', unit: 'N', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'q1', label: 'Charge q₁', min: -10, max: 10, step: 0.5, unit: 'µC' },
    { kind: 'slider', key: 'q2', label: 'Charge q₂', min: -10, max: 10, step: 0.5, unit: 'µC' },
    {
      kind: 'toggle',
      key: 'showField',
      label: 'Show the electric field',
      tooltip: 'Arrows show the direction a positive test charge would be pushed.',
    },
    {
      kind: 'toggle',
      key: 'freeToMove',
      label: 'Let the charges move',
      tooltip: 'With this on, each charge accelerates along the force acting on it while the clock runs.',
      hint: 'they obey F = ma like anything else',
    },
  ],

  readouts: [
    { key: 'q1', label: 'q₁', unit: 'µC', digits: 1 },
    { key: 'q2', label: 'q₂', unit: 'µC', digits: 1 },
    { key: 'distance', label: 'Separation r', unit: 'm', digits: 2 },
    {
      key: 'force',
      label: 'Force',
      unit: 'N',
      digits: 3,
      primary: true,
      note: (s) => (s.q1 * s.q2 > 0 ? 'repulsive: like charges' : s.q1 * s.q2 < 0 ? 'attractive: unlike charges' : 'no force'),
      tooltip: 'F = k q₁q₂ / r²',
    },
    {
      key: 'fieldMid',
      label: 'Field at midpoint',
      unit: 'N/C',
      value: (s) => s.fieldMid.toFixed(0),
      note: () => 'vector sum of both charges',
    },
  ],

  graphs: [
    {
      id: 'f-r',
      title: 'Force against separation: the inverse-square curve',
      xLabel: 'r (m)',
      yLabel: 'F (N)',
      mode: 'function',
      xRange: [0.1, 2.5],
      series: [
        {
          key: 'curve',
          label: 'F = k q₁q₂ / r²',
          color: '#4f46e5',
          points: (s: State) => {
            const pts = []
            for (let r = 0.15; r <= 2.5; r += 0.02) {
              pts.push({ x: r, y: Math.abs((K * s.q1 * 1e-6 * s.q2 * 1e-6) / (r * r)) })
            }
            return pts
          },
        },
        { key: 'now', label: 'Now', color: '#ef4444', points: (s: State) => [{ x: s.distance, y: Math.abs(s.force) }] },
      ],
      height: 175,
    },
  ],

  createState,

  derive: (s) => {
    const dx = (s.x2 - s.x1) / PX_PER_M
    const dy = (s.y2 - s.y1) / PX_PER_M
    const distance = Math.max(0.12, Math.hypot(dx, dy))
    const force = (K * s.q1 * 1e-6 * s.q2 * 1e-6) / (distance * distance)
    const mx = (s.x1 + s.x2) / 2
    const my = (s.y1 + s.y2) / 2
    const e1 = fieldAt(mx, my, s.x1, s.y1, s.q1)
    const e2 = fieldAt(mx, my, s.x2, s.y2, s.q2)
    return { distance, force, fieldMid: Math.hypot(e1.x + e2.x, e1.y + e2.y) }
  },

  step: (s, dt) => {
    if (!s.freeToMove || s.dragging !== 0) return
    const dx = s.x2 - s.x1
    const dy = s.y2 - s.y1
    const pixels = Math.max(18, Math.hypot(dx, dy))
    const ux = dx / pixels
    const uy = dy / pixels

    // Attraction pulls each charge towards the other, repulsion pushes apart.
    // The visual scale keeps it watchable; the 1/r² shape is the real thing.
    const magnitude = Math.min(2600, Math.abs(s.force) * 2600)
    const sign = s.force < 0 ? 1 : -1
    const drag = 0.55

    let vx1 = (s.vx1 + sign * ux * magnitude * dt) * (1 - drag * dt)
    let vy1 = (s.vy1 + sign * uy * magnitude * dt) * (1 - drag * dt)
    let vx2 = (s.vx2 - sign * ux * magnitude * dt) * (1 - drag * dt)
    let vy2 = (s.vy2 - sign * uy * magnitude * dt) * (1 - drag * dt)

    let x1 = s.x1 + vx1 * dt
    let y1 = s.y1 + vy1 * dt
    let x2 = s.x2 + vx2 * dt
    let y2 = s.y2 + vy2 * dt

    // Bounce off the edges of the stage rather than vanishing off it.
    if (x1 < 40 || x1 > SCENE.width - 40) {
      vx1 = -vx1 * 0.6
      x1 = clamp(x1, 40, SCENE.width - 40)
    }
    if (y1 < 40 || y1 > SCENE.height - 40) {
      vy1 = -vy1 * 0.6
      y1 = clamp(y1, 40, SCENE.height - 40)
    }
    if (x2 < 40 || x2 > SCENE.width - 40) {
      vx2 = -vx2 * 0.6
      x2 = clamp(x2, 40, SCENE.width - 40)
    }
    if (y2 < 40 || y2 > SCENE.height - 40) {
      vy2 = -vy2 * 0.6
      y2 = clamp(y2, 40, SCENE.height - 40)
    }

    // Opposite charges that meet neutralise each other and stop.
    const collided = Math.hypot(x2 - x1, y2 - y1) < 34 && s.q1 * s.q2 < 0
    if (collided) return { x1, y1, x2, y2, vx1: 0, vy1: 0, vx2: 0, vy2: 0, collided: true }

    return { x1, y1, x2, y2, vx1, vy1, vx2, vy2, collided: false }
  },

  onPointer: (s, pointer) => {
    // Grabbing a charge stops it dead — you are holding it.
    if (pointer.phase === 'up') return { dragging: 0 }
    if (pointer.phase === 'down') {
      const d1 = Math.hypot(pointer.x - s.x1, pointer.y - s.y1)
      const d2 = Math.hypot(pointer.x - s.x2, pointer.y - s.y2)
      if (d1 < 40 && d1 <= d2) return { dragging: 1, vx1: 0, vy1: 0, collided: false }
      if (d2 < 40) return { dragging: 2, vx2: 0, vy2: 0, collided: false }
      return { dragging: 0 }
    }
    if (s.dragging === 0) return
    const x = clamp(pointer.x, 40, SCENE.width - 40)
    const y = clamp(pointer.y, 40, SCENE.height - 40)
    return s.dragging === 1 ? { x1: x, y1: y } : { x2: x, y2: y }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // Field arrows on a coarse grid
    if (s.showField) {
      for (let gx = 50; gx < SCENE.width; gx += 52) {
        for (let gy = 46; gy < SCENE.height; gy += 52) {
          const e1 = fieldAt(gx, gy, s.x1, s.y1, s.q1)
          const e2 = fieldAt(gx, gy, s.x2, s.y2, s.q2)
          const ex = e1.x + e2.x
          const ey = e1.y + e2.y
          const magnitude = Math.hypot(ex, ey)
          if (magnitude < 1) continue
          // Log scaling keeps distant arrows visible without overwhelming close ones.
          const len = clamp(Math.log10(magnitude) * 7, 4, 22)
          const ux = (ex / magnitude) * len
          const uy = (ey / magnitude) * len
          nodes.push(
            arrow({
              x1: gx - ux / 2,
              y1: gy - uy / 2,
              x2: gx + ux / 2,
              y2: gy + uy / 2,
              stroke: ctx.dark ? '#64748b' : '#94a3b8',
              strokeWidth: 1.5,
              head: 5,
              opacity: 0.85,
            }),
          )
        }
      }
    }

    // Line joining the charges, labelled with r
    nodes.push(
      { type: 'line', x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, stroke: ctx.inkSoft, strokeWidth: 1.5, dash: [6, 5] },
      text({
        x: (s.x1 + s.x2) / 2,
        y: (s.y1 + s.y2) / 2 - 12,
        text: `r = ${s.distance.toFixed(2)} m`,
        size: 12,
        fill: ctx.ink,
        align: 'center',
        font: 'mono',
        plate: ctx.dark ? 'rgba(19,24,40,0.85)' : 'rgba(255,255,255,0.9)',
      }),
    )

    // Force arrows on each charge — pointing apart if repulsive
    const attractive = s.q1 * s.q2 < 0
    const magnitude = Math.abs(s.force)
    if (magnitude > 1e-6) {
      const len = clamp(20 + Math.log10(magnitude + 1) * 60, 20, 120)
      const dx = (s.x2 - s.x1) / Math.max(1, Math.hypot(s.x2 - s.x1, s.y2 - s.y1))
      const dy = (s.y2 - s.y1) / Math.max(1, Math.hypot(s.x2 - s.x1, s.y2 - s.y1))
      const dir = attractive ? 1 : -1
      nodes.push(
        arrow({
          x1: s.x1,
          y1: s.y1,
          x2: s.x1 + dx * len * dir,
          y2: s.y1 + dy * len * dir,
          stroke: '#ef4444',
          strokeWidth: 4,
          head: 11,
        }),
        arrow({
          x1: s.x2,
          y1: s.y2,
          x2: s.x2 - dx * len * dir,
          y2: s.y2 - dy * len * dir,
          stroke: '#ef4444',
          strokeWidth: 4,
          head: 11,
        }),
      )
    }

    // The charges themselves with glowing aura and equipotential rings
    const drawCharge = (x: number, y: number, q: number, name: string) => {
      const radius = 18 + Math.abs(q) * 1.8
      const isPos = q > 0
      const isNeg = q < 0
      const colour = isPos ? '#ef4444' : isNeg ? '#0284c7' : '#94a3b8'
      const glowColor = isPos ? '#dc2626' : isNeg ? '#0369a1' : '#64748b'

      // Equipotential contour rings
      if (Math.abs(q) > 0.5) {
        nodes.push(
          circle({ x, y, r: radius * 1.8, stroke: colour, strokeWidth: 1, opacity: 0.35, dash: [4, 4] }),
          circle({ x, y, r: radius * 2.8, stroke: colour, strokeWidth: 1, opacity: 0.2, dash: [6, 6] }),
        )
      }

      nodes.push(
        circle({
          x,
          y,
          r: radius,
          fill: colour,
          stroke: '#ffffff',
          strokeWidth: 3,
          shadow: true,
          glow: { color: glowColor, blur: 16 },
        }),
        text({
          x,
          y: y + 7,
          text: isPos ? '+' : isNeg ? '−' : '0',
          size: 26,
          weight: 800,
          fill: '#ffffff',
          align: 'center',
        }),
        text({
          x,
          y: y + radius + 18,
          text: `${name} = ${q > 0 ? '+' : ''}${q} µC`,
          size: 12,
          weight: 750,
          fill: colour,
          align: 'center',
          font: 'mono',
          plate: ctx.dark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
        }),
      )
    }
    drawCharge(s.x1, s.y1, s.q1, 'Charge q₁')
    drawCharge(s.x2, s.y2, s.q2, 'Charge q₂')

    if (s.collided) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 70,
          label: '💥 CHARGES NEUTRALIZED: Unlike electrostatic attraction brought them together',
          color: '#16a34a',
          plate: 'rgba(22, 163, 74, 0.2)',
          size: 12,
        }),
      )
    }

    // Live Coulomb's Law Analytical HUD Card
    nodes.push(
      rect({
        x: 24,
        y: 16,
        w: 430,
        h: 56,
        r: 8,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: 36,
        y: 32,
        text: "COULOMB'S LAW:  F = k · |q₁ · q₂| ÷ r²",
        size: 10,
        weight: 800,
        fill: ctx.accent,
        align: 'left',
      }),
      text({
        x: 36,
        y: 54,
        text: `F = (9×10⁹)·|${s.q1}µ·${s.q2}µ| ÷ (${s.distance.toFixed(2)}m)² = ${Math.abs(s.force).toFixed(3)} N`,
        size: 13,
        weight: 800,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
      badge({
        x: SCENE.width - 24,
        y: 28,
        label: attractive ? 'ATTRACTIVE (Unlike)' : s.force === 0 ? 'NEUTRAL' : 'REPULSIVE (Like)',
        color: attractive ? '#16a34a' : '#ef4444',
        plate: attractive ? 'rgba(22, 163, 74, 0.16)' : 'rgba(239, 68, 68, 0.16)',
        size: 11,
        align: 'right',
      }),
    )

    return nodes
  },
}

