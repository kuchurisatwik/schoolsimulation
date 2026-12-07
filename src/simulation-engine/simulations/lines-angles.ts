import { arc, badge, circle, formulaHUD, line, text } from '../objects/primitives'
import { approach, clamp, toDegrees, toRadians } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Lines and Angles (Class 7 · Chapter 5, Class 9 · Chapter 6).
 * 
 * Interactive Parallel Lines & Transversal Studio.
 * Drag the transversal directly on the canvas, toggle parallel alignment,
 * and explore geometric theorems: Corresponding, Alternate Interior, and Co-interior angles.
 */

type State = {
  angle: number
  parallel: boolean
  secondTilt: number
  highlight: 'none' | 'corresponding' | 'alternate' | 'cointerior' | 'vertical'
  supplement: number
  lowerAngle: number
  shownAngle: number
}

const SCENE = { width: 720, height: 400 }
const LINE1_Y = 130
const LINE2_Y = 270
const CX = 360

const createState = (): State => ({
  angle: 60,
  parallel: true,
  secondTilt: 0,
  highlight: 'corresponding',
  supplement: 120,
  lowerAngle: 60,
  shownAngle: 60,
})

function crossing(angle: number, y: number): number {
  const a = toRadians(angle)
  return CX + (y - SCENE.height / 2) / Math.tan(a)
}

