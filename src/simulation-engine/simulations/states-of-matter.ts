import { circle, line, polygon, rect, text } from '../objects/primitives'
import { clamp, createRandom, mapRange } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Matter in Our Surroundings (Class 9).
 * A heater pumps energy into a substance. Temperature climbs, then pauses flat
 * while latent heat breaks the bonds — the plateau on the graph is the point.
 */

type Particle = { x: number; y: number; vx: number; vy: number }

type State = {
  power: number
  substance: 'water' | 'ethanol' | 'lead'
  temperature: number
  meltProgress: number
  boilProgress: number
  phase: 'solid' | 'melting' | 'liquid' | 'boiling' | 'gas'
  particles: Particle[]
  energy: number
}

const SCENE = { width: 700, height: 360 }
const BOX = { x: 40, y: 60, w: 380, h: 250 }
const COUNT = 54

const SUBSTANCES = {
  water: { label: 'Water', melt: 0, boil: 100, latentMelt: 40, latentBoil: 120, start: -20, color: '#38bdf8' },
  ethanol: { label: 'Ethanol', melt: -114, boil: 78, latentMelt: 22, latentBoil: 90, start: -140, color: '#a78bfa' },
  lead: { label: 'Lead', melt: 327, boil: 1749, latentMelt: 55, latentBoil: 200, start: 25, color: '#94a3b8' },
} as const

const random = createRandom(7)

function makeParticles(): Particle[] {
  const particles: Particle[] = []
  const cols = 9
  for (let i = 0; i < COUNT; i++) {
    const col = i % cols
    const row = Math.floor(i / cols)
    particles.push({
      x: BOX.x + 60 + col * 28,
      y: BOX.y + BOX.h - 40 - row * 26,
      vx: (random() - 0.5) * 20,
      vy: (random() - 0.5) * 20,
    })
  }
  return particles
}

const createState = (): State => ({
  power: 50,
  substance: 'water',
  temperature: SUBSTANCES.water.start,
  meltProgress: 0,
  boilProgress: 0,
  phase: 'solid',
  particles: makeParticles(),
  energy: 0,
})

