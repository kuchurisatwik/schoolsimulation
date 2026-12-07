import { badge, circle, line, path, rect, text } from '../objects/primitives'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Electricity (Class 10).
 * A working circuit: change the supply voltage or the resistance and the
 * current, the electron drift speed, the meters and the bulb all respond.
 */

type State = {
  voltage: number
  r1: number
  r2: number
  useSecond: boolean
  wiring: 'series' | 'parallel'
  current: number
  totalR: number
  power: number
  phase: number
  /** Resistor temperature in °C — it climbs on I²R and cools to the room. */
  temperature: number
  /** Once burnt out the circuit is open until the resistor is replaced. */
  burnt: boolean
}

const SCENE = { width: 720, height: 380 }
const LOOP = { x: 110, y: 80, w: 500, h: 220 }

const ROOM_TEMPERATURE = 25
const BURNOUT_TEMPERATURE = 320

const createState = (): State => ({
  voltage: 12,
  r1: 20,
  r2: 30,
  useSecond: false,
  wiring: 'series',
  current: 0,
  totalR: 20,
  power: 0,
  phase: 0,
  temperature: ROOM_TEMPERATURE,
  burnt: false,
})

/** Position at parameter t ∈ [0,1) around the circuit loop. */
function pointOnLoop(t: number) {
  const { x, y, w, h } = LOOP
  const perimeter = 2 * (w + h)
  let d = ((t % 1) + 1) % 1
  d *= perimeter
  if (d < w) return { x: x + d, y }
  d -= w
  if (d < h) return { x: x + w, y: y + d }
  d -= h
  if (d < w) return { x: x + w - d, y: y + h }
  d -= w
  return { x, y: y + h - d }
}

