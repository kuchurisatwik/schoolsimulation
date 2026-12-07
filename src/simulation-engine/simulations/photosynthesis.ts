import { arrow, circle, group, path, polygon, rect, text } from '../objects/primitives'
import { clamp, lerp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Photosynthesis (Class 7 · Life Processes in Plants, Class 11 · Photosynthesis
 * in Higher Plants).
 *
 * The plant is alive rather than a diagram. Starve it of water and it wilts,
 * yellows, browns and finally rots; leave it in the dark and it slowly uses up
 * its reserves and starves. Restore good conditions in time and it recovers —
 * past the point of death it does not.
 */

type State = {
  light: number
  co2: number
  water: number
  temperature: number
  rate: number
  limiting: string
  glucose: number
  bubblePhase: number
  /** 100 = thriving, 0 = dead. */
  health: number
  /** 0 = upright, 1 = fully drooped. */
  wilt: number
  /** Advances only after death. */
  rot: number
  dead: boolean
  condition: string
  stress: string
  age: number
}

const SCENE = { width: 700, height: 400 }

const createState = (): State => ({
  light: 60,
  co2: 60,
  water: 80,
  temperature: 25,
  rate: 0,
  limiting: 'light',
  glucose: 0,
  bubblePhase: 0,
  health: 100,
  wilt: 0,
  rot: 0,
  dead: false,
  condition: 'Thriving',
  stress: '',
  age: 0,
})

/** Temperature response: rises to an optimum near 30 °C, then enzymes fail. */
function temperatureFactor(t: number): number {
  if (t <= 30) return clamp(t / 30, 0, 1)
  return clamp(1 - (t - 30) / 20, 0, 1)
}

/** How fast the plant is being damaged, and by what. Positive = healing. */
function healthChange(s: State): { rate: number; cause: string } {
  // Drought is the fastest killer, then heat, then darkness.
  if (s.water < 15) return { rate: -7.5, cause: 'drying out: no water reaching the leaves' }
  if (s.temperature > 45) return { rate: -6, cause: 'heat damage: the enzymes are breaking down' }
  if (s.water < 35) return { rate: -3, cause: 'thirsty: the soil is too dry' }
  if (s.temperature < 5) return { rate: -2.5, cause: 'cold damage' }
  if (s.light < 8) return { rate: -1.6, cause: 'starving: no light, so no food is being made' }
  if (s.co2 < 8) return { rate: -1.2, cause: 'no carbon dioxide to build glucose from' }
  if (s.water > 55 && s.light > 25 && s.temperature >= 12 && s.temperature <= 38) {
    return { rate: 2.2, cause: 'good conditions: recovering' }
  }
  return { rate: 0.4, cause: 'getting by' }
}

function conditionLabel(s: State): string {
  if (s.dead) return s.rot > 0.6 ? 'Dead: rotting' : 'Dead'
  if (s.health > 85) return 'Thriving'
  if (s.health > 65) return 'Healthy'
  if (s.health > 45) return 'Wilting'
  if (s.health > 25) return 'Yellowing'
  return 'Dying'
}

/** Leaf colour from health: green → yellow → brown → rotted black. */
function leafColour(health: number, rot: number): string {
  if (rot > 0) {
    const t = clamp(rot, 0, 1)
    return `rgb(${Math.round(lerp(92, 38, t))}, ${Math.round(lerp(64, 30, t))}, ${Math.round(lerp(30, 24, t))})`
  }
  if (health > 60) {
    const t = clamp((100 - health) / 40, 0, 1)
    return `rgb(${Math.round(lerp(22, 132, t))}, ${Math.round(lerp(163, 180, t))}, ${Math.round(lerp(74, 48, t))})`
  }
  const t = clamp((60 - health) / 60, 0, 1)
  return `rgb(${Math.round(lerp(132, 120, t))}, ${Math.round(lerp(180, 72, t))}, ${Math.round(lerp(48, 30, t))})`
}

export const photosynthesis: SimulationDefinition<State> = {
  id: 'photosynthesis',
  title: 'The Living Leaf',
  summary: 'Give the plant light, air, water and warmth: or take them away and watch what happens over time.',
  subjectId: 'biology',
  tags: [
    'photosynthesis',
    'leaf',
    'chlorophyll',
    'oxygen',
    'carbon dioxide',
    'limiting factor',
    'plants',
    'wilting',
    'water',
  ],

  scene: SCENE,
  hasClock: true,
  hint: 'Press Start, then drag Water down to 0: the plant wilts, yellows and eventually rots.',

  variables: [
    { key: 'light', label: 'Light intensity', unit: '%', role: 'input' },
    { key: 'water', label: 'Water supply', unit: '%', role: 'input' },
    { key: 'rate', label: 'Rate', unit: 'bubbles/min', role: 'derived' },
    { key: 'health', label: 'Plant health', unit: '%', role: 'state' },
  ],

  controls: [
    { kind: 'slider', key: 'light', label: 'Light intensity', min: 0, max: 100, step: 5, unit: '%' },
    { kind: 'slider', key: 'co2', label: 'Carbon dioxide', min: 0, max: 100, step: 5, unit: '%' },
    {
      kind: 'slider',
      key: 'water',
      label: 'Water supply',
      min: 0,
      max: 100,
      step: 5,
      unit: '%',
      tooltip: 'Water is the fastest thing to kill a plant. Below about 15% it starts drying out.',
      hint: 'the plant needs this to survive, not just to grow',
    },
    {
      kind: 'slider',
      key: 'temperature',
      label: 'Temperature',
      min: 0,
      max: 50,
      step: 1,
      unit: '°C',
      tooltip: 'Enzymes work best near 30 °C and are damaged above about 45 °C.',
    },
    {
      kind: 'action',
      id: 'water-it',
      label: 'Water the plant',
      variant: 'primary',
      hint: 'refills the soil to 90%',
      disabled: (s) => s.dead,
    },
  ],

  readouts: [
    {
      key: 'rate',
      label: 'Rate',
      unit: 'bubbles/min',
      digits: 0,
      primary: true,
      note: (s) => (s.dead ? 'the plant has died' : `held back by ${s.limiting}`),
    },
    {
      key: 'health',
      label: 'Plant health',
      unit: '%',
      digits: 0,
      note: (s) => s.condition,
    },
    { key: 'limiting', label: 'Limiting factor', value: (s) => (s.dead ? '—' : s.limiting.toUpperCase()) },
    { key: 'glucose', label: 'Glucose made', unit: 'units', digits: 1 },
    {
      key: 'stress',
      label: "What's happening",
      value: (s) => (s.dead ? 'It cannot be revived: press Reset' : s.stress || 'steady'),
    },
  ],

  graphs: [
    {
      id: 'health-time',
      title: 'Health and rate over time',
      xLabel: 'time (s)',
      yLabel: '%',
      mode: 'history',
      yRange: [0, 105],
      series: [
        { key: 'health', label: 'Health', color: '#16a34a' },
        { key: 'rate', label: 'Rate', color: '#0891b2' },
      ],
      height: 165,
    },
  ],

  createState,

  derive: (s) => {
    const factors: Array<[string, number]> = [
      ['light', s.light / 100],
      ['carbon dioxide', s.co2 / 100],
      ['water', s.water / 100],
      ['temperature', temperatureFactor(s.temperature)],
    ]
    factors.sort((a, b) => a[1] - b[1])
    // A damaged plant cannot photosynthesise at full rate, however good the air is.
    const rate = s.dead ? 0 : factors[0][1] * 60 * (0.25 + 0.75 * (s.health / 100))
    return { rate, limiting: factors[0][0], condition: conditionLabel(s) }
  },

  onAction: (s, id) => {
    if (id === 'water-it' && !s.dead) return { water: 90 }
  },

  step: (s, dt) => {
    const patch: Partial<State> = {
      age: s.age + dt,
      bubblePhase: s.bubblePhase + dt * (0.2 + s.rate / 40),
      glucose: s.glucose + (s.rate / 60) * dt,
    }

    if (s.dead) {
      // After death the tissue collapses and rots — nothing brings it back.
      patch.rot = clamp(s.rot + dt * 0.09, 0, 1)
      patch.wilt = clamp(s.wilt + dt * 0.15, 0, 1)
      return patch
    }

    const { rate: change, cause } = healthChange(s)
    const health = clamp(s.health + change * dt, 0, 100)
    patch.health = health
    patch.stress = cause

    // Wilting tracks health, but a dry plant droops faster than it yellows.
    const droopTarget = clamp(1 - health / 100 + (s.water < 30 ? 0.25 : 0), 0, 1)
    patch.wilt = s.wilt + (droopTarget - s.wilt) * Math.min(1, dt * 0.8)

    if (health <= 0) {
      patch.dead = true
      patch.stress = 'the plant has died'
    }
    return patch
  },

  sample: (s, t) => ({ t: Number(t.toFixed(2)), health: s.health, rate: s.rate }),

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const potX = 340
    const soilY = SCENE.height - 65
    const colour = leafColour(s.health, s.rot)
    const droop = s.wilt

    // 1. Radiant Sun & Photon Wave Pulses
    const sunLit = s.light / 100
    nodes.push(
      circle({ x: 80, y: 70, r: 38, fill: '#fbbf24', opacity: 0.25 + sunLit * 0.75, glow: { color: '#f59e0b', blur: 24 } }),
      circle({ x: 80, y: 70, r: 24, fill: '#f59e0b', opacity: 0.45 + sunLit * 0.55 }),
      text({ x: 80, y: 114, text: `Sunlight: ${s.light}%`, size: 10, weight: 700, fill: '#d97706', align: 'center', font: 'mono' }),
    )
    for (let i = 0; i < 5; i++) {
      const y = 58 + i * 18
      nodes.push(
        arrow({
          x1: 112,
          y1: y,
          x2: 112 + sunLit * 90,
          y2: y + 14,
          stroke: '#f59e0b',
          strokeWidth: 2.5,
          head: 7,
          opacity: 0.2 + sunLit * 0.8,
        }),
      )
    }

    // 2. Ceramic Plant Pot & Soil with Moisture Indicator
    const soilWet = clamp(s.water / 100, 0, 1)
    const soilColour = `rgb(${Math.round(lerp(166, 76, soilWet))}, ${Math.round(lerp(138, 52, soilWet))}, ${Math.round(
      lerp(110, 32, soilWet),
    )})`
    nodes.push(
      polygon({
        points: [
          { x: potX - 84, y: soilY },
          { x: potX + 84, y: soilY },
          { x: potX + 66, y: soilY + 70 },
          { x: potX - 66, y: soilY + 70 },
        ],
        fill: '#b45309',
        shadow: true,
      }),
      rect({ x: potX - 90, y: soilY - 14, w: 180, h: 20, r: 4, fill: '#92400e' }),
      rect({ x: potX - 82, y: soilY - 9, w: 164, h: 12, r: 3, fill: soilColour }),
      text({
        x: potX,
        y: soilY + 86,
        text: `Soil Moisture: ${s.water}%`,
        size: 11,
        weight: 700,
        fill: s.water < 25 ? '#ef4444' : '#0284c7',
        align: 'center',
        font: 'mono',
      }),
    )

    // 3. Dynamic Stem (Wilting bend)
    const stemTop = soilY - 130 + droop * 26
    const bend = droop * 34
    nodes.push(
      path({
        points: [
          { x: potX, y: soilY - 6 },
          { x: potX + bend * 0.35, y: soilY - 70 },
          { x: potX + bend, y: stemTop },
        ],
        smooth: true,
        stroke: s.dead ? '#4b3a2a' : `rgb(${Math.round(lerp(21, 96, droop))}, ${Math.round(lerp(128, 88, droop))}, 61)`,
        strokeWidth: 8 - droop * 2,
      }),
    )

    // 4. Botanical Leaves with Veins and Chloroplast Activity
    const drawLeaf = (side: 1 | -1, size: number, dropExtra: number) => {
      const pivotX = potX + bend
      const pivotY = stemTop + dropExtra
      const angle = side * (droop * 62 + (s.dead ? 20 : 0))
      const leaf = polygon({
        points: [
          { x: 0, y: 0 },
          { x: side * size * 0.45, y: -size * 0.42 },
          { x: side * size, y: -size * 0.1 },
          { x: side * size * 0.5, y: size * 0.34 },
        ],
        fill: colour,
        stroke: s.dead ? '#3f2d20' : '#065f46',
        strokeWidth: 2,
        shadow: true,
      })
      const vein = path({
        points: [
          { x: 0, y: 0 },
          { x: side * size * 0.55, y: -size * 0.08 },
          { x: side * size * 0.95, y: -size * 0.09 },
        ],
        stroke: s.dead ? '#2f2118' : '#065f46',
        strokeWidth: 2,
        opacity: 0.7,
      })

      const children: SceneNode[] = [leaf, vein]

      if (s.rot > 0.05) {
        for (let i = 0; i < 7; i++) {
          if (i / 7 > s.rot) break
          children.push(
            circle({
              x: side * size * (0.2 + (i % 4) * 0.2),
              y: -size * 0.2 + (i % 3) * size * 0.16,
              r: 3 + (i % 3) * 2.2,
              fill: '#241a12',
              opacity: 0.6,
            }),
          )
        }
      } else if (s.health < 55) {
        const spots = Math.round((55 - s.health) / 12)
        for (let i = 0; i < spots; i++) {
          children.push(
            circle({
              x: side * size * (0.3 + i * 0.18),
              y: -size * 0.12 + (i % 2) * size * 0.18,
              r: 2.5 + (i % 2) * 1.5,
              fill: '#78350f',
              opacity: 0.55,
            }),
          )
        }
      }

      nodes.push(group(children, { dx: pivotX, dy: pivotY, rotate: angle }))
    }

    drawLeaf(1, 96 - droop * 10, 4)
    drawLeaf(-1, 82 - droop * 8, 26)
    if (!s.dead || s.rot < 0.5) drawLeaf(1, 62 - droop * 6, 48)

    // 5. Gas Influx (CO2) and Oxygen Release (O2 Bubbles)
    if (!s.dead) {
      // Carbon Dioxide entering stomata
      for (let i = 0; i < 3; i++) {
        const t = (s.bubblePhase * 0.5 + i * 0.33) % 1
        nodes.push(
          text({
            x: SCENE.width - 60 - t * 110,
            y: 130 + i * 30,
            text: 'CO₂ ➔',
            size: 11,
            weight: 700,
            fill: '#64748b',
            align: 'center',
            opacity: (s.co2 / 100) * 0.95,
            font: 'mono',
          }),
        )
      }

      // Oxygen Gas Released
      const bubbles = Math.round((s.rate / 60) * 10)
      for (let i = 0; i < bubbles; i++) {
        const t = (s.bubblePhase + i * 0.15) % 1
        nodes.push(
          circle({
            x: potX + 40 + ((i * 37) % 80),
            y: stemTop - 20 - t * 110,
            r: 5.5,
            fill: '#22d3ee',
            stroke: '#0891b2',
            strokeWidth: 1.5,
            opacity: 0.9 * (1 - t * 0.5),
            glow: { color: '#06b6d4', blur: 6 },
          }),
        )
      }
      if (bubbles > 0) {
        nodes.push(text({ x: potX + 96, y: stemTop - 136, text: 'O₂ Bubbles ⇡', size: 12, weight: 750, fill: '#0891b2', align: 'center' }))
      }
    }

    // 6. Biological Telemetry Card (Liebig's Law of Minimums)
    const barX = 24
    nodes.push(
      rect({
        x: barX,
        y: 175,
        w: 180,
        h: 185,
        r: 10,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({ x: barX + 12, y: 194, text: 'PLANT HEALTH & ENZYMES', size: 10, weight: 800, fill: ctx.accent, align: 'left' }),
      rect({ x: barX + 12, y: 204, w: 156, h: 12, r: 6, fill: ctx.gridColor }),
      rect({
        x: barX + 12,
        y: 204,
        w: 156 * (s.health / 100),
        h: 12,
        r: 6,
        fill: s.health > 60 ? '#16a34a' : s.health > 30 ? '#f59e0b' : '#ef4444',
      }),
      text({
        x: barX + 12,
        y: 232,
        text: `${Math.round(s.health)}% · ${s.condition}`,
        size: 11,
        weight: 750,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
    )

    const factors: Array<[string, number]> = [
      ['Light', s.light / 100],
      ['CO₂', s.co2 / 100],
      ['Water', s.water / 100],
      ['Temp', temperatureFactor(s.temperature)],
    ]
    nodes.push(text({ x: barX + 12, y: 254, text: 'SUPPLY OF CRITICAL FACTORS:', size: 9, weight: 700, fill: ctx.inkSoft, align: 'left' }))
    factors.forEach(([label, value], i) => {
      const y = 268 + i * 20
      const lowest = value === Math.min(...factors.map((f) => f[1]))
      nodes.push(
        text({ x: barX + 12, y: y + 8, text: label, size: 10, weight: 600, fill: ctx.inkSoft, align: 'left' }),
        rect({ x: barX + 56, y, w: 112, h: 9, r: 4, fill: ctx.gridColor }),
        rect({ x: barX + 56, y, w: 112 * value, h: 9, r: 4, fill: lowest ? '#ef4444' : '#16a34a' }),
      )
    })

    // 7. Photosynthesis Chemical Equation HUD Card
    nodes.push(
      rect({
        x: 24,
        y: 12,
        w: SCENE.width - 48,
        h: 38,
        r: 8,
        fill: ctx.surface,
        stroke: ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: 36,
        y: 28,
        text: '6CO₂ + 6H₂O  ──( Light / Chlorophyll )──➔  C₆H₁₂O₆ (Glucose) + 6O₂ ↑',
        size: 12,
        weight: 800,
        fill: '#16a34a',
        align: 'left',
        font: 'mono',
      }),
      text({
        x: SCENE.width - 36,
        y: 28,
        text: s.dead ? 'DEAD' : `Rate: ${s.rate.toFixed(0)} bubbles/min (Bottleneck: ${s.limiting.toUpperCase()})`,
        size: 11,
        weight: 750,
        fill: s.dead ? '#ef4444' : ctx.ink,
        align: 'right',
        font: 'mono',
      }),
    )

    return nodes
  },
}

