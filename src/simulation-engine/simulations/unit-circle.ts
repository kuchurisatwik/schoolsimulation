import { arc, badge, circle, formulaHUD, line, rect, text } from '../objects/primitives'
import { clamp, toDegrees, toRadians } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Trigonometry (Class 10 · Chapter 8, Class 11 · Trigonometric Functions).
 * 
 * Interactive Unit Circle Studio.
 * Drag the phasor around the unit circle to see trigonometric projections (sin, cos, tan),
 * Pythagorean identity verification, and exact radian/degree coordinates.
 */

type State = {
  angle: number
  autoSpin: boolean
  showTriangle: boolean
  showTangent: boolean
  showSpecialAngles: boolean
  sin: number
  cos: number
  tan: number
  quadrant: number
}

const SCENE = { width: 720, height: 400 }
const CX = 230
const CY = 200
const R = 145

const SPECIAL_ANGLES = [
  { deg: 0, rad: '0' },
  { deg: 30, rad: 'π/6' },
  { deg: 45, rad: 'π/4' },
  { deg: 60, rad: 'π/3' },
  { deg: 90, rad: 'π/2' },
  { deg: 120, rad: '2π/3' },
  { deg: 135, rad: '3π/4' },
  { deg: 150, rad: '5π/6' },
  { deg: 180, rad: 'π' },
  { deg: 210, rad: '7π/6' },
  { deg: 225, rad: '5π/4' },
  { deg: 240, rad: '4π/3' },
  { deg: 270, rad: '3π/2' },
  { deg: 300, rad: '5π/3' },
  { deg: 315, rad: '7π/4' },
  { deg: 330, rad: '11π/6' },
]

const createState = (): State => ({
  angle: 45,
  autoSpin: false,
  showTriangle: true,
  showTangent: true,
  showSpecialAngles: true,
  sin: Math.sin(toRadians(45)),
  cos: Math.cos(toRadians(45)),
  tan: 1,
  quadrant: 1,
})

