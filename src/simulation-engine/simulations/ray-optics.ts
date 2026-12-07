import { arrow, badge, circle, ellipse, line, path, rect, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Light — Reflection and Refraction (Class 10).
 * Slide the object along the principal axis and watch the image jump from
 * real-and-inverted to virtual-and-upright as it crosses the focus.
 */

type State = {
  device: 'convex-lens' | 'concave-lens' | 'concave-mirror' | 'convex-mirror'
  objectDistance: number
  focalLength: number
  objectHeight: number
  showRays: boolean
  imageDistance: number
  imageHeight: number
  magnification: number
  imageType: string
  /** Clock for the candle flame. */
  t: number
}

const SCENE = { width: 760, height: 380 }
const AXIS_Y = 200
const CENTRE_X = 380
const PX_PER_CM = 9

const createState = (): State => ({
  device: 'convex-lens',
  objectDistance: 30,
  focalLength: 12,
  objectHeight: 5,
  showRays: true,
  imageDistance: 0,
  imageHeight: 0,
  magnification: 0,
  imageType: '',
  t: 0,
})

/** Signed focal length under the real-is-positive convention used below. */
function signedFocal(state: State): number {
  return state.device === 'concave-lens' || state.device === 'convex-mirror'
    ? -state.focalLength
    : state.focalLength
}

export const rayOptics: SimulationDefinition<State> = {
  id: 'ray-optics',
  title: 'Lenses and Mirrors',
  summary: 'Move the object past the focus and watch the image flip, grow and vanish.',
  subjectId: 'physics',
  tags: ['light', 'lens', 'mirror', 'refraction', 'reflection', 'image', 'focal length', 'magnification'],

  scene: { ...SCENE, grid: 38 },
  hasClock: false,
  autoRun: true,
  hint: 'Slide the object inside the focal length: the image turns virtual and upright.',

  variables: [
    { key: 'objectDistance', label: 'Object distance', unit: 'cm', role: 'input' },
    { key: 'focalLength', label: 'Focal length', unit: 'cm', role: 'input' },
    { key: 'imageDistance', label: 'Image distance', unit: 'cm', role: 'derived' },
    { key: 'magnification', label: 'Magnification', unit: '', role: 'derived' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'device',
      label: 'Optical device',
      variant: 'chips',
      options: [
        { value: 'convex-lens', label: 'Convex lens' },
        { value: 'concave-lens', label: 'Concave lens' },
        { value: 'concave-mirror', label: 'Concave mirror' },
        { value: 'convex-mirror', label: 'Convex mirror' },
      ],
    },
    {
      kind: 'slider',
      key: 'objectDistance',
      label: 'Object distance (u)',
      min: 5,
      max: 40,
      step: 1,
      unit: 'cm',
      tooltip: 'How far the object sits from the lens or mirror.',
    },
    { kind: 'slider', key: 'focalLength', label: 'Focal length (f)', min: 5, max: 25, step: 1, unit: 'cm' },
    { kind: 'slider', key: 'objectHeight', label: 'Object height', min: 2, max: 9, step: 0.5, unit: 'cm' },
    { kind: 'toggle', key: 'showRays', label: 'Show construction rays' },
  ],

  readouts: [
    { key: 'objectDistance', label: 'Object distance', unit: 'cm', digits: 0 },
    {
      key: 'imageDistance',
      label: 'Image distance',
      unit: 'cm',
      digits: 1,
      primary: true,
      // Show the signed focal length substituted in. The old label flipped the
      // operator for diverging optics, which contradicted `derive` — that
      // always computes 1/f − 1/u, because the sign lives in f, not the sign
      // of the term. Substituting the actual numbers also makes the convention
      // visible instead of asking the student to take it on trust.
      note: (s) => `1/v = 1/(${signedFocal(s)}) − 1/${s.objectDistance}`,
    },
    {
      key: 'magnification',
      label: 'Magnification',
      digits: 2,
      note: (s) => (Math.abs(s.magnification) > 1 ? 'enlarged' : Math.abs(s.magnification) < 1 ? 'diminished' : 'same size'),
    },
    { key: 'imageHeight', label: 'Image height', unit: 'cm', digits: 1 },
    { key: 'imageType', label: 'Image', value: (s) => s.imageType },
  ],

  createState,

  step: (s, dt) => ({ t: s.t + dt }),

  derive: (s) => {
    const f = signedFocal(s)
    const u = s.objectDistance
    // 1/v = 1/f - 1/u, with v > 0 meaning a real image on the far side.
    const inverse = 1 / f - 1 / u
    const v = Math.abs(inverse) < 1e-6 ? Infinity : 1 / inverse
    const magnification = Number.isFinite(v) ? -v / u : Infinity
    const imageHeight = Number.isFinite(magnification) ? magnification * s.objectHeight : Infinity

    let imageType = 'No image: rays stay parallel'
    if (Number.isFinite(v)) {
      const real = v > 0
      imageType = `${real ? 'Real' : 'Virtual'}, ${magnification < 0 ? 'inverted' : 'upright'}`
    }

    return { imageDistance: Number.isFinite(v) ? v : 0, magnification, imageHeight, imageType }
  },


  onPointer: (_s, pointer) => {
    if (!pointer.down) return
    // Dragging along the principal axis changes object distance
    if (pointer.y > AXIS_Y - 140 && pointer.y < AXIS_Y + 140) {
      const dist = clamp(Math.round((CENTRE_X - pointer.x) / PX_PER_CM), 5, 40)
      if (dist >= 5 && dist <= 40) {
        return { objectDistance: dist }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const f = signedFocal(s)
    const isMirror = s.device.includes('mirror')
    const isConvex = s.device.includes('convex')

    // 1. Optical Bench Rail & Metric Graduations
    nodes.push(
      rect({ x: 20, y: AXIS_Y - 4, w: SCENE.width - 40, h: 8, r: 4, fill: ctx.dark ? '#1e293b' : '#e2e8f0' }),
      line({ x1: 20, y1: AXIS_Y, x2: SCENE.width - 20, y2: AXIS_Y, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
    )

    // Tick gradations every 5 cm along the rail
    for (let cm = -35; cm <= 35; cm += 5) {
      const gx = CENTRE_X + cm * PX_PER_CM
      if (gx >= 30 && gx <= SCENE.width - 30) {
        nodes.push(
          line({ x1: gx, y1: AXIS_Y - 6, x2: gx, y2: AXIS_Y + 6, stroke: ctx.inkSoft, strokeWidth: 1 }),
        )
      }
    }

    const objX = CENTRE_X - s.objectDistance * PX_PER_CM
    const objTop = AXIS_Y - s.objectHeight * PX_PER_CM
    const imgX = isMirror
      ? CENTRE_X - s.imageDistance * PX_PER_CM
      : CENTRE_X + s.imageDistance * PX_PER_CM
    const imgTop = AXIS_Y - s.imageHeight * PX_PER_CM

    // 2. High-Precision Glass Optical Element
    if (!isMirror) {
      if (isConvex) {
        // Biconvex Lens with glass gradient highlight
        nodes.push(
          ellipse({ x: CENTRE_X, y: AXIS_Y, rx: 16, ry: 120, fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38bdf8', strokeWidth: 2.5, shadow: true }),
          line({ x1: CENTRE_X, y1: AXIS_Y - 120, x2: CENTRE_X, y2: AXIS_Y + 120, stroke: 'rgba(56, 189, 248, 0.4)', strokeWidth: 1, dash: [4, 4] }),
        )
      } else {
        // Biconcave Lens
        nodes.push(
          path({
            points: [
              { x: CENTRE_X - 16, y: AXIS_Y - 120 },
              { x: CENTRE_X - 6, y: AXIS_Y },
              { x: CENTRE_X - 16, y: AXIS_Y + 120 },
              { x: CENTRE_X + 16, y: AXIS_Y + 120 },
              { x: CENTRE_X + 6, y: AXIS_Y },
              { x: CENTRE_X + 16, y: AXIS_Y - 120 },
            ],
            fill: 'rgba(56, 189, 248, 0.2)',
            stroke: '#38bdf8',
            strokeWidth: 2,
          }),
        )
      }
    } else {
      // Curved Spherical Mirror
      nodes.push(
        path({
          points: isConvex
            ? [
                { x: CENTRE_X - 14, y: AXIS_Y - 110 },
                { x: CENTRE_X + 8, y: AXIS_Y },
                { x: CENTRE_X - 14, y: AXIS_Y + 110 },
              ]
            : [
                { x: CENTRE_X + 14, y: AXIS_Y - 110 },
                { x: CENTRE_X - 8, y: AXIS_Y },
                { x: CENTRE_X + 14, y: AXIS_Y + 110 },
              ],
          smooth: true,
          stroke: '#94a3b8',
          strokeWidth: 6,
          shadow: true,
        }),
      )
    }

    // Optical Centre O
    nodes.push(
      circle({ x: CENTRE_X, y: AXIS_Y, r: 4, fill: '#0284c7' }),
      text({ x: CENTRE_X, y: AXIS_Y + 18, text: 'O', size: 12, weight: 800, fill: '#0284c7', align: 'center', font: 'mono' }),
    )

    // 3. Focal Points (F1, F2, 2F1, 2F2)
    const markFocus = (px: number, label: string, color = ctx.accent) => {
      nodes.push(
        circle({ x: px, y: AXIS_Y, r: 4, fill: color, glow: { color, blur: 6 } }),
        text({ x: px, y: AXIS_Y + 18, text: label, size: 11, weight: 700, fill: color, align: 'center', font: 'mono' }),
      )
    }
    markFocus(CENTRE_X - s.focalLength * PX_PER_CM, 'F₁')
    markFocus(CENTRE_X + s.focalLength * PX_PER_CM, 'F₂')
    markFocus(CENTRE_X - 2 * s.focalLength * PX_PER_CM, '2F₁', ctx.inkSoft)
    markFocus(CENTRE_X + 2 * s.focalLength * PX_PER_CM, '2F₂', ctx.inkSoft)

    // 4. Draggable Candle Object with Glowing Flame
    nodes.push(
      // Candle Body (Green Arrow)
      arrow({ x1: objX, y1: AXIS_Y, x2: objX, y2: objTop, stroke: '#16a34a', strokeWidth: 5, head: 13 }),
      // Glowing Candle Flame
      circle({
        x: objX,
        y: objTop - 8 + Math.sin(s.t * 7) * 1.5,
        r: 7 + Math.sin(s.t * 11) * 1.5,
        fill: '#f59e0b',
        opacity: 0.85,
        glow: { color: '#ea580c', blur: 16 },
      }),
      circle({ x: objX, y: objTop - 9 + Math.sin(s.t * 9) * 1.2, r: 3.5, fill: '#fef08a' }),
      text({ x: objX, y: objTop - 20, text: `Object (u = ${s.objectDistance} cm)`, size: 11, weight: 700, fill: '#16a34a', align: 'center' }),
    )

    // 5. Image (Real Inverted or Virtual Upright)
    if (Number.isFinite(s.imageDistance) && Math.abs(s.imageHeight) < 16) {
      const isVirtual = s.imageType.startsWith('Virtual')
      const imgColor = isVirtual ? '#f59e0b' : '#ef4444'

      nodes.push(
        arrow({
          x1: imgX,
          y1: AXIS_Y,
          x2: imgX,
          y2: imgTop,
          stroke: imgColor,
          strokeWidth: 4.5,
          head: 12,
          dash: isVirtual ? [6, 4] : undefined,
          glow: { color: imgColor, blur: 8 },
        }),
        text({
          x: imgX,
          y: imgTop + (s.imageHeight > 0 ? -16 : 24),
          text: `Image (v = ${s.imageDistance.toFixed(1)} cm)`,
          size: 11,
          weight: 700,
          fill: imgColor,
          align: 'center',
        }),
      )
    }

    // 6. Color-Coded Three Principal Construction Rays
    if (s.showRays) {
      // Ray 1 (Cyan): Parallel to axis -> passes through focus
      nodes.push(
        line({ x1: objX, y1: objTop, x2: CENTRE_X, y2: objTop, stroke: '#06b6d4', strokeWidth: 2, glow: { color: '#06b6d4', blur: 4 } }),
      )
      const focusX = isMirror ? CENTRE_X - s.focalLength * PX_PER_CM : CENTRE_X + f * PX_PER_CM
      const slope1 = (AXIS_Y - objTop) / (focusX - CENTRE_X || 1)
      const endX = isMirror ? 40 : SCENE.width - 30
      nodes.push(
        line({
          x1: CENTRE_X,
          y1: objTop,
          x2: endX,
          y2: objTop + slope1 * (endX - CENTRE_X),
          stroke: '#06b6d4',
          strokeWidth: 2,
        }),
      )

      // Ray 2 (Magenta): Passes through optical centre O without deviation
      const slope2 = (AXIS_Y - objTop) / (CENTRE_X - objX || 1)
      const end2X = isMirror ? 40 : SCENE.width - 30
      nodes.push(
        line({
          x1: objX,
          y1: objTop,
          x2: end2X,
          y2: objTop + slope2 * (end2X - objX) * (isMirror ? -1 : 1),
          stroke: '#d946ef',
          strokeWidth: 2,
          glow: { color: '#d946ef', blur: 4 },
        }),
      )
    }

    // 7. Live Pedagogical Lens/Mirror Formula HUD Card
    nodes.push(
      rect({
        x: 24,
        y: 18,
        w: 430,
        h: 58,
        r: 8,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: 36,
        y: 34,
        text: isMirror ? "MIRROR FORMULA:  1/v + 1/u = 1/f" : "LENS FORMULA:  1/v − 1/u = 1/f",
        size: 10,
        weight: 800,
        fill: ctx.accent,
        align: 'left',
      }),
      text({
        x: 36,
        y: 56,
        text: `v = ${Number.isFinite(s.imageDistance) ? s.imageDistance.toFixed(1) : '∞'} cm,  m = ${Number.isFinite(s.magnification) ? s.magnification.toFixed(2) : '∞'}`,
        size: 14,
        weight: 800,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
      badge({
        x: SCENE.width - 24,
        y: 28,
        label: `IMAGE: ${s.imageType.toUpperCase()}`,
        color: s.imageType.startsWith('Real') ? '#ef4444' : '#f59e0b',
        plate: s.imageType.startsWith('Real') ? 'rgba(239, 68, 68, 0.16)' : 'rgba(245, 158, 11, 0.16)',
        size: 11,
        align: 'right',
      }),
    )

    return nodes
  },
}