export const linesAngles: SimulationDefinition<State> = {
  id: 'lines-angles',
  title: 'Parallel Lines & Transversal Studio',
  summary: 'Rotate the transversal to discover which angle pairs stay strictly equal: and why parallelism matters.',
  subjectId: 'mathematics',
  tags: ['lines', 'angles', 'parallel', 'transversal', 'corresponding', 'alternate', 'supplementary', 'geometry'],

  scene: { ...SCENE, grid: 35 },
  hasClock: false,
  autoRun: true,
  hint: 'Drag the transversal line directly on the canvas or switch angle highlights to test geometric theorems!',

  variables: [
    { key: 'angle', label: 'Transversal Angle (θ₁)', unit: '°', role: 'input' },
    { key: 'supplement', label: 'Linear Pair Supplement', unit: '°', role: 'derived' },
    { key: 'lowerAngle', label: 'Lower Intersection Angle (θ₂)', unit: '°', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'angle', label: 'Transversal Angle (θ)', min: 25, max: 155, step: 1, unit: '°' },
    {
      kind: 'toggle',
      key: 'parallel',
      label: 'Enforce Parallel Lines (L₁ ∥ L₂)',
      tooltip: 'Euclid’s 5th Postulate: Corresponding & alternate angles are congruent if and only if L₁ ∥ L₂.',
    },
    {
      kind: 'slider',
      key: 'secondTilt',
      label: 'Tilt of Lower Line L₂',
      min: -20,
      max: 20,
      step: 1,
      unit: '°',
      disabled: (s) => s.parallel,
    },
    {
      kind: 'select',
      key: 'highlight',
      label: 'Geometric Angle Pair',
      variant: 'chips',
      options: [
        { value: 'none', label: 'All Angles' },
        { value: 'corresponding', label: 'Corresponding (F-shape)' },
        { value: 'alternate', label: 'Alternate Interior (Z-shape)' },
        { value: 'cointerior', label: 'Co-interior (C-shape)' },
        { value: 'vertical', label: 'Vertically Opposite (X-shape)' },
      ],
    },
  ],

  readouts: [
    { key: 'angle', label: 'Angle θ₁ (Top)', unit: '°', digits: 0, primary: true },
    { key: 'supplement', label: 'Supplementary (180° - θ₁)', unit: '°', digits: 0, note: () => `Linear Pair = 180°` },
    {
      key: 'lowerAngle',
      label: 'Angle θ₂ (Bottom)',
      unit: '°',
      digits: 0,
      note: (s) => (s.parallel ? 'Congruent (L₁ ∥ L₂)' : 'Not Equal (Non-parallel)'),
    },
    {
      key: 'cointeriorSum',
      label: 'Co-interior Sum',
      unit: '°',
      digits: 0,
      value: (s) => 180 - s.angle + s.lowerAngle,
      note: (s) => (s.parallel ? '= 180° (Supplementary)' : '≠ 180°'),
    },
  ],

  createState,

  step: (s, dt) => ({ shownAngle: approach(s.shownAngle, s.angle, dt, 8) }),

  derive: (s) => ({
    supplement: 180 - s.angle,
    lowerAngle: s.parallel ? s.angle : s.angle + s.secondTilt,
  }),

  onPointer: (_s, pointer) => {
    if (pointer.phase === 'move' || pointer.phase === 'down') {
      const dx = pointer.x - CX
      const dy = pointer.y - SCENE.height / 2
      if (Math.hypot(dx, dy) > 25) {
        const rawDeg = (toDegrees(Math.atan2(dy, dx)) + 360) % 180
        const clampedAngle = clamp(Math.round(rawDeg), 25, 155)
        return { angle: clampedAngle }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const lowerAngle = s.parallel ? s.shownAngle : s.shownAngle + s.secondTilt
    const angle = s.shownAngle
    const x1 = crossing(angle, LINE1_Y)
    const x2 = crossing(angle, LINE2_Y)
    const tilt = s.parallel ? 0 : s.secondTilt
    const slope = Math.tan(toRadians(tilt))

    // 1. Horizontal Lines L1 and L2
    nodes.push(
      line({ x1: 30, y1: LINE1_Y, x2: SCENE.width - 30, y2: LINE1_Y, stroke: ctx.inkSoft, strokeWidth: 2.5 }),
      text({ x: 40, y: LINE1_Y - 10, text: 'Line L₁', size: 10, weight: 700, fill: ctx.inkSoft }),
      line({
        x1: 30,
        y1: LINE2_Y - (x2 - 30) * slope,
        x2: SCENE.width - 30,
        y2: LINE2_Y + (SCENE.width - 30 - x2) * slope,
        stroke: ctx.inkSoft,
        strokeWidth: 2.5,
      }),
      text({ x: 40, y: LINE2_Y - 10, text: 'Line L₂', size: 10, weight: 700, fill: ctx.inkSoft }),
    )

    // Parallel indicator arrows on L1 and L2 if parallel
    if (s.parallel) {
      nodes.push(
        text({ x: 85, y: LINE1_Y - 4, text: '▶▶', size: 10, fill: '#38bdf8' }),
        text({ x: 85, y: LINE2_Y - 4, text: '▶▶', size: 10, fill: '#38bdf8' }),
      )
    }

    // 2. Transversal Line (T)
    const a = toRadians(angle)
    const dx = Math.cos(a) * 380
    const dy = Math.sin(a) * 380
    nodes.push(
      line({
        x1: CX - dx,
        y1: SCENE.height / 2 - dy,
        x2: CX + dx,
        y2: SCENE.height / 2 + dy,
        stroke: '#8b5cf6',
        strokeWidth: 3,
        glow: { color: '#8b5cf6', blur: 6 },
      }),
      text({ x: CX + dx - 10, y: SCENE.height / 2 + dy + 15, text: 'Transversal T', size: 11, weight: 800, fill: '#8b5cf6' }),
    )

    // Draggable Handle on Transversal
    const handleX = CX + Math.cos(a) * 160
    const handleY = SCENE.height / 2 + Math.sin(a) * 160
    nodes.push(
      circle({
        x: handleX,
        y: handleY,
        r: 8,
        fill: '#38bdf8',
        stroke: '#ffffff',
        strokeWidth: 2,
        glow: { color: '#38bdf8', blur: 8 },
      }),
    )

    // 3. Highlighted Angle Arcs
    const highlightColorA = '#f59e0b'
    const highlightColorB = s.parallel ? '#10b981' : '#ef4444'

    if (s.highlight === 'corresponding') {
      // Top right angle (x1, LINE1_Y) & Bottom right angle (x2, LINE2_Y)
      nodes.push(
        arc({ x: x1, y: LINE1_Y, r: 28, start: 0, end: angle, sector: true, fill: 'rgba(245, 158, 11, 0.3)', stroke: highlightColorA, strokeWidth: 2 }),
        text({ x: x1 + 35, y: LINE1_Y + 18, text: `∠1 = ${Math.round(angle)}°`, size: 10, weight: 700, fill: highlightColorA, font: 'mono' }),
        arc({ x: x2, y: LINE2_Y, r: 28, start: tilt, end: lowerAngle, sector: true, fill: 'rgba(16, 185, 129, 0.3)', stroke: highlightColorB, strokeWidth: 2 }),
        text({ x: x2 + 35, y: LINE2_Y + 18, text: `∠5 = ${Math.round(lowerAngle)}°`, size: 10, weight: 700, fill: highlightColorB, font: 'mono' }),
      )
    } else if (s.highlight === 'alternate') {
      // Alternate interior: Top left interior vs Bottom right interior
      nodes.push(
        arc({ x: x1, y: LINE1_Y, r: 28, start: angle, end: 180, sector: true, fill: 'rgba(245, 158, 11, 0.3)', stroke: highlightColorA, strokeWidth: 2 }),
        text({ x: x1 - 42, y: LINE1_Y + 20, text: `∠3 = ${Math.round(180 - angle)}°`, size: 10, weight: 700, fill: highlightColorA, font: 'mono' }),
        arc({ x: x2, y: LINE2_Y, r: 28, start: tilt, end: lowerAngle, sector: true, fill: 'rgba(16, 185, 129, 0.3)', stroke: highlightColorB, strokeWidth: 2 }),
        text({ x: x2 + 35, y: LINE2_Y - 12, text: `∠6 = ${Math.round(lowerAngle)}°`, size: 10, weight: 700, fill: highlightColorB, font: 'mono' }),
      )
    } else if (s.highlight === 'cointerior') {
      nodes.push(
        arc({ x: x1, y: LINE1_Y, r: 28, start: 0, end: angle, sector: true, fill: 'rgba(245, 158, 11, 0.3)', stroke: highlightColorA, strokeWidth: 2 }),
        arc({ x: x2, y: LINE2_Y, r: 28, start: lowerAngle, end: 180 + tilt, sector: true, fill: 'rgba(16, 185, 129, 0.3)', stroke: highlightColorB, strokeWidth: 2 }),
      )
    } else if (s.highlight === 'vertical') {
      nodes.push(
        arc({ x: x1, y: LINE1_Y, r: 24, start: 0, end: angle, sector: true, fill: 'rgba(245, 158, 11, 0.3)', stroke: highlightColorA, strokeWidth: 2 }),
        arc({ x: x1, y: LINE1_Y, r: 24, start: 180, end: 180 + angle, sector: true, fill: 'rgba(245, 158, 11, 0.3)', stroke: highlightColorA, strokeWidth: 2 }),
        text({ x: x1 + 30, y: LINE1_Y - 14, text: 'Vertically Opposite (Always Equal)', size: 9, weight: 700, fill: highlightColorA }),
      )
    }

    // Top status badge
    nodes.push(
      badge({
        x: SCENE.width / 2,
        y: 28,
        label: s.parallel ? '✅ Lines are Parallel (L₁ ∥ L₂) · Corresponding & Alternate Angles Congruent' : '⚠️ Non-Parallel Lines · Angle Equality Broken',
        color: s.parallel ? '#10b981' : '#f59e0b',
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 12,
      }),
    )

    // 4. Live Geometric Theorem HUD Card
    const geomHUD = formulaHUD({
      x: SCENE.width - 250,
      y: 60,
      w: 220,
      title: 'Geometric Angle Theorems',
      formula: 'L₁ ∥ L₂ ⟺ ∠corr₁ = ∠corr₂ · ∠alt₁ = ∠alt₂',
      values: [
        { label: 'Transversal θ₁', value: `${Math.round(s.shownAngle)}°`, color: '#38bdf8' },
        { label: 'Linear Pair (180°-θ₁)', value: `${Math.round(180 - s.shownAngle)}°`, color: '#fbbf24' },
        { label: 'Lower Angle θ₂', value: `${Math.round(lowerAngle)}°`, color: highlightColorB },
        { label: 'Co-interior Sum', value: `${Math.round(180 - s.shownAngle + lowerAngle)}°`, color: s.parallel ? '#10b981' : '#ef4444' },
      ],
      ctx,
    })
    nodes.push(...geomHUD)

    return nodes
  },
}