export const unitCircle: SimulationDefinition<State> = {
  id: 'unit-circle',
  title: 'The Trigonometric Unit Circle',
  summary: 'Drag the rotating point: Sine is vertical height, Cosine is horizontal width, Tangent is slope.',
  subjectId: 'mathematics',
  tags: ['trigonometry', 'sine', 'cosine', 'tangent', 'unit circle', 'radian', 'angle', 'quadrant', 'pythagoras'],

  scene: { ...SCENE, grid: 40 },
  hasClock: true,
  hint: 'Drag the glowing blue handle around the circle or pick a special angle!',

  variables: [
    { key: 'angle', label: 'Angle θ', unit: '°', role: 'input' },
    { key: 'sin', label: 'sin θ (y-coord)', role: 'derived' },
    { key: 'cos', label: 'cos θ (x-coord)', role: 'derived' },
    { key: 'tan', label: 'tan θ (slope)', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'angle', label: 'Angle θ', min: 0, max: 360, step: 1, unit: '°' },
    { kind: 'toggle', key: 'autoSpin', label: 'Auto-Rotate Phasor' },
    { kind: 'toggle', key: 'showTriangle', label: 'Show Reference Right Triangle' },
    { kind: 'toggle', key: 'showTangent', label: 'Show Tangent Line (tan θ)' },
    { kind: 'toggle', key: 'showSpecialAngles', label: 'Show Standard Radian Ticks' },
  ],

  readouts: [
    {
      key: 'angle',
      label: 'Angle θ',
      unit: '°',
      digits: 0,
      note: (s) => `${(s.angle / 180).toFixed(2)}π radians`,
    },
    { key: 'sin', label: 'sin θ (Height)', digits: 3, primary: true, note: () => 'Vertical Projection' },
    { key: 'cos', label: 'cos θ (Width)', digits: 3, note: () => 'Horizontal Projection' },
    {
      key: 'tan',
      label: 'tan θ (sin/cos)',
      value: (s) => (Math.abs(s.cos) < 0.001 ? '±∞ (Undefined)' : s.tan.toFixed(3)),
      note: () => 'Tangent slope line',
    },
    {
      key: 'identity',
      label: 'sin²θ + cos²θ',
      value: (s) => (s.sin * s.sin + s.cos * s.cos).toFixed(4),
      note: () => 'Pythagorean Theorem = 1.000',
    },
    { key: 'quadrant', label: 'Quadrant', value: (s) => `Quadrant ${['I (+,+)', 'II (-,+)', 'III (-,-)', 'IV (+,-)'][s.quadrant - 1]}` },
  ],

  graphs: [
    {
      id: 'wave',
      title: 'Sine & Cosine Continuous Harmonic Waves',
      xLabel: 'θ (degrees)',
      yLabel: 'value',
      mode: 'function',
      xRange: [0, 360],
      yRange: [-1.2, 1.2],
      series: [
        {
          key: 'sin',
          label: 'sin θ',
          color: '#8b5cf6',
          points: () => {
            const pts = []
            for (let d = 0; d <= 360; d += 4) pts.push({ x: d, y: Math.sin(toRadians(d)) })
            return pts
          },
        },
        {
          key: 'cos',
          label: 'cos θ',
          color: '#06b6d4',
          points: () => {
            const pts = []
            for (let d = 0; d <= 360; d += 4) pts.push({ x: d, y: Math.cos(toRadians(d)) })
            return pts
          },
        },
        { key: 'now', label: 'Current Angle', color: '#ef4444', points: (s: State) => [{ x: s.angle, y: s.sin }] },
      ],
      height: 160,
    },
  ],

  createState,

  derive: (s) => {
    const rad = toRadians(s.angle)
    const cos = Math.cos(rad)
    const sin = Math.sin(rad)
    // At 90° and 270° cos is float noise rather than exactly zero, so sin/cos
    // yields a huge *finite* number (~1.6e16). Every display guards against
    // that, but carrying it in state is a trap for anything added later — a
    // graph series, say, would have its y-axis destroyed by one such point.
    // tan is genuinely undefined there, so say so.
    const tan = Math.abs(cos) < 1e-12 ? (sin >= 0 ? Infinity : -Infinity) : sin / cos

    return {
      sin,
      cos,
      tan,
      quadrant: Math.floor((((s.angle % 360) + 360) % 360) / 90) + 1,
    }
  },

  step: (s, dt) => {
    if (!s.autoSpin) return
    return { angle: (s.angle + 35 * dt) % 360 }
  },

  onPointer: (_s, pointer) => {
    const dx = pointer.x - CX
    const dy = CY - pointer.y
    if (Math.hypot(dx, dy) < 20) return
    const rawAngle = (toDegrees(Math.atan2(dy, dx)) + 360) % 360
    return { angle: Math.round(rawAngle) }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const px = CX + s.cos * R
    const py = CY - s.sin * R

    // 1. Cartesian Plane Axes
    nodes.push(
      line({ x1: CX - R - 35, y1: CY, x2: CX + R + 35, y2: CY, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      line({ x1: CX, y1: CY - R - 35, x2: CX, y2: CY + R + 35, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
      text({ x: CX + R + 24, y: CY - 6, text: '+1', size: 10, fill: ctx.inkSoft, align: 'center', font: 'mono' }),
      text({ x: CX - R - 24, y: CY - 6, text: '-1', size: 10, fill: ctx.inkSoft, align: 'center', font: 'mono' }),
      text({ x: CX + 8, y: CY - R - 14, text: '+1', size: 10, fill: ctx.inkSoft, align: 'left', font: 'mono' }),
      text({ x: CX + 8, y: CY + R + 18, text: '-1', size: 10, fill: ctx.inkSoft, align: 'left', font: 'mono' }),
    )

    // 2. Glowing Unit Circle Perimeter
    nodes.push(
      circle({
        x: CX,
        y: CY,
        r: R,
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.5)',
        strokeWidth: 2,
        fill: ctx.dark ? 'rgba(15, 23, 42, 0.35)' : 'rgba(241, 245, 249, 0.45)',
        glow: { color: ctx.accent, blur: 6 },
      }),
    )

    // Standard special radian ticks
    if (s.showSpecialAngles) {
      for (const sp of SPECIAL_ANGLES) {
        const rad = toRadians(sp.deg)
        const sx1 = CX + Math.cos(rad) * (R - 6)
        const sy1 = CY - Math.sin(rad) * (R - 6)
        const sx2 = CX + Math.cos(rad) * (R + 6)
        const sy2 = CY - Math.sin(rad) * (R + 6)
        const lx = CX + Math.cos(rad) * (R + 18)
        const ly = CY - Math.sin(rad) * (R + 18)

        nodes.push(
          line({ x1: sx1, y1: sy1, x2: sx2, y2: sy2, stroke: ctx.inkSoft, strokeWidth: 1 }),
          text({ x: lx, y: ly + 3, text: sp.rad, size: 8, fill: ctx.inkSoft, align: 'center', font: 'math' }),
        )
      }
    }

    // 3. Sector Angle Arc
    nodes.push(
      arc({
        x: CX,
        y: CY,
        r: 36,
        start: -s.angle,
        end: 0,
        sector: true,
        fill: 'rgba(139, 92, 246, 0.25)',
        stroke: '#8b5cf6',
        strokeWidth: 1.5,
      }),
      text({
        x: CX + 48 * Math.cos(toRadians(s.angle / 2)),
        y: CY - 48 * Math.sin(toRadians(s.angle / 2)) + 4,
        text: `${Math.round(s.angle)}°`,
        size: 11,
        weight: 700,
        fill: '#8b5cf6',
        align: 'center',
        font: 'mono',
      }),
    )

    // 4. Trigonometric Projections (Reference Triangle)
    if (s.showTriangle) {
      // Horizontal Cosine Bar (Cyan)
      nodes.push(
        line({ x1: CX, y1: CY, x2: px, y2: CY, stroke: '#06b6d4', strokeWidth: 3.5 }),
        text({
          x: (CX + px) / 2,
          y: CY + (s.sin >= 0 ? 18 : -10),
          text: `cos θ = ${s.cos.toFixed(2)}`,
          size: 10,
          weight: 700,
          fill: '#06b6d4',
          align: 'center',
          font: 'mono',
        }),
      )
      // Vertical Sine Bar (Purple)
      nodes.push(
        line({ x1: px, y1: CY, x2: px, y2: py, stroke: '#8b5cf6', strokeWidth: 3.5 }),
        text({
          x: px + (s.cos >= 0 ? 10 : -10),
          y: (CY + py) / 2,
          text: `sin θ = ${s.sin.toFixed(2)}`,
          size: 10,
          weight: 700,
          fill: '#8b5cf6',
          align: s.cos >= 0 ? 'left' : 'right',
          font: 'mono',
        }),
      )
    }

    // 5. Tangent Line Projection
    if (s.showTangent && Math.abs(s.cos) > 0.05) {
      const tanY = CY - s.tan * R
      const clampedTanY = clamp(tanY, CY - 260, CY + 260)
      nodes.push(
        line({
          x1: CX + R,
          y1: CY,
          x2: CX + R,
          y2: clampedTanY,
          stroke: '#f59e0b',
          strokeWidth: 3,
        }),
        line({
          x1: CX,
          y1: CY,
          x2: CX + R,
          y2: clampedTanY,
          stroke: '#f59e0b',
          strokeWidth: 1,
          dash: [4, 4],
        }),
        text({
          x: CX + R + 10,
          y: (CY + clampedTanY) / 2,
          text: `tan θ = ${s.tan.toFixed(2)}`,
          size: 10,
          weight: 700,
          fill: '#f59e0b',
          align: 'left',
          font: 'mono',
        }),
      )
    }

    // 6. Phasor Radius Hypotenuse (r = 1) & Handle
    nodes.push(
      line({ x1: CX, y1: CY, x2: px, y2: py, stroke: ctx.ink, strokeWidth: 2.5 }),
      circle({
        x: px,
        y: py,
        r: 10,
        fill: '#38bdf8',
        stroke: '#ffffff',
        strokeWidth: 3,
        glow: { color: '#38bdf8', blur: 10 },
      }),
    )

    // Top status badge
    const quadNames = ['Quadrant I (All +)', 'Quadrant II (Sin +)', 'Quadrant III (Tan +)', 'Quadrant IV (Cos +)']
    nodes.push(
      badge({
        x: CX,
        y: 28,
        label: `🧭 ${quadNames[s.quadrant - 1]} · Point P(cos θ, sin θ) = (${s.cos.toFixed(3)}, ${s.sin.toFixed(3)})`,
        color: ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 12,
      }),
    )

    // 7. Right Hand Side: Trigonometric Formula & Identity HUD Card
    const trigHUD = formulaHUD({
      x: 440,
      y: 55,
      w: 255,
      title: 'Trigonometric Relations & Identities',
      formula: 'sin²θ + cos²θ = 1 · tan θ = sin θ / cos θ',
      values: [
        { label: 'Angle θ', value: `${s.angle.toFixed(1)}° (${(s.angle / 180).toFixed(2)}π rad)`, color: '#38bdf8' },
        { label: 'cos θ (Base / Hyp)', value: s.cos.toFixed(4), color: '#06b6d4' },
        { label: 'sin θ (Perp / Hyp)', value: s.sin.toFixed(4), color: '#8b5cf6' },
        { label: 'tan θ (Perp / Base)', value: Math.abs(s.cos) < 0.001 ? 'Undefined (±∞)' : s.tan.toFixed(4), color: '#f59e0b' },
        { label: 'sin²θ + cos²θ', value: (s.sin * s.sin + s.cos * s.cos).toFixed(4), color: '#10b981' },
      ],
      ctx,
    })
    nodes.push(...trigHUD)

    // ASTC Rule Card
    nodes.push(
      rect({
        x: 440,
        y: 265,
        w: 255,
        h: 80,
        r: 10,
        fill: ctx.dark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)',
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(203, 213, 225, 0.8)',
        strokeWidth: 1.5,
      }),
      text({ x: 455, y: 285, text: 'ASTC SIGN RULE ("All Silver Tea Cups")', size: 10, weight: 700, fill: ctx.inkSoft }),
      text({
        x: 455,
        y: 310,
        text: 'Q I: All (+),  Q II: Sin (+),  Q III: Tan (+),  Q IV: Cos (+)',
        size: 9,
        weight: 600,
        fill: ctx.ink,
      }),
      text({
        x: 455,
        y: 330,
        text: `Current Sign: sin=${s.sin >= 0 ? '+' : '-'}, cos=${s.cos >= 0 ? '+' : '-'}, tan=${
          Number.isFinite(s.tan) ? (s.tan >= 0 ? '+' : '-') : 'undefined'
        }`,
        size: 9,
        weight: 700,
        fill: '#10b981',
        font: 'mono',
      }),
    )

    return nodes
  },
}