export const statesOfMatter: SimulationDefinition<State> = {
  id: 'states-of-matter',
  title: 'States of Matter',
  summary: 'Heat a substance and watch its particles, and its temperature graph, change state.',
  subjectId: 'chemistry',
  tags: ['matter', 'states', 'solid', 'liquid', 'gas', 'melting', 'boiling', 'latent heat', 'particles'],

  scene: SCENE,
  hasClock: true,
  hint: 'Press Start and watch the temperature pause while the substance changes state.',

  variables: [
    { key: 'power', label: 'Heater power', unit: '%', role: 'input' },
    { key: 'temperature', label: 'Temperature', unit: '°C', role: 'state' },
    { key: 'phase', label: 'State', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'power',
      label: 'Heater power',
      min: -100,
      max: 100,
      step: 10,
      unit: '%',
      tooltip: 'Negative power cools the substance down again.',
      hint: 'negative = cooling',
    },
    {
      kind: 'select',
      key: 'substance',
      label: 'Substance',
      variant: 'chips',
      options: [
        { value: 'water', label: 'Water', swatch: '#38bdf8' },
        { value: 'ethanol', label: 'Ethanol', swatch: '#a78bfa' },
        { value: 'lead', label: 'Lead', swatch: '#94a3b8' },
      ],
    },
  ],

  readouts: [
    { key: 'temperature', label: 'Temperature', unit: '°C', digits: 1, primary: true, note: (s) => `${(s.temperature + 273).toFixed(0)} K` },
    { key: 'phase', label: 'State', value: (s) => s.phase.toUpperCase() },
    {
      key: 'melting',
      label: 'Melting point',
      unit: '°C',
      value: (s) => SUBSTANCES[s.substance].melt,
      digits: 0,
    },
    {
      key: 'boiling',
      label: 'Boiling point',
      unit: '°C',
      value: (s) => SUBSTANCES[s.substance].boil,
      digits: 0,
    },
    {
      key: 'change',
      label: 'Change of state',
      value: (s) =>
        s.phase === 'melting'
          ? `${Math.round(s.meltProgress * 100)}% melted`
          : s.phase === 'boiling'
            ? `${Math.round(s.boilProgress * 100)}% boiled`
            : '—',
      note: (s) => (s.phase === 'melting' || s.phase === 'boiling' ? 'temperature is not rising' : 'energy raises temperature'),
    },
  ],

  graphs: [
    {
      id: 'heating-curve',
      title: 'Heating curve: the flat parts are changes of state',
      xLabel: 'time (s)',
      yLabel: '°C',
      mode: 'history',
      series: [{ key: 'temp', label: 'Temperature', color: '#ef4444' }],
      height: 180,
    },
  ],

  createState,

  derive: (s) => {
    const sub = SUBSTANCES[s.substance]
    let phase: State['phase'] = 'solid'
    if (s.temperature >= sub.boil) phase = s.boilProgress >= 1 ? 'gas' : 'boiling'
    else if (s.temperature >= sub.melt) phase = s.meltProgress >= 1 ? 'liquid' : 'melting'
    return { phase }
  },

  onControlChange: (s, key) => {
    if (key === 'substance') {
      const next = SUBSTANCES[s.substance]
      return { temperature: next.start, meltProgress: 0, boilProgress: 0, particles: makeParticles() }
    }
  },

  step: (s, dt) => {
    const sub = SUBSTANCES[s.substance]
    const heat = (s.power / 100) * 26 * dt

    let { temperature, meltProgress, boilProgress } = s

    if (heat >= 0) {
      if (temperature < sub.melt) {
        temperature = Math.min(sub.melt, temperature + heat * 3)
      } else if (meltProgress < 1) {
        meltProgress = clamp(meltProgress + heat / sub.latentMelt, 0, 1)
      } else if (temperature < sub.boil) {
        temperature = Math.min(sub.boil, temperature + heat * 3)
      } else if (boilProgress < 1) {
        boilProgress = clamp(boilProgress + heat / sub.latentBoil, 0, 1)
      }
    } else {
      // Cooling runs the same ladder in reverse.
      if (boilProgress > 0) boilProgress = clamp(boilProgress + heat / sub.latentBoil, 0, 1)
      else if (temperature > sub.melt) temperature = Math.max(sub.melt, temperature + heat * 3)
      else if (meltProgress > 0) meltProgress = clamp(meltProgress + heat / sub.latentMelt, 0, 1)
      else temperature = Math.max(sub.start - 40, temperature + heat * 3)
    }

    // Particle motion: speed and freedom both grow with the state.
    const solidFraction = meltProgress
    const gasFraction = boilProgress
    const speed = mapRange(clamp((temperature - sub.start) / Math.max(1, sub.boil - sub.start), 0, 1), 0, 1, 8, 90)
    for (let i = 0; i < s.particles.length; i++) {
      const p = s.particles[i]
      const free = Math.max(solidFraction, gasFraction)
      const wobble = speed * (0.25 + free * 1.2)
      if (gasFraction > 0.05) {
        p.x += (p.vx * wobble * dt) / 12
        p.y += (p.vy * wobble * dt) / 12
      } else if (solidFraction > 0.05) {
        p.x += (p.vx * wobble * dt) / 26
        p.y += (p.vy * wobble * dt) / 26
        // Liquids settle: gentle pull towards the bottom of the container.
        p.y += 12 * dt
      }
      // Bounce off the walls
      if (p.x < BOX.x + 12) {
        p.x = BOX.x + 12
        p.vx = Math.abs(p.vx)
      }
      if (p.x > BOX.x + BOX.w - 12) {
        p.x = BOX.x + BOX.w - 12
        p.vx = -Math.abs(p.vx)
      }
      if (p.y < BOX.y + 12) {
        p.y = BOX.y + 12
        p.vy = Math.abs(p.vy)
      }
      if (p.y > BOX.y + BOX.h - 12) {
        p.y = BOX.y + BOX.h - 12
        p.vy = -Math.abs(p.vy)
      }
    }

    return { temperature, meltProgress, boilProgress, energy: s.energy + Math.abs(heat) }
  },

  sample: (s, t) => ({ t: Number(t.toFixed(2)), temp: s.temperature }),

  build: (s, ctx): SceneNode[] => {
    const sub = SUBSTANCES[s.substance]
    const nodes: SceneNode[] = []

    // 1. Heavy Borosilicate Glass Thermal Chamber
    nodes.push(
      rect({ x: BOX.x, y: BOX.y, w: BOX.w, h: BOX.h, r: 10, fill: ctx.dark ? 'rgba(15,23,42,0.6)' : 'rgba(241,245,249,0.5)', stroke: '#94a3b8', strokeWidth: 3, shadow: true }),
      // Graduated volume marks on the beaker wall
      line({ x1: BOX.x + 8, y1: BOX.y + 50, x2: BOX.x + 24, y2: BOX.y + 50, stroke: '#64748b', strokeWidth: 1.5 }),
      text({ x: BOX.x + 30, y: BOX.y + 54, text: '400 mL', size: 9, fill: '#64748b', font: 'mono' }),
      line({ x1: BOX.x + 8, y1: BOX.y + 110, x2: BOX.x + 24, y2: BOX.y + 110, stroke: '#64748b', strokeWidth: 1.5 }),
      text({ x: BOX.x + 30, y: BOX.y + 114, text: '300 mL', size: 9, fill: '#64748b', font: 'mono' }),
      line({ x1: BOX.x + 8, y1: BOX.y + 170, x2: BOX.x + 24, y2: BOX.y + 170, stroke: '#64748b', strokeWidth: 1.5 }),
      text({ x: BOX.x + 30, y: BOX.y + 174, text: '200 mL', size: 9, fill: '#64748b', font: 'mono' }),
    )

    // 2. Bunsen Burner & Animated Flame underneath / Ice Jacket
    const burnerX = BOX.x + BOX.w / 2
    const burnerY = BOX.y + BOX.h + 24

    if (s.power > 0) {
      const flameHeight = 16 + (s.power / 100) * 26
      // Outer Orange Heat Glow
      nodes.push(
        circle({ x: burnerX, y: burnerY - 14, r: 24 + flameHeight * 0.8, fill: '#f97316', opacity: 0.35, glow: { color: '#ea580c', blur: 20 } }),
        // Inner Blue Cone (high temperature combustion)
        polygon({
          points: [
            { x: burnerX - 14, y: burnerY },
            { x: burnerX, y: burnerY - flameHeight },
            { x: burnerX + 14, y: burnerY },
          ],
          fill: '#38bdf8',
          glow: { color: '#0284c7', blur: 10 },
        }),
      )
    } else if (s.power < 0) {
      // Ice / Cryogenic Cooling Frost
      nodes.push(
        rect({ x: BOX.x + 20, y: BOX.y + BOX.h, w: BOX.w - 40, h: 14, r: 4, fill: '#bae6fd', opacity: 0.75, glow: { color: '#38bdf8', blur: 12 } }),
        text({ x: burnerX, y: burnerY + 6, text: `❄️ COOLING ACTIVE (${Math.abs(s.power)}%)`, size: 11, weight: 700, fill: '#0284c7', align: 'center' }),
      )
    }

    // Bunsen Burner Stand
    nodes.push(
      rect({ x: burnerX - 18, y: burnerY, w: 36, h: 12, r: 2, fill: '#475569', stroke: '#334155', strokeWidth: 1.5 }),
      rect({ x: burnerX - 6, y: burnerY + 12, w: 12, h: 16, fill: '#334155' }),
      rect({ x: burnerX - 28, y: burnerY + 28, w: 56, h: 6, r: 2, fill: '#1e293b' }),
      text({ x: burnerX, y: burnerY + 44, text: s.power > 0 ? `HEATER: +${s.power}%` : s.power === 0 ? 'HEATER OFF' : '', size: 10, weight: 700, fill: '#ea580c', align: 'center', font: 'mono' }),
    )

    // 3. Molecular Particles & Interatomic Lattice Bonds
    const lattice = 1 - Math.max(s.meltProgress, s.boilProgress)
    const isSolid = s.phase === 'solid'
    const isGas = s.phase === 'gas' || s.phase === 'boiling'

    // If Solid: draw spring bonds between adjacent lattice atoms
    if (isSolid && lattice > 0.4) {
      const cols = 9
      for (let i = 0; i < COUNT; i++) {
        const col = i % cols
        const row = Math.floor(i / cols)
        const latticeX = BOX.x + 60 + col * 28
        const latticeY = BOX.y + BOX.h - 40 - row * 26
        if (col < cols - 1) {
          nodes.push(line({ x1: latticeX, y1: latticeY, x2: latticeX + 28, y2: latticeY, stroke: sub.color, strokeWidth: 1.2, opacity: 0.45 }))
        }
        if (row < 5) {
          nodes.push(line({ x1: latticeX, y1: latticeY, x2: latticeX, y2: latticeY - 26, stroke: sub.color, strokeWidth: 1.2, opacity: 0.45 }))
        }
      }
    }

    s.particles.forEach((p, i) => {
      const cols = 9
      const col = i % cols
      const row = Math.floor(i / cols)
      const latticeX = BOX.x + 60 + col * 28
      const latticeY = BOX.y + BOX.h - 40 - row * 26
      const jitter = mapRange(clamp((s.temperature - sub.start) / Math.max(1, sub.boil - sub.start), 0, 1), 0, 1, 0.6, 5)

      const px = latticeX * lattice + p.x * (1 - lattice) + Math.sin(i + s.temperature * 0.4) * jitter
      const py = latticeY * lattice + p.y * (1 - lattice) + Math.cos(i * 1.3 + s.temperature * 0.4) * jitter

      nodes.push(
        circle({
          x: px,
          y: py,
          r: 7.5,
          fill: sub.color,
          stroke: '#ffffff',
          strokeWidth: 1,
          opacity: 0.95,
          glow: isGas ? { color: sub.color, blur: 6 } : undefined,
        }),
      )

      // Gas phase velocity vectors
      if (isGas && (i % 3 === 0)) {
        nodes.push(
          line({
            x1: px,
            y1: py,
            x2: px + p.vx * 0.4,
            y2: py + p.vy * 0.4,
            stroke: '#ffffff',
            strokeWidth: 1.5,
            opacity: 0.6,
          }),
        )
      }
    })

    // 4. Precision Glass Thermometer on the Right
    const tx = BOX.x + BOX.w + 64
    const scaleMin = sub.start - 40
    const scaleMax = sub.boil + 60
    const level = clamp(mapRange(s.temperature, scaleMin, scaleMax, 0, 1), 0, 1)

    nodes.push(
      rect({ x: tx - 4, y: 56, w: 34, h: 240, r: 17, fill: ctx.dark ? '#0f172a' : '#f8fafc', stroke: '#64748b', strokeWidth: 2, shadow: true }),
      // Liquid column inside
      rect({ x: tx + 4, y: 70, w: 18, h: 200, r: 9, fill: ctx.dark ? '#1e293b' : '#e2e8f0' }),
      rect({ x: tx + 4, y: 70 + 200 * (1 - level), w: 18, h: 200 * level, r: 9, fill: '#ef4444', glow: { color: '#dc2626', blur: 6 } }),
      circle({ x: tx + 13, y: 284, r: 18, fill: '#ef4444', stroke: '#b91c1c', strokeWidth: 2 }),
      text({
        x: tx + 13,
        y: 42,
        text: `${s.temperature.toFixed(0)} °C`,
        size: 16,
        weight: 800,
        fill: '#ef4444',
        align: 'center',
        font: 'mono',
      }),
    )

    // Melting / boiling transition indicator tags
    const marker = (value: number, label: string, colour: string) => {
      const y = 70 + 200 * (1 - clamp(mapRange(value, scaleMin, scaleMax, 0, 1), 0, 1))
      nodes.push(
        line({ x1: tx - 12, y1: y, x2: tx + 38, y2: y, stroke: colour, strokeWidth: 2, dash: [4, 3] }),
        text({ x: tx + 46, y: y + 4, text: label, size: 10, weight: 700, fill: colour, align: 'left' }),
      )
    }
    marker(sub.melt, `Melting Point (${sub.melt}°C)`, '#0ea5e9')
    marker(sub.boil, `Boiling Point (${sub.boil}°C)`, '#f97316')

    // 5. Pedagogical State & Kinetic Theory Formula HUD
    nodes.push(
      rect({
        x: BOX.x,
        y: 12,
        w: BOX.w,
        h: 42,
        r: 8,
        fill: ctx.surface,
        stroke: s.phase === 'melting' || s.phase === 'boiling' ? '#f97316' : ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: BOX.x + 16,
        y: 28,
        text: s.phase === 'melting'
          ? `⚡ LATENT HEAT OF FUSION: Melting (${Math.round(s.meltProgress * 100)}%). Temp constant at ${sub.melt}°C`
          : s.phase === 'boiling'
            ? `⚡ LATENT HEAT OF VAPORIZATION: Boiling (${Math.round(s.boilProgress * 100)}%). Temp constant at ${sub.boil}°C`
            : `STATE: ${s.phase.toUpperCase()} · ${sub.label} · Avg Kinetic Energy E_k ∝ T`,
        size: 11,
        weight: 800,
        fill: s.phase === 'melting' || s.phase === 'boiling' ? '#f97316' : ctx.accent,
        align: 'left',
      }),
      text({
        x: BOX.x + 16,
        y: 44,
        text: isSolid
          ? 'Fixed volume & shape · Strong intermolecular forces · Particles vibrate in place'
          : s.phase === 'liquid'
            ? 'Fixed volume, adapts to shape · Moderate forces · Particles slide freely'
            : isGas
              ? 'No fixed volume or shape · Negligible forces · Fast chaotic collisions'
              : 'Phase transition in progress · Overcoming intermolecular attraction',
        size: 10,
        fill: ctx.inkSoft,
        align: 'left',
      }),
    )

    return nodes
  },
}

