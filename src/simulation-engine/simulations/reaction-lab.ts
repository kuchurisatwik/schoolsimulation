import { badge, circle, formulaHUD, line, rect, text } from '../objects/primitives'
import { clamp, createRandom } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Chemical Reactions (Class 10 · Chemical Reactions and Equations, Class 12 · Chemical Kinetics).
 * 
 * Direct laboratory simulation of collision theory and reaction kinetics.
 * Reactant particles collide in a temperature-controlled Erlenmeyer flask.
 * Surface area, concentration, thermal agitation, and catalysts dictate the reaction rate.
 */

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  product: boolean
  spark: number
}

type Bubble = {
  x: number
  y: number
  r: number
  speed: number
  phase: number
}

type State = {
  concentration: number
  temperature: number
  catalyst: boolean
  surface: 'lump' | 'chips' | 'powder'
  progress: number
  rate: number
  particles: Particle[]
  bubbles: Bubble[]
  collisions: number
  effectiveCollisions: number
  sparkPhase: number
}

const SCENE = { width: 720, height: 380 }
const FLASK = { x: 30, y: 55, w: 370, h: 260 }
const SURFACE_FACTOR = { lump: 0.55, chips: 1, powder: 1.8 }

const random = createRandom(42)

function makeParticles(count: number): Particle[] {
  const particles: Particle[] = []
  for (let i = 0; i < count; i++) {
    particles.push({
      x: FLASK.x + 35 + random() * (FLASK.w - 70),
      y: FLASK.y + 60 + random() * (FLASK.h - 100),
      vx: (random() - 0.5) * 140,
      vy: (random() - 0.5) * 140,
      product: false,
      spark: 0,
    })
  }
  return particles
}

function makeBubbles(count: number): Bubble[] {
  const bubbles: Bubble[] = []
  for (let i = 0; i < count; i++) {
    bubbles.push({
      x: FLASK.x + 40 + random() * (FLASK.w - 80),
      y: FLASK.y + 70 + random() * (FLASK.h - 100),
      r: 2 + random() * 4,
      speed: 25 + random() * 45,
      phase: random() * Math.PI * 2,
    })
  }
  return bubbles
}

const createState = (): State => ({
  concentration: 1,
  temperature: 25,
  catalyst: false,
  surface: 'chips',
  progress: 0,
  rate: 0,
  particles: makeParticles(28),
  bubbles: makeBubbles(16),
  collisions: 0,
  effectiveCollisions: 0,
  sparkPhase: 0,
})

