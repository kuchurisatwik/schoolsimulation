import { badge, circle, formulaHUD, line, rect, text } from '../objects/primitives'
import { approach, clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Acids, Bases and Salts (Class 7 · Chapter 5, Class 10 · Chapter 2).
 * 
 * Interactive Titration & Indicator Laboratory.
 * Drop acid or base into a beaker, choose indicators (Universal, Litmus, Phenolphthalein),
 * and observe live logarithmic hydronium ion concentration [H+] and [OH-] shift.
 */

type State = {
  acidDrops: number
  baseDrops: number
  indicator: 'universal' | 'litmus' | 'phenolphthalein'
  strength: 'weak' | 'strong'
  ph: number
  shownPh: number
  nature: string
  colour: string
  mixing: number
  activeDropper: 'acid' | 'base' | null
  dropAnim: number
}

const SCENE = { width: 720, height: 380 }
const BEAKER = { x: 230, y: 105, w: 220, h: 220 }

const createState = (): State => ({
  acidDrops: 0,
  baseDrops: 0,
  indicator: 'universal',
  strength: 'weak',
  ph: 7.0,
  shownPh: 7.0,
  nature: 'Neutral',
  colour: '#22c55e',
  mixing: 0,
  activeDropper: null,
  dropAnim: 0,
})

function universalColour(ph: number): string {
  const stops: Array<[number, string]> = [
    [0, '#ef4444'],
    [2, '#f97316'],
    [4, '#facc15'],
    [7, '#22c55e'],
    [9, '#06b6d4'],
    [11, '#3b82f6'],
    [14, '#7c3aed'],
  ]
  for (let i = 0; i < stops.length - 1; i++) {
    const [p1, c1] = stops[i]
    const [p2, c2] = stops[i + 1]
    if (ph >= p1 && ph <= p2) return ph - p1 < (p2 - p1) / 2 ? c1 : c2
  }
  return '#22c55e'
}

export const phLab: SimulationDefinition<State> = {
  id: 'ph-lab',
  title: 'Acid–Base pH Titration Lab',
  summary: 'Titrate acids and bases, test indicators, and inspect live [H⁺] & [OH⁻] ionic equilibrium.',
  subjectId: 'chemistry',
  tags: ['acid', 'base', 'ph', 'indicator', 'litmus', 'neutralisation', 'salt', 'titration', 'equilibrium'],

  scene: SCENE,
  // Not a timed experiment: the clock only eases the shown pH to whatever the
  // drops dictate, so it sits complete until a control moves. Advertising
  // Start/Step/speed gave students buttons that could not do anything.
  hasClock: false,
  autoRun: true,
  hint: 'Tap the Acid/Base droppers above the beaker or drag sliders to titrate to exact pH 7.0!',

  variables: [
    { key: 'acidDrops', label: 'Acid Added', unit: 'drops', role: 'input' },
    { key: 'baseDrops', label: 'Base Added', unit: 'drops', role: 'input' },
    { key: 'ph', label: 'Solution pH', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'acidDrops', label: 'Acid (HCl / CH₃COOH)', min: 0, max: 25, step: 1, unit: 'drops' },
    { kind: 'slider', key: 'baseDrops', label: 'Base (NaOH / NH₄OH)', min: 0, max: 25, step: 1, unit: 'drops' },
    {
      kind: 'select',
      key: 'strength',
      label: 'Electrolyte Strength',
      variant: 'chips',
      options: [
        { value: 'weak', label: 'Weak (Vinegar / Soap)' },
        { value: 'strong', label: 'Strong (0.1M HCl / NaOH)' },
      ],
      tooltip: 'Strong acids and bases dissociate 100%, causing sharp titration curves.',
    },
    {
      kind: 'select',
      key: 'indicator',
      label: 'Indicator Solution',
      variant: 'chips',
      options: [
        { value: 'universal', label: 'Universal (Full Range)' },
        { value: 'litmus', label: 'Litmus (Red ↔ Blue)' },
        { value: 'phenolphthalein', label: 'Phenolphthalein (Pink in Base)' },
      ],
    },
    { kind: 'action', id: 'neutralise', label: '🎯 Auto-Neutralise (pH 7.0)', variant: 'primary' },
    { kind: 'action', id: 'rinse', label: '💧 Rinse with Pure Distilled Water', variant: 'secondary' },
  ],

  readouts: [
    { key: 'ph', label: 'Measured pH', digits: 2, primary: true, value: (s) => s.shownPh, note: (s) => (s.mixing > 0.05 ? 'Swirling…' : `${s.nature} Solution`) },
    { key: 'nature', label: 'Solution Nature', value: (s) => s.nature },
    { key: 'acidDrops', label: 'Acid Volume', unit: 'drops', digits: 0 },
    { key: 'baseDrops', label: 'Base Volume', unit: 'drops', digits: 0 },
    {
      key: 'indicatorColour',
      label: 'Indicator State',
      value: (s) => {
        if (s.indicator === 'litmus') return s.shownPh < 6.8 ? 'Crimson Red (Acidic)' : s.shownPh > 7.2 ? 'Cobalt Blue (Basic)' : 'Purple (Neutral)'
        if (s.indicator === 'phenolphthalein') return s.shownPh > 8.3 ? 'Vibrant Pink' : 'Crystal Clear'
        return s.shownPh < 6 ? 'Red / Orange / Yellow' : s.shownPh > 8 ? 'Cyan / Blue / Violet' : 'Emerald Green'
      },
    },
  ],

  graphs: [
    {
      id: 'scale',
      title: 'Universal pH Scale (0 to 14)',
      xLabel: 'pH',
      yLabel: 'Indicator',
      mode: 'bars',
      height: 140,
      bars: (s: State) =>
        Array.from({ length: 15 }, (_, ph) => ({
          label: String(ph),
          value: Math.abs(ph - s.shownPh) < 0.6 ? 12 : 3,
          color: universalColour(ph),
        })),
    },
  ],

  createState,

  derive: (s) => {
    const power = s.strength === 'strong' ? 0.44 : 0.22
    const net = s.baseDrops - s.acidDrops
    let ph = 7.0
    if (net > 0) {
      ph = clamp(7.0 + Math.min(7.0, Math.log10(1 + net * (s.strength === 'strong' ? 120 : 12)) * power * 2.6), 7, 14)
    } else if (net < 0) {
      const absNet = Math.abs(net)
      ph = clamp(7.0 - Math.min(7.0, Math.log10(1 + absNet * (s.strength === 'strong' ? 120 : 12)) * power * 2.6), 0, 7)
    }
    const nature = s.shownPh < 6.8 ? 'Acidic' : s.shownPh > 7.2 ? 'Basic' : 'Neutral'
    return { ph, nature, colour: universalColour(s.shownPh) }
  },

  step: (s, dt) => {
    const shownPh = approach(s.shownPh, s.ph, dt, 2.2)
    const dropAnim = s.dropAnim > 0 ? Math.max(0, s.dropAnim - dt * 2.5) : 0
    return { shownPh, mixing: Math.abs(s.ph - shownPh), dropAnim }
  },

  isComplete: (s) => Math.abs(s.ph - s.shownPh) < 0.02,

  onAction: (s, id) => {
    if (id === 'rinse') return { acidDrops: 0, baseDrops: 0, dropAnim: 0 }
    if (id === 'neutralise') {
      const max = Math.max(s.acidDrops, s.baseDrops, 5)
      return { acidDrops: max, baseDrops: max, dropAnim: 1.0 }
    }
  },

  onPointer: (s, pointer) => {
    if (pointer.phase === 'down') {
      // Tap acid pipette
      if (pointer.x >= BEAKER.x + 20 && pointer.x <= BEAKER.x + 70 && pointer.y < BEAKER.y) {
        return { acidDrops: clamp(s.acidDrops + 1, 0, 25), activeDropper: 'acid', dropAnim: 1.0 }
      }
      // Tap base pipette
      if (pointer.x >= BEAKER.x + BEAKER.w - 70 && pointer.x <= BEAKER.x + BEAKER.w - 20 && pointer.y < BEAKER.y) {
        return { baseDrops: clamp(s.baseDrops + 1, 0, 25), activeDropper: 'base', dropAnim: 1.0 }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // 1. Pipette Droppers Above Beaker
    const acidPx = BEAKER.x + 45
    const basePx = BEAKER.x + BEAKER.w - 45

    // Acid Dropper (Red)
    nodes.push(
      rect({ x: acidPx - 10, y: 35, w: 20, h: 45, r: 4, fill: '#ef4444', opacity: 0.85 }),
      rect({ x: acidPx - 4, y: 80, w: 8, h: 18, r: 2, fill: '#dc2626' }),
      text({ x: acidPx, y: 28, text: '🧪 ACID (+1)', size: 10, weight: 700, fill: '#ef4444', align: 'center' }),
    )

    // Base Dropper (Blue)
    nodes.push(
      rect({ x: basePx - 10, y: 35, w: 20, h: 45, r: 4, fill: '#3b82f6', opacity: 0.85 }),
      rect({ x: basePx - 4, y: 80, w: 8, h: 18, r: 2, fill: '#2563eb' }),
      text({ x: basePx, y: 28, text: '🧪 BASE (+1)', size: 10, weight: 700, fill: '#3b82f6', align: 'center' }),
    )

    // Animated Falling Drops
    if (s.dropAnim > 0) {
      const dropY = 98 + (1 - s.dropAnim) * 35
      const dropColor = s.activeDropper === 'acid' ? '#ef4444' : '#3b82f6'
      nodes.push(
        circle({
          x: s.activeDropper === 'acid' ? acidPx : basePx,
          y: dropY,
          r: 5,
          fill: dropColor,
          glow: { color: dropColor, blur: 6 },
        }),
      )
    }

    // 2. Beaker Solution Body
    const liquidH = BEAKER.h - 55
    let fluidColor = universalColour(s.shownPh)
    if (s.indicator === 'litmus') {
      fluidColor = s.shownPh < 6.8 ? '#ef4444' : s.shownPh > 7.2 ? '#3b82f6' : '#9333ea'
    } else if (s.indicator === 'phenolphthalein') {
      fluidColor = s.shownPh > 8.3 ? '#ec4899' : 'rgba(226, 232, 240, 0.4)'
    }

    // Beaker glass
    nodes.push(
      rect({
        x: BEAKER.x,
        y: BEAKER.y,
        w: BEAKER.w,
        h: BEAKER.h,
        r: 14,
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(100, 116, 139, 0.6)',
        strokeWidth: 3,
        fill: ctx.dark ? 'rgba(15, 23, 42, 0.6)' : 'rgba(248, 250, 252, 0.8)',
      }),
      // Liquid
      rect({
        x: BEAKER.x + 8,
        y: BEAKER.y + BEAKER.h - liquidH - 8,
        w: BEAKER.w - 16,
        h: liquidH,
        r: 10,
        fill: fluidColor,
        opacity: 0.82,
        glow: { color: fluidColor, blur: 12 },
      }),
      // Meniscus
      line({
        x1: BEAKER.x + 12,
        y1: BEAKER.y + BEAKER.h - liquidH - 6,
        x2: BEAKER.x + BEAKER.w - 12,
        y2: BEAKER.y + BEAKER.h - liquidH - 6,
        stroke: '#ffffff',
        strokeWidth: 2,
        dash: [4, 4],
      }),
    )

    // Beaker volume markings
    for (let i = 1; i <= 4; i++) {
      const gy = BEAKER.y + BEAKER.h - 20 - i * 36
      nodes.push(
        line({ x1: BEAKER.x + 8, y1: gy, x2: BEAKER.x + 22, y2: gy, stroke: '#ffffff', opacity: 0.6, strokeWidth: 1.5 }),
        text({ x: BEAKER.x + 26, y: gy + 3, text: `${i * 50} mL`, size: 9, fill: '#ffffff', opacity: 0.8, font: 'mono' }),
      )
    }

    // Litmus paper strip dipped into solution
    nodes.push(
      rect({
        x: BEAKER.x + BEAKER.w / 2 - 12,
        y: BEAKER.y + 10,
        w: 24,
        h: BEAKER.h - 40,
        r: 3,
        fill: '#fde047',
        stroke: '#ca8a04',
        strokeWidth: 1,
      }),
      rect({
        x: BEAKER.x + BEAKER.w / 2 - 12,
        y: BEAKER.y + BEAKER.h - liquidH - 8,
        w: 24,
        h: liquidH + 8,
        r: 3,
        fill: s.shownPh < 6.8 ? '#ef4444' : s.shownPh > 7.2 ? '#3b82f6' : '#a855f7',
      }),
      text({
        x: BEAKER.x + BEAKER.w / 2,
        y: BEAKER.y + 24,
        text: 'LITMUS',
        size: 7,
        weight: 800,
        fill: '#713f12',
        align: 'center',
      }),
    )

    // Giant digital pH display in center
    nodes.push(
      text({
        x: BEAKER.x + BEAKER.w / 2,
        y: BEAKER.y + BEAKER.h - 45,
        text: `pH ${s.shownPh.toFixed(2)}`,
        size: 26,
        weight: 900,
        fill: '#ffffff',
        align: 'center',
        glow: { color: '#000000', blur: 6 },
        font: 'mono',
      }),
      text({
        x: BEAKER.x + BEAKER.w / 2,
        y: BEAKER.y + BEAKER.h - 22,
        text: `[${s.nature.toUpperCase()}]`,
        size: 11,
        weight: 800,
        fill: '#ffffff',
        align: 'center',
      }),
    )

    // Salt crystallization animation at neutral point
    if (Math.abs(s.shownPh - 7.0) < 0.3 && (s.acidDrops > 0 || s.baseDrops > 0)) {
      nodes.push(
        badge({
          x: BEAKER.x + BEAKER.w / 2,
          y: BEAKER.y + 70,
          label: '✨ Neutral Salt Formed: HCl + NaOH → NaCl + H₂O',
          color: '#10b981',
          plate: 'rgba(16, 185, 129, 0.25)',
          size: 11,
        }),
      )
      for (let i = 0; i < 9; i++) {
        nodes.push(
          rect({
            x: BEAKER.x + 35 + i * 18,
            y: BEAKER.y + BEAKER.h - 16,
            w: 6,
            h: 6,
            r: 1,
            fill: '#ffffff',
            stroke: '#94a3b8',
            strokeWidth: 1,
          }),
        )
      }
    }

    // 3. Left Hand Side: Vertical Universal pH Scale Strip
    nodes.push(
      text({ x: 30, y: 65, text: 'pH Color Scale', size: 11, weight: 700, fill: ctx.inkSoft }),
    )
    for (let ph = 0; ph <= 14; ph++) {
      const y = 80 + ph * 17
      const isCurrent = Math.abs(ph - Math.round(s.shownPh)) === 0
      nodes.push(
        rect({
          x: 30,
          y,
          w: 80,
          h: 15,
          r: 3,
          fill: universalColour(ph),
          stroke: isCurrent ? '#ffffff' : 'none',
          strokeWidth: isCurrent ? 2 : 0,
        }),
        text({ x: 120, y: y + 11, text: `pH ${ph}`, size: 10, weight: isCurrent ? 800 : 500, fill: ctx.ink, font: 'mono' }),
      )
      if (isCurrent) {
        nodes.push({
          type: 'arrow',
          x1: 175,
          y1: y + 7,
          x2: 155,
          y2: y + 7,
          stroke: ctx.accent,
          strokeWidth: 2.5,
          head: 6,
        })
      }
    }

    // 4. Right Hand Side: Logarithmic Hydronium & Hydroxide HUD Card
    const hConc = Math.pow(10, -s.shownPh)
    const ohConc = Math.pow(10, -(14 - s.shownPh))
    const ionHUD = formulaHUD({
      x: 475,
      y: 65,
      w: 220,
      title: 'Ionic Equilibrium & Water Constant',
      formula: 'pH = -log₁₀[H⁺] · Kw = [H⁺][OH⁻] = 10⁻¹⁴',
      values: [
        { label: 'Hydronium [H⁺]', value: `${hConc < 1e-4 ? hConc.toExponential(2) : hConc.toFixed(4)} M`, color: '#ef4444' },
        { label: 'Hydroxide [OH⁻]', value: `${ohConc < 1e-4 ? ohConc.toExponential(2) : ohConc.toFixed(4)} M`, color: '#3b82f6' },
        { label: 'pOH', value: (14 - s.shownPh).toFixed(2), color: '#a855f7' },
        { label: 'Ionic Product Kw', value: '1.0 × 10⁻¹⁴', color: '#10b981' },
      ],
      ctx,
    })
    nodes.push(...ionHUD)

    return nodes
  },
}