export const ohmsLaw: SimulationDefinition<State> = {
  id: 'ohms-law',
  title: "Ohm's Law Circuit",
  summary: 'Turn up the voltage or the resistance and watch the current, and the electrons, respond.',
  subjectId: 'physics',
  tags: ['electricity', 'ohm', 'current', 'voltage', 'resistance', 'circuit', 'series', 'parallel', 'power'],

  scene: SCENE,
  hasClock: true,
  autoRun: true,
  hint: 'Set 24 V across 1 Ω and wait: the resistor gets hot enough to burn out.',

  variables: [
    { key: 'voltage', label: 'Voltage', unit: 'V', role: 'input' },
    { key: 'r1', label: 'Resistance', unit: 'Ω', role: 'input' },
    { key: 'current', label: 'Current', unit: 'A', role: 'derived' },
    { key: 'power', label: 'Power', unit: 'W', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'voltage', label: 'Supply voltage (V)', min: 0, max: 24, step: 0.5, unit: 'V' },
    { kind: 'slider', key: 'r1', label: 'Resistor R₁', min: 1, max: 100, step: 1, unit: 'Ω' },
    {
      kind: 'toggle',
      key: 'useSecond',
      label: 'Add a second resistor',
      tooltip: 'See what happens to the total resistance in series and in parallel.',
    },
    {
      kind: 'slider',
      key: 'r2',
      label: 'Resistor R₂',
      min: 1,
      max: 100,
      step: 1,
      unit: 'Ω',
      disabled: (s) => !s.useSecond,
    },
    {
      kind: 'select',
      key: 'wiring',
      label: 'How they are joined',
      variant: 'chips',
      options: [
        { value: 'series', label: 'Series' },
        { value: 'parallel', label: 'Parallel' },
      ],
      disabled: (s) => !s.useSecond,
    },
    {
      kind: 'action',
      id: 'replace',
      label: 'Replace the resistor',
      variant: 'primary',
      hint: 'fits a fresh one and lets it cool',
      disabled: (s) => !s.burnt && s.temperature < ROOM_TEMPERATURE + 5,
    },
  ],

  onAction: (_s, id) => {
    if (id === 'replace') return { burnt: false, temperature: ROOM_TEMPERATURE }
  },

  readouts: [
    { key: 'voltage', label: 'Voltage', unit: 'V', digits: 1 },
    {
      key: 'totalR',
      label: 'Total resistance',
      unit: 'Ω',
      digits: 1,
      note: (s) =>
        !s.useSecond
          ? 'single resistor'
          : s.wiring === 'series'
            ? `${s.r1} + ${s.r2}`
            : `1/R = 1/${s.r1} + 1/${s.r2}`,
    },
    {
      key: 'current',
      label: 'Current',
      unit: 'A',
      digits: 3,
      primary: true,
      note: (s) => `I = ${s.voltage} ÷ ${s.totalR.toFixed(1)}`,
      tooltip: 'From V = IR, so I = V ÷ R.',
    },
    { key: 'power', label: 'Power', unit: 'W', digits: 2, note: () => 'P = V × I' },
    {
      key: 'temperature',
      label: 'Resistor temperature',
      unit: '°C',
      digits: 0,
      note: (s) =>
        s.burnt
          ? 'burnt out: replace it'
          : s.temperature > 200
            ? 'dangerously hot'
            : s.temperature > 80
              ? 'warming up (H = I²Rt)'
              : 'cool',
    },
  ],

  graphs: [
    {
      id: 'iv',
      title: 'Current against voltage at this resistance',
      xLabel: 'V (volts)',
      yLabel: 'I (amps)',
      mode: 'function',
      xRange: [0, 24],
      series: [
        {
          key: 'line',
          label: 'I = V / R',
          color: '#2563eb',
          points: (s: State) => {
            const pts = []
            for (let v = 0; v <= 24; v += 0.5) pts.push({ x: v, y: v / s.totalR })
            return pts
          },
        },
        { key: 'now', label: 'Now', color: '#ef4444', points: (s: State) => [{ x: s.voltage, y: s.current }] },
      ],
      height: 170,
    },
  ],

  createState,

  derive: (s) => {
    const totalR = !s.useSecond
      ? s.r1
      : s.wiring === 'series'
        ? s.r1 + s.r2
        : (s.r1 * s.r2) / (s.r1 + s.r2)
    // A burnt-out resistor is an open circuit — no current at all.
    const current = s.burnt ? 0 : s.voltage / Math.max(totalR, 0.001)
    return { totalR, current, power: s.voltage * current }
  },

  step: (s, dt) => {
    // Heating effect of current: H = I²Rt, against Newtonian cooling.
    const heating = s.current * s.current * s.totalR * 2.4
    const cooling = (s.temperature - ROOM_TEMPERATURE) * 0.5
    const temperature = Math.max(ROOM_TEMPERATURE, s.temperature + (heating - cooling) * dt)
    return {
      phase: s.phase + s.current * dt * 0.12,
      temperature,
      burnt: s.burnt || temperature > BURNOUT_TEMPERATURE,
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const { x, y, w, h } = LOOP
    const isLit = s.current > 0.001 && !s.burnt
    const wire = isLit ? ctx.accent : ctx.inkSoft

    // Resistor color band palette
    const BAND_COLORS = ['#1e293b', '#78350f', '#dc2626', '#ea580c', '#eab308', '#16a34a', '#2563eb', '#7c3aed', '#64748b', '#f8fafc']

    // 1. Heavy copper circuit traces (underneath)
    nodes.push(
      rect({ x: x - 20, y: y - 20, w: w + 40, h: h + 40, r: 16, fill: ctx.dark ? '#090d16' : '#f8fafc', stroke: ctx.dark ? '#1e293b' : '#e2e8f0', strokeWidth: 2 }),
      // Circuit board corner mounting screws
      circle({ x: x - 10, y: y - 10, r: 4, fill: '#64748b', stroke: '#334155', strokeWidth: 1.5 }),
      circle({ x: x + w + 10, y: y - 10, r: 4, fill: '#64748b', stroke: '#334155', strokeWidth: 1.5 }),
      circle({ x: x - 10, y: y + h + 10, r: 4, fill: '#64748b', stroke: '#334155', strokeWidth: 1.5 }),
      circle({ x: x + w + 10, y: y + h + 10, r: 4, fill: '#64748b', stroke: '#334155', strokeWidth: 1.5 }),
    )

    // 2. Copper Bus Wires
    nodes.push(
      line({ x1: x, y1: y, x2: x + w, y2: y, stroke: wire, strokeWidth: 4, glow: isLit ? { color: ctx.accent, blur: 6 } : undefined }),
      line({ x1: x + w, y1: y, x2: x + w, y2: y + h, stroke: wire, strokeWidth: 4, glow: isLit ? { color: ctx.accent, blur: 6 } : undefined }),
      line({ x1: x, y1: y + h, x2: x + w, y2: y + h, stroke: wire, strokeWidth: 4, glow: isLit ? { color: ctx.accent, blur: 6 } : undefined }),
      line({ x1: x, y1: y, x2: x, y2: y + h, stroke: wire, strokeWidth: 4, glow: isLit ? { color: ctx.accent, blur: 6 } : undefined }),
    )

    // 3. DC Power Supply / Battery on the Left
    const by = y + h / 2
    nodes.push(
      rect({ x: x - 32, y: by - 48, w: 64, h: 96, r: 8, fill: ctx.surface, stroke: ctx.ink, strokeWidth: 2, shadow: true }),
      rect({ x: x - 26, y: by - 42, w: 52, h: 26, r: 4, fill: '#0f172a' }),
      text({ x: x, y: by - 24, text: `${s.voltage.toFixed(1)} V`, size: 14, weight: 800, fill: '#38bdf8', align: 'center', font: 'mono' }),
      // Terminals
      circle({ x: x, y: by - 3, r: 7, fill: '#dc2626', stroke: '#991b1b', strokeWidth: 1.5 }),
      text({ x: x, y: by + 1, text: '+', size: 12, weight: 800, fill: '#ffffff', align: 'center' }),
      circle({ x: x, y: by + 22, r: 7, fill: '#1e293b', stroke: '#0f172a', strokeWidth: 1.5 }),
      text({ x: x, y: by + 26, text: '−', size: 14, weight: 800, fill: '#ffffff', align: 'center' }),
      text({ x: x, y: by + 40, text: 'DC SUPPLY', size: 9, weight: 700, fill: ctx.inkSoft, align: 'center' }),
    )

    // 4. Ceramic Resistors along the top
    const heat = Math.min(1, Math.max(0, (s.temperature - 60) / (BURNOUT_TEMPERATURE - 60)))
    const bodyFill = s.burnt
      ? '#1c1917'
      : heat > 0.02
        ? `rgb(${Math.round(255)}, ${Math.round(230 - heat * 160)}, ${Math.round(210 - heat * 200)})`
        : ctx.dark ? '#1e293b' : '#f1f5f9'

    const drawCeramicResistor = (cx: number, cy: number, label: string, val: number) => {
      // Glow if hot
      if (heat > 0.2 && !s.burnt) {
        nodes.push(circle({ x: cx, y: cy, r: 38 + heat * 16, fill: '#f97316', opacity: heat * 0.35, glow: { color: '#ea580c', blur: 15 } }))
      }

      // Resistor body (axial component)
      nodes.push(
        line({ x1: cx - 44, y1: cy, x2: cx + 44, y2: cy, stroke: '#94a3b8', strokeWidth: 3 }),
        rect({ x: cx - 36, y: cy - 14, w: 72, h: 28, r: 6, fill: bodyFill, stroke: s.burnt ? '#dc2626' : ctx.ink, strokeWidth: 2, shadow: true }),
      )

      if (!s.burnt) {
        // Authentic 4-color tolerance bands
        const tens = Math.min(9, Math.floor(val / 10))
        const units = Math.floor(val % 10)
        const band1 = BAND_COLORS[tens] || '#78350f'
        const band2 = BAND_COLORS[units] || '#1e293b'
        nodes.push(
          rect({ x: cx - 22, y: cy - 13, w: 6, h: 26, fill: band1 }),
          rect({ x: cx - 10, y: cy - 13, w: 6, h: 26, fill: band2 }),
          rect({ x: cx + 4, y: cy - 13, w: 6, h: 26, fill: '#ea580c' }), // multiplier
          rect({ x: cx + 18, y: cy - 13, w: 5, h: 26, fill: '#eab308' }), // 5% gold tolerance
        )
      }

      nodes.push(
        text({
          x: cx,
          y: cy + 5,
          text: s.burnt ? 'BURNT' : `${val} Ω`,
          size: 11,
          weight: 800,
          fill: s.burnt ? '#ef4444' : ctx.ink,
          align: 'center',
          font: 'mono',
          plate: s.burnt ? 'rgba(0,0,0,0.7)' : undefined,
        }),
        text({ x: cx, y: cy - 24, text: `${label} (${val} Ω)`, size: 12, weight: 700, fill: ctx.accent, align: 'center' }),
      )

      // Smoke simulation if overheated
      if (heat > 0.45 || s.burnt) {
        for (let i = 0; i < 5; i++) {
          const t = ((s.phase * 2.0 + i * 0.2) % 1)
          nodes.push(
            circle({
              x: cx + Math.sin(t * 7 + i) * 12,
              y: cy - 22 - t * 54,
              r: 4 + t * 9,
              fill: '#94a3b8',
              opacity: (s.burnt ? 0.55 : heat * 0.6) * (1 - t),
            }),
          )
        }
      }
    }

    if (!s.useSecond) {
      drawCeramicResistor(x + w / 2, y, 'Resistor R₁', s.r1)
    } else if (s.wiring === 'series') {
      drawCeramicResistor(x + w * 0.32, y, 'Resistor R₁', s.r1)
      drawCeramicResistor(x + w * 0.68, y, 'Resistor R₂', s.r2)
    } else {
      const bx1 = x + w * 0.32
      const bx2 = x + w * 0.68
      nodes.push(
        line({ x1: bx1, y1: y, x2: bx1, y2: y - 64, stroke: wire, strokeWidth: 3.5 }),
        line({ x1: bx2, y1: y, x2: bx2, y2: y - 64, stroke: wire, strokeWidth: 3.5 }),
        line({ x1: bx1, y1: y - 64, x2: bx2, y2: y - 64, stroke: wire, strokeWidth: 3.5 }),
      )
      drawCeramicResistor((bx1 + bx2) / 2, y, 'Branch 1: R₁', s.r1)
      drawCeramicResistor((bx1 + bx2) / 2, y - 64, 'Branch 2: R₂', s.r2)
    }

    // 5. Realistic Edison Lightbulb at the Bottom
    const bulbX = x + w / 2
    const bulbY = y + h
    const brightness = Math.min(1, s.power / 24)
    if (brightness > 0.05 && !s.burnt) {
      nodes.push(
        circle({ x: bulbX, y: bulbY, r: 42 + brightness * 28, fill: '#fbbf24', opacity: brightness * 0.35, glow: { color: '#f59e0b', blur: 30 } }),
        circle({ x: bulbX, y: bulbY, r: 28 + brightness * 14, fill: '#fef08a', opacity: brightness * 0.55 }),
      )
    }
    // Bulb Glass and Base
    nodes.push(
      rect({ x: bulbX - 10, y: bulbY + 16, w: 20, h: 14, r: 2, fill: '#64748b', stroke: '#334155', strokeWidth: 1.5 }),
      line({ x1: bulbX - 8, y1: bulbY + 20, x2: bulbX + 8, y2: bulbY + 20, stroke: '#94a3b8', strokeWidth: 1.5 }),
      line({ x1: bulbX - 8, y1: bulbY + 25, x2: bulbX + 8, y2: bulbY + 25, stroke: '#94a3b8', strokeWidth: 1.5 }),
      circle({
        x: bulbX,
        y: bulbY,
        r: 22,
        fill: brightness > 0.02 ? `rgba(254, 240, 138, ${0.35 + brightness * 0.65})` : ctx.surface,
        stroke: ctx.ink,
        strokeWidth: 2,
        shadow: true,
      }),
      // Filament
      path({
        points: [
          { x: bulbX - 8, y: bulbY + 12 },
          { x: bulbX - 4, y: bulbY - 6 },
          { x: bulbX, y: bulbY - 10 },
          { x: bulbX + 4, y: bulbY - 6 },
          { x: bulbX + 8, y: bulbY + 12 },
        ],
        stroke: brightness > 0.05 ? '#ffffff' : '#f59e0b',
        strokeWidth: 2,
        glow: brightness > 0.1 ? { color: '#ffffff', blur: 8 } : undefined,
      }),
      text({ x: bulbX, y: bulbY + 48, text: `Load: ${s.power.toFixed(2)} W`, size: 12, weight: 750, fill: ctx.ink, align: 'center', font: 'mono' }),
    )

    // 6. Precision Digital Ammeter on the Right
    const ammeterX = x + w
    const ammeterY = y + h / 2
    nodes.push(
      rect({ x: ammeterX - 32, y: ammeterY - 38, w: 64, h: 76, r: 8, fill: ctx.surface, stroke: ctx.ink, strokeWidth: 2, shadow: true }),
      rect({ x: ammeterX - 26, y: ammeterY - 30, w: 52, h: 26, r: 4, fill: '#0f172a' }),
      text({
        x: ammeterX,
        y: ammeterY - 12,
        text: s.burnt ? '0.000' : s.current.toFixed(3),
        size: 13,
        weight: 800,
        fill: '#4ade80',
        align: 'center',
        font: 'mono',
      }),
      text({ x: ammeterX, y: ammeterY + 14, text: 'AMMETER', size: 8, weight: 800, fill: ctx.inkSoft, align: 'center' }),
      text({ x: ammeterX, y: ammeterY + 28, text: '(in Series)', size: 9, fill: ctx.accent, align: 'center' }),
    )

    // 7. Drifting Electrons with minus signs (−)
    const electrons = 26
    for (let i = 0; i < electrons; i++) {
      const p = pointOnLoop(i / electrons + s.phase)
      nodes.push(
        circle({
          x: p.x,
          y: p.y,
          r: 5,
          fill: '#0284c7',
          stroke: '#38bdf8',
          strokeWidth: 1.5,
          opacity: isLit ? 0.95 : 0.25,
          glow: isLit ? { color: '#38bdf8', blur: 6 } : undefined,
        }),
        text({
          x: p.x,
          y: p.y + 3,
          text: '−',
          size: 9,
          weight: 800,
          fill: '#ffffff',
          align: 'center',
          opacity: isLit ? 1 : 0.3,
        }),
      )
    }

    // 8. Dynamic Pedagogical Formula HUD Card
    nodes.push(
      rect({
        x: 32,
        y: 20,
        w: 380,
        h: 56,
        r: 8,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: 44,
        y: 36,
        text: "OHM'S LAW:  I = V ÷ R_total",
        size: 11,
        weight: 800,
        fill: ctx.accent,
        align: 'left',
      }),
      text({
        x: 44,
        y: 58,
        text: `I = ${s.voltage.toFixed(1)} V ÷ ${s.totalR.toFixed(1)} Ω = ${s.current.toFixed(3)} A`,
        size: 14,
        weight: 800,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: 395,
        y: 58,
        text: `P = ${s.power.toFixed(2)} W`,
        size: 12,
        weight: 700,
        fill: ctx.inkSoft,
        align: 'right',
        font: 'mono',
      }),
    )

    if (s.burnt) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 110,
          label: 'Resistor burnt out (open circuit). Use "Replace resistor" below',
          color: '#ef4444',
          plate: 'rgba(239, 68, 68, 0.2)',
          size: 13,
        }),
      )
    } else if (heat > 0.5) {
      nodes.push(
        badge({
          x: SCENE.width / 2,
          y: 110,
          label: `⚡ JOULE HEATING: H = I²Rt → Temp = ${s.temperature.toFixed(0)} °C`,
          color: '#f97316',
          plate: 'rgba(249, 115, 22, 0.18)',
          size: 12,
        }),
      )
    }

    if (s.useSecond) {
      nodes.push(
        badge({
          x: SCENE.width - 24,
          y: 28,
          label:
            s.wiring === 'series'
              ? `Series Combination: R_eq = R₁ + R₂ = ${s.r1} + ${s.r2} = ${s.totalR.toFixed(1)} Ω`
              : `Parallel Combination: 1/R_eq = 1/R₁ + 1/R₂ ⟹ R_eq = ${s.totalR.toFixed(1)} Ω`,
          color: s.wiring === 'series' ? '#f59e0b' : '#16a34a',
          plate: ctx.dark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.9)',
          size: 11,
          align: 'right',
        }),
      )
    }

    return nodes
  },
}