export const reactionLab: SimulationDefinition<State> = {
  id: 'reaction-lab',
  title: 'Reaction Kinetics & Collision Lab',
  summary: 'Explore collision theory, activation energy, and reaction rate factors in a live chemical flask.',
  subjectId: 'chemistry',
  tags: ['chemical reaction', 'rate', 'catalyst', 'concentration', 'temperature', 'collision theory', 'kinetics'],

  scene: SCENE,
  hasClock: true,
  hint: 'Tap the flask or adjust temperature & catalyst: watch collisions spark product formation!',

  variables: [
    { key: 'concentration', label: 'Concentration [A]', unit: 'mol/L', role: 'input' },
    { key: 'temperature', label: 'Temperature T', unit: '°C', role: 'input' },
    { key: 'rate', label: 'Reaction Rate', unit: '%/s', role: 'derived' },
    { key: 'progress', label: 'Product Formed', unit: '%', role: 'state' },
  ],

  controls: [
    { kind: 'slider', key: 'concentration', label: 'Concentration [A]', min: 0.2, max: 3, step: 0.2, unit: 'mol/L' },
    {
      kind: 'slider',
      key: 'temperature',
      label: 'Temperature T',
      min: 10,
      max: 95,
      step: 5,
      unit: '°C',
      tooltip: 'Higher temperature increases average kinetic energy and Maxwell-Boltzmann collision fraction.',
    },
    {
      kind: 'select',
      key: 'surface',
      label: 'Solid Reactant Surface',
      variant: 'chips',
      options: [
        { value: 'lump', label: 'Solid Lump' },
        { value: 'chips', label: 'Granular Chips' },
        { value: 'powder', label: 'Fine Powder' },
      ],
      tooltip: 'Fine powder exposes maximum surface area for collision contact.',
    },
    {
      kind: 'toggle',
      key: 'catalyst',
      label: 'Add Transition Metal Catalyst',
      tooltip: 'Lowers activation energy (Ea) without being consumed in the reaction.',
    },
    { kind: 'action', id: 'reset-rxn', label: 'Re-charge Reactants', variant: 'secondary' },
  ],

  readouts: [
    {
      key: 'rate',
      label: 'Reaction Rate (r)',
      unit: '%/s',
      digits: 1,
      primary: true,
      note: (s) => `${s.catalyst ? 'catalysed · ' : ''}${s.surface} reactant`,
    },
    { key: 'progress', label: 'Product Yield', unit: '%', value: (s) => s.progress * 100, digits: 0 },
    {
      key: 'temperature',
      label: 'Flask Temperature',
      unit: '°C',
      digits: 0,
      note: (s) => (s.progress > 0.02 && s.progress < 0.99 ? 'Exothermic self-heating' : 'Equilibrated'),
    },
    {
      key: 'left',
      label: 'Reactant Left [A]',
      unit: '%',
      value: (s) => (1 - s.progress) * 100,
      digits: 0,
    },
  ],

  graphs: [
    {
      id: 'progress',
      title: 'Product Yield over Time (% vs t)',
      xLabel: 'time (s)',
      yLabel: '% product',
      mode: 'history',
      yRange: [0, 100],
      series: [{ key: 'p', label: 'Product Yield (%)', color: '#10b981' }],
      height: 170,
    },
  ],

  createState,

  derive: (s) => {
    const thermal = Math.pow(2, (s.temperature - 25) / 20)
    const rate =
      6.5 * s.concentration * thermal * SURFACE_FACTOR[s.surface] * (s.catalyst ? 2.6 : 1) * (1 - s.progress)
    return { rate }
  },

  step: (s, dt) => {
    const speed = 0.7 + (s.temperature / 35)
    let newCollisions = s.collisions

    for (const p of s.particles) {
      p.x += p.vx * speed * dt
      p.y += p.vy * speed * dt

      if (p.spark > 0) p.spark = Math.max(0, p.spark - dt * 3)

      const minX = FLASK.x + 25
      const maxX = FLASK.x + FLASK.w - 25
      const minY = FLASK.y + 40
      const maxY = FLASK.y + FLASK.h - 35

      if (p.x < minX || p.x > maxX) {
        p.vx *= -1
        p.x = clamp(p.x, minX, maxX)
        newCollisions += 1
        p.spark = 0.8
      }
      if (p.y < minY || p.y > maxY) {
        p.vy *= -1
        p.y = clamp(p.y, minY, maxY)
        p.spark = 0.8
      }
    }

    // Effervescent bubbles animation
    if (s.progress > 0 && s.progress < 0.99) {
      for (const b of s.bubbles) {
        b.y -= b.speed * (0.8 + s.rate / 15) * dt
        b.x += Math.sin(b.phase + b.y * 0.05) * 0.8
        if (b.y < FLASK.y + 50) {
          b.y = FLASK.y + FLASK.h - 40 - random() * 20
          b.x = FLASK.x + 40 + random() * (FLASK.w - 80)
        }
      }
    }

    // Exothermic runaway self-heating
    const released = (s.rate / 100) * dt * 28
    const lost = (s.temperature - 20) * 0.12 * dt
    const temperature = clamp(s.temperature + released - lost, 5, 98)

    const progress = clamp(s.progress + (s.rate / 100) * dt, 0, 1)
    const shouldBeProduct = Math.round(progress * s.particles.length)
    let converted = s.particles.filter((p) => p.product).length
    for (const p of s.particles) {
      if (converted >= shouldBeProduct) break
      if (!p.product) {
        p.product = true
        p.spark = 1.0
        converted += 1
      }
    }

    return {
      progress,
      temperature,
      collisions: newCollisions,
      effectiveCollisions: converted,
      sparkPhase: s.sparkPhase + dt * 4,
    }
  },

  onAction: (_s, id) => {
    if (id === 'reset-rxn') {
      return {
        progress: 0,
        particles: makeParticles(28),
        collisions: 0,
        effectiveCollisions: 0,
      }
    }
  },

  onPointer: (s, pointer) => {
    if (pointer.phase === 'down') {
      // Stirring the flask
      for (const p of s.particles) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const dist = Math.hypot(dx, dy)
        if (dist < 80) {
          p.vx += (dx / (dist + 1)) * 90
          p.vy += (dy / (dist + 1)) * 90
          p.spark = 1
        }
      }
    }
  },

  onControlChange: (s, key) => {
    if (key === 'concentration') {
      return { particles: makeParticles(Math.round(12 + s.concentration * 18)), progress: 0 }
    }
  },

  isComplete: (s) => s.progress >= 0.999,

  sample: (s, t) => ({ t: Number(t.toFixed(2)), p: s.progress * 100 }),

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // 1. Erlenmeyer Lab Glass Flask Contour & Base
    const fx = FLASK.x
    const fy = FLASK.y
    const fw = FLASK.w
    const fh = FLASK.h

    // Glass backdrop with gradient fill
    nodes.push(
      rect({
        x: fx,
        y: fy,
        w: fw,
        h: fh,
        r: 16,
        fill: ctx.dark ? 'rgba(15, 23, 42, 0.65)' : 'rgba(241, 245, 249, 0.75)',
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.4)' : 'rgba(100, 116, 139, 0.5)',
        strokeWidth: 2.5,
      }),
    )

    // Liquid Fill with progressive color reaction change:
    // Reactant Blue (Copper II) -> Product Emerald (Zinc II / Ferrous)
    const liquidH = fh - 50
    const liquidColor = s.progress < 0.5
      ? `rgba(14, 165, 233, ${0.18 + s.progress * 0.15})`
      : `rgba(16, 185, 129, ${0.18 + s.progress * 0.22})`

    nodes.push(
      rect({
        x: fx + 6,
        y: fy + fh - liquidH - 6,
        w: fw - 12,
        h: liquidH,
        r: 12,
        fill: liquidColor,
      }),
      // Meniscus line
      line({
        x1: fx + 10,
        y1: fy + fh - liquidH - 4,
        x2: fx + fw - 10,
        y2: fy + fh - liquidH - 4,
        stroke: s.progress < 0.5 ? '#38bdf8' : '#34d399',
        strokeWidth: 2,
        dash: [6, 3],
      }),
      text({
        x: fx + fw - 16,
        y: fy + fh - liquidH - 8,
        text: 'Meniscus 250 mL',
        size: 9,
        fill: ctx.inkSoft,
        align: 'right',
      }),
    )

    // Flask graduation marks
    for (let i = 1; i <= 4; i++) {
      const gy = fy + fh - 30 - i * 40
      nodes.push(
        line({ x1: fx + 6, y1: gy, x2: fx + 24, y2: gy, stroke: ctx.inkSoft, strokeWidth: 1.5 }),
        text({ x: fx + 28, y: gy + 3, text: `${i * 50} mL`, size: 9, fill: ctx.inkSoft, font: 'mono' }),
      )
    }

    // Solid Reactant Bed Morphology at the bottom
    const bedY = fy + fh - 24
    if (s.surface === 'lump') {
      nodes.push(
        rect({
          x: fx + fw / 2 - 30,
          y: bedY - 18,
          w: 60,
          h: 22,
          r: 6,
          fill: '#94a3b8',
          stroke: '#cbd5e1',
          strokeWidth: 2,
        }),
        text({ x: fx + fw / 2, y: bedY - 22, text: 'Single Compact Lump (Low Contact Area)', size: 9, fill: ctx.inkSoft, align: 'center' }),
      )
    } else if (s.surface === 'chips') {
      for (let i = 0; i < 7; i++) {
        nodes.push(
          rect({
            x: fx + 50 + i * 42,
            y: bedY - 12 + (i % 2 === 0 ? 0 : -3),
            w: 22,
            h: 14,
            r: 3,
            fill: '#94a3b8',
            stroke: '#cbd5e1',
            strokeWidth: 1.5,
          }),
        )
      }
      nodes.push(text({ x: fx + fw / 2, y: bedY - 18, text: 'Granular Chips (Medium Surface)', size: 9, fill: ctx.inkSoft, align: 'center' }))
    } else {
      for (let i = 0; i < 18; i++) {
        nodes.push(
          circle({
            x: fx + 40 + i * 16 + (i % 3) * 2,
            y: bedY - 6 + (i % 2) * 4,
            r: 4,
            fill: '#cbd5e1',
            stroke: '#94a3b8',
            strokeWidth: 1,
          }),
        )
      }
      nodes.push(text({ x: fx + fw / 2, y: bedY - 16, text: 'Fine Reactant Powder (Maximum Active Sites)', size: 9, fill: '#10b981', align: 'center' }))
    }

    // Catalyst mesh grid bed
    if (s.catalyst) {
      nodes.push(
        rect({
          x: fx + 30,
          y: bedY - 32,
          w: fw - 60,
          h: 8,
          r: 4,
          fill: '#8b5cf6',
          opacity: 0.7,
          glow: { color: '#8b5cf6', blur: 8 },
        }),
        text({
          x: fx + fw / 2,
          y: bedY - 36,
          text: '⚡ Platinum-Nickel Catalyst Bed (Lowers Activation Energy Ea)',
          size: 10,
          weight: 700,
          fill: '#a78bfa',
          align: 'center',
        }),
      )
    }

    // Effervescence bubbles rising
    if (s.progress > 0 && s.progress < 0.99) {
      for (const b of s.bubbles) {
        nodes.push(
          circle({
            x: b.x,
            y: b.y,
            r: b.r,
            fill: 'rgba(255, 255, 255, 0.65)',
            stroke: 'rgba(56, 189, 248, 0.8)',
            strokeWidth: 1,
          }),
        )
      }
    }

    // Reactant & Product Particles
    for (const p of s.particles) {
      // Glow and collision sparks
      if (p.spark > 0) {
        nodes.push(
          circle({
            x: p.x,
            y: p.y,
            r: 12 * p.spark,
            fill: 'rgba(251, 191, 36, 0.4)',
            stroke: '#f59e0b',
            strokeWidth: 1.5,
          }),
        )
      }

      nodes.push(
        circle({
          x: p.x,
          y: p.y,
          r: p.product ? 8 : 6.5,
          fill: p.product ? '#10b981' : '#f97316',
          stroke: p.product ? '#059669' : '#ea580c',
          strokeWidth: 1.5,
          glow: p.product ? { color: '#10b981', blur: 6 } : { color: '#f97316', blur: 4 },
        }),
        text({
          x: p.x,
          y: p.y + 3,
          text: p.product ? 'P' : 'R',
          size: 8,
          weight: 800,
          fill: '#ffffff',
          align: 'center',
        }),
      )
    }

    // Top status badge
    nodes.push(
      badge({
        x: fx + fw / 2,
        y: 28,
        label:
          s.progress >= 0.999
            ? '✅ Equilibrium Reached: 100% Reactant Converted'
            : `⚡ Reaction Rate = ${s.rate.toFixed(1)} %/s · Effective Collisions: ${s.effectiveCollisions}`,
        color: s.progress >= 0.999 ? '#10b981' : ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 13,
      }),
    )

    // Live Collision Theory & Arrhenius Rate Law HUD Card
    const thermalMult = Math.pow(2, (s.temperature - 25) / 20)
    const rateHUD = formulaHUD({
      x: 430,
      y: 55,
      w: 265,
      title: 'Chemical Kinetics & Arrhenius Law',
      formula: 'Rate = k [A]^x · e^(-Ea / RT)',
      values: [
        { label: 'Concentration [A]', value: `${s.concentration.toFixed(1)} mol/L`, color: '#38bdf8' },
        { label: 'Thermal Factor (T)', value: `×${thermalMult.toFixed(2)} (${s.temperature}°C)`, color: '#f97316' },
        { label: 'Surface Factor', value: `×${SURFACE_FACTOR[s.surface]} (${s.surface})`, color: '#fbbf24' },
        { label: 'Catalyst Ea Boost', value: s.catalyst ? '×2.60 (Activated)' : '×1.00 (None)', color: '#a855f7' },
        { label: 'Current Rate (r)', value: `${s.rate.toFixed(1)} %/sec`, color: '#10b981' },
      ],
      ctx,
    })
    nodes.push(...rateHUD)

    // Progress bar card
    nodes.push(
      rect({
        x: 430,
        y: 265,
        w: 265,
        h: 80,
        r: 10,
        fill: ctx.dark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)',
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(203, 213, 225, 0.8)',
        strokeWidth: 1.5,
      }),
      text({ x: 445, y: 285, text: 'PRODUCT YIELD %', size: 10, weight: 700, fill: ctx.inkSoft }),
      rect({ x: 445, y: 295, w: 235, h: 14, r: 7, fill: ctx.gridColor }),
      rect({ x: 445, y: 295, w: 235 * s.progress, h: 14, r: 7, fill: '#10b981', glow: { color: '#10b981', blur: 6 } }),
      text({
        x: 445,
        y: 332,
        text: `Yield: ${(s.progress * 100).toFixed(0)}% (${(s.progress * s.particles.length).toFixed(0)} / ${s.particles.length} mol)`,
        size: 12,
        weight: 700,
        fill: ctx.ink,
      }),
    )

    return nodes
  },
}
