import { arrow, badge, rect, text } from '../objects/primitives'
import { approach, clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Force and Pressure (Class 8).
 * The same force is pressed into sand through different contact areas. The
 * sinking depth is driven by the computed pressure, so the needle-versus-plank
 * comparison is something the student produces rather than reads.
 */

type State = {
  force: number
  tool: 'needle' | 'knife' | 'shoe' | 'plank'
  medium: 'sand' | 'foam' | 'clay'
  area: number
  pressure: number
  /** How deep the tool has actually sunk so far — it takes time. */
  depth: number
  /** Where the pressure would finally settle. */
  targetDepth: number
  penetrated: boolean
  /** Dents left by earlier presses. The ground remembers. */
  marks: Array<{ x: number; w: number; d: number }>
  pressCount: number
}

const SCENE = { width: 720, height: 380 }
const GROUND_Y = 200

const TOOLS: Record<State['tool'], { label: string; area: number; width: number }> = {
  needle: { label: 'Needle tip', area: 0.000002, width: 4 },
  knife: { label: 'Knife edge', area: 0.00008, width: 14 },
  shoe: { label: 'Shoe sole', area: 0.02, width: 90 },
  plank: { label: 'Wide plank', area: 0.25, width: 260 },
}

const MEDIA: Record<State['medium'], { label: string; strength: number; color: string }> = {
  sand: { label: 'Sand', strength: 120000, color: '#e0c188' },
  foam: { label: 'Foam', strength: 30000, color: '#c7d2fe' },
  clay: { label: 'Clay', strength: 400000, color: '#c08457' },
}

const createState = (): State => ({
  force: 300,
  tool: 'shoe',
  medium: 'sand',
  area: TOOLS.shoe.area,
  pressure: 0,
  depth: 0,
  targetDepth: 0,
  penetrated: false,
  marks: [],
  pressCount: 0,
})

export const pressureSim: SimulationDefinition<State> = {
  id: 'pressure',
  title: 'Force, Area and Pressure',
  summary: 'Press the same force through a needle or a plank and watch the pressure change by millions.',
  subjectId: 'physics',
  tags: ['pressure', 'force', 'area', 'pascal', 'newton', 'sharp'],

  scene: SCENE,
  // Steady-state instrument: the clock only animates the tool sinking to its
  // new depth, so it is settled until a control moves. A stopwatch and a
  // Start button here were controls with nothing to run.
  hasClock: false,
  autoRun: true,
  hint: 'Keep the force fixed and switch the tool: the old dents stay behind so you can compare.',

  variables: [
    { key: 'force', label: 'Force', unit: 'N', role: 'input' },
    { key: 'area', label: 'Contact area', unit: 'm²', role: 'input' },
    { key: 'pressure', label: 'Pressure', unit: 'Pa', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'force',
      label: 'Force applied',
      min: 10,
      max: 800,
      step: 10,
      unit: 'N',
      tooltip: 'Roughly the weight of the object pressing down.',
    },
    {
      kind: 'select',
      key: 'tool',
      label: 'What is pressing',
      variant: 'chips',
      options: [
        { value: 'needle', label: 'Needle' },
        { value: 'knife', label: 'Knife edge' },
        { value: 'shoe', label: 'Shoe' },
        { value: 'plank', label: 'Plank' },
      ],
      tooltip: 'Each tool spreads the same force over a very different area.',
    },
    {
      kind: 'select',
      key: 'medium',
      label: 'Surface',
      variant: 'chips',
      options: [
        { value: 'foam', label: 'Foam', swatch: '#c7d2fe' },
        { value: 'sand', label: 'Sand', swatch: '#e0c188' },
        { value: 'clay', label: 'Clay', swatch: '#c08457' },
      ],
    },
    {
      kind: 'action',
      id: 'smooth',
      label: 'Smooth the surface',
      hint: 'clears the dents left behind',
      disabled: (s) => s.marks.length === 0,
    },
  ],

  onAction: (_s, id) => {
    if (id === 'smooth') return { marks: [], depth: 0 }
  },

  onControlChange: (s, key) => {
    // Lifting the tool leaves the dent behind — the next press starts fresh.
    if (key === 'tool' || key === 'force' || key === 'medium') {
      const keep = s.depth > 4 ? [...s.marks.slice(-4), { x: 0, w: TOOLS[s.tool].width, d: s.depth }] : s.marks
      return { marks: keep, depth: 0, pressCount: s.pressCount + (s.depth > 4 ? 1 : 0) }
    }
  },

  readouts: [
    { key: 'force', label: 'Force', unit: 'N', digits: 0 },
    {
      key: 'area',
      label: 'Area',
      unit: 'm²',
      value: (s) => (s.area < 0.001 ? s.area.toExponential(1) : s.area.toFixed(3)),
      note: (s) => TOOLS[s.tool].label,
    },
    {
      key: 'pressure',
      label: 'Pressure',
      unit: 'Pa',
      primary: true,
      value: (s) => (s.pressure >= 1000 ? `${(s.pressure / 1000).toFixed(1)} k` : s.pressure.toFixed(0)),
      note: (s) => `${s.force} N ÷ ${s.area < 0.001 ? s.area.toExponential(1) : s.area} m²`,
      tooltip: 'P = F ÷ A, in newtons per square metre.',
    },
    {
      key: 'verdict',
      label: 'Result',
      value: (s) => (s.penetrated ? 'Sinks in' : 'Rests on top'),
      note: (s) => `${MEDIA[s.medium].label} gives way above ${(MEDIA[s.medium].strength / 1000).toFixed(0)} kPa`,
    },
  ],

  createState,

  derive: (s) => {
    const area = TOOLS[s.tool].area
    const pressure = s.force / area
    const strength = MEDIA[s.medium].strength
    return {
      area,
      pressure,
      penetrated: pressure > strength,
      targetDepth: clamp(Math.log10(Math.max(pressure / strength, 0.001)) * 26 + 4, 0, 120),
    }
  },

  step: (s, dt) => {
    // The tool sinks in; it does not appear at its final depth. Soft foam
    // gives way quickly, clay resists, and nothing ever springs back.
    const give = s.medium === 'foam' ? 3.2 : s.medium === 'sand' ? 1.6 : 0.7
    if (s.targetDepth <= s.depth) return
    return { depth: approach(s.depth, s.targetDepth, dt, give) }
  },

  isComplete: (s) => Math.abs(s.targetDepth - s.depth) < 0.4,

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const tool = TOOLS[s.tool]
    const medium = MEDIA[s.medium]
    const cx = SCENE.width / 2
    const depth = s.penetrated ? s.depth : 2

    // The ground material
    nodes.push(
      rect({ x: 40, y: GROUND_Y, w: SCENE.width - 80, h: SCENE.height - GROUND_Y - 40, r: 8, fill: medium.color, opacity: 0.9 }),
      text({
        x: 56,
        y: SCENE.height - 54,
        text: medium.label.toUpperCase(),
        size: 11,
        fill: 'rgba(0,0,0,0.45)',
        align: 'left',
      }),
    )

    // Dents from earlier presses stay in the surface, spread out for comparison.
    s.marks.forEach((mark, i) => {
      const mx = 90 + i * 105
      if (mx > SCENE.width - 120) return
      nodes.push(
        rect({
          x: mx - mark.w / 2 - 3,
          y: GROUND_Y,
          w: mark.w + 6,
          h: mark.d,
          r: 4,
          fill: ctx.dark ? '#0a0e1a' : '#8b6b3d',
          opacity: 0.3,
        }),
        text({
          x: mx,
          y: GROUND_Y + mark.d + 14,
          text: `${mark.d.toFixed(0)}`,
          size: 9,
          fill: ctx.inkSoft,
          align: 'center',
          font: 'mono',
        }),
      )
    })

    // The dent this pressure makes
    if (depth > 2) {
      nodes.push(
        rect({
          x: cx - tool.width / 2 - 4,
          y: GROUND_Y,
          w: tool.width + 8,
          h: depth,
          r: 4,
          fill: ctx.dark ? '#0a0e1a' : '#8b6b3d',
          opacity: 0.55,
        }),
      )
    }

    // The tool, sitting at whatever depth it reached
    const toolTop = GROUND_Y - 120 + depth
    nodes.push(
      rect({
        x: cx - tool.width / 2,
        y: toolTop,
        w: tool.width,
        h: 120,
        r: s.tool === 'needle' ? 2 : 6,
        fill: ctx.accent,
        stroke: ctx.dark ? '#0b0f1a' : '#ffffff',
        strokeWidth: 2,
        shadow: true,
      }),
      text({
        x: cx,
        y: toolTop - 14,
        text: tool.label,
        size: 12,
        fill: ctx.ink,
        align: 'center',
      }),
    )

    // Force arrow pressing down
    nodes.push(
      arrow({
        x1: cx,
        y1: toolTop - 78,
        x2: cx,
        y2: toolTop - 22,
        stroke: '#2563eb',
        strokeWidth: 5,
        head: 13,
        label: `F = ${s.force} N`,
      }),
    )

    // Area comparison bar — a visual for how small the needle really is
    const maxArea = TOOLS.plank.area
    const barW = (Math.sqrt(tool.area / maxArea) * 260) || 2
    nodes.push(
      text({ x: 40, y: 46, text: 'Contact area', size: 11, fill: ctx.inkSoft, align: 'left' }),
      rect({ x: 40, y: 56, w: 260, h: 14, r: 7, fill: ctx.gridColor }),
      rect({ x: 40, y: 56, w: Math.max(barW, 2), h: 14, r: 7, fill: ctx.accent }),
      text({
        x: 40,
        y: 88,
        text: `${s.area < 0.001 ? s.area.toExponential(1) : s.area} m²`,
        size: 12,
        fill: ctx.inkSoft,
        align: 'left',
        font: 'mono',
      }),
    )

    nodes.push(
      badge({
        x: SCENE.width - 40,
        y: 62,
        label: `P = ${s.pressure >= 1000 ? `${(s.pressure / 1000).toFixed(1)} kPa` : `${s.pressure.toFixed(0)} Pa`}`,
        color: ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 17,
        align: 'right',
      }),
      badge({
        x: SCENE.width - 40,
        y: 96,
        label: s.penetrated ? 'pressure beats the surface: it sinks' : 'surface holds: it rests on top',
        color: s.penetrated ? '#ef4444' : '#16a34a',
        plate: 'transparent',
        size: 12,
        align: 'right',
      }),
    )

    return nodes
  },
}
