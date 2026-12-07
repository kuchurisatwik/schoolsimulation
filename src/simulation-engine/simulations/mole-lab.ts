import { badge, circle, formulaHUD, line, rect, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Some Basic Concepts of Chemistry (Class 11 · Part-I, Chapter 1).
 * 
 * Interactive Analytical Balance & Stoichiometric Converter.
 * Weigh out chemical substances, observe balance beam oscillations and fulcrum tilt,
 * inspect atomic lattice under magnification, and track live mole/particle conversions.
 */

type Substance = {
  label: string
  formula: string
  molarMass: number
  colour: string
  gas: boolean
  desc: string
}

const SUBSTANCES: Record<string, Substance> = {
  water: { label: 'Water', formula: 'H₂O', molarMass: 18.015, colour: '#38bdf8', gas: false, desc: 'Bent Polar Molecules' },
  salt: { label: 'Sodium Chloride', formula: 'NaCl', molarMass: 58.44, colour: '#f1f5f9', gas: false, desc: 'FCC Crystal Lattice' },
  glucose: { label: 'D-Glucose', formula: 'C₆H₁₂O₆', molarMass: 180.16, colour: '#fbbf24', gas: false, desc: 'Hexagonal Ring' },
  co2: { label: 'Carbon Dioxide', formula: 'CO₂', molarMass: 44.01, colour: '#94a3b8', gas: true, desc: 'Linear Gas Molecules' },
  copper: { label: 'Copper Metal', formula: 'Cu', molarMass: 63.55, colour: '#f97316', gas: false, desc: 'Metallic Lattice' },
}

const AVOGADRO = 6.02214076e23

type State = {
  substance: string
  mass: number
  moles: number
  particles: number
  volumeStp: number
  tilt: number
  tiltVelocity: number
  settled: boolean
  zoomPhase: number
}

const SCENE = { width: 720, height: 380 }
const PIVOT = { x: 230, y: 120 }
const ARM = 120

const createState = (): State => ({
  substance: 'water',
  mass: 18.015,
  moles: 1,
  particles: AVOGADRO,
  volumeStp: 0,
  tilt: 0,
  tiltVelocity: 0,
  settled: true,
  zoomPhase: 0,
})

export const moleLab: SimulationDefinition<State> = {
  id: 'mole-lab',
  title: 'Analytical Mole Balance & Stoichiometry Lab',
  summary: 'Weigh substances on an analytical beam balance to convert between mass, moles, particles, and gas volume.',
  subjectId: 'chemistry',
  tags: ['mole', 'molar mass', 'avogadro', 'stoichiometry', 'formula mass', 'stp', 'particles', 'chemistry'],

  scene: SCENE,
  hasClock: true,
  autoRun: true,
  hint: 'Adjust the mass on the pan or click "Weigh 1 Mole" to observe exactly 6.022 × 10²³ particles!',

  variables: [
    { key: 'mass', label: 'Measured Mass (m)', unit: 'g', role: 'input' },
    { key: 'moles', label: 'Amount of Substance (n)', unit: 'mol', role: 'derived' },
    { key: 'particles', label: 'Total Particles (N)', unit: '', role: 'derived' },
  ],

  controls: [
    {
      kind: 'slider',
      key: 'mass',
      label: 'Sample Mass on Pan',
      min: 0,
      max: 200,
      step: 0.5,
      unit: 'g',
      tooltip: 'Add or remove sample from the left pan of the balance.',
    },
    {
      kind: 'select',
      key: 'substance',
      label: 'Chemical Sample',
      variant: 'chips',
      options: Object.entries(SUBSTANCES).map(([value, s]) => ({ value, label: `${s.formula} (${s.label})`, swatch: s.colour })),
    },
    {
      kind: 'action',
      id: 'one-mole',
      label: '⚖️ Set to Exactly 1.00 Mole (n = 1)',
      variant: 'primary',
    },
    {
      kind: 'action',
      id: 'tare',
      label: 'Zero / Tare Balance',
      variant: 'secondary',
    },
  ],

  readouts: [
    { key: 'mass', label: 'Mass (m)', unit: 'g', digits: 2 },
    {
      key: 'molarMass',
      label: 'Molar Mass (M)',
      unit: 'g/mol',
      value: (s) => SUBSTANCES[s.substance].molarMass,
      digits: 2,
      note: (s) => SUBSTANCES[s.substance].formula,
    },
    {
      key: 'moles',
      label: 'Moles (n = m/M)',
      unit: 'mol',
      digits: 3,
      primary: true,
      note: (s) => `${s.mass.toFixed(1)} g ÷ ${SUBSTANCES[s.substance].molarMass.toFixed(1)}`,
    },
    {
      key: 'particles',
      label: 'Total Molecules (N)',
      value: (s) => (s.particles === 0 ? '0' : `${(s.particles / 1e23).toFixed(3)} × 10²³`),
      note: () => 'n × 6.022 × 10²³',
    },
    {
      key: 'volumeStp',
      label: 'Gas Volume (STP)',
      // Molar volume only means anything for a gas. The unit lives in the
      // value rather than the `unit` field, which is appended unconditionally
      // and would otherwise read "N/A L" for a solid.
      value: (s) => (SUBSTANCES[s.substance].gas ? `${s.volumeStp.toFixed(2)} L` : 'N/A'),
      note: (s) => (SUBSTANCES[s.substance].gas ? '22.4 L / mol (Ideal Gas)' : 'solid or liquid: no molar volume'),
    },
  ],

  graphs: [
    {
      id: 'mass-moles',
      title: 'Moles (n) vs Mass (m) Direct Linear Proportionality',
      xLabel: 'mass (g)',
      yLabel: 'moles (mol)',
      mode: 'function',
      xRange: [0, 200],
      series: [
        {
          key: 'current',
          label: 'n = m / M',
          color: '#f97316',
          points: (s: State) => {
            const M = SUBSTANCES[s.substance].molarMass
            const pts = []
            for (let m = 0; m <= 200; m += 5) pts.push({ x: m, y: m / M })
            return pts
          },
        },
        { key: 'now', label: 'Current State', color: '#10b981', points: (s: State) => [{ x: s.mass, y: s.moles }] },
      ],
      height: 160,
    },
  ],

  createState,

  derive: (s) => {
    const sub = SUBSTANCES[s.substance]
    const moles = s.mass / sub.molarMass
    const particles = moles * AVOGADRO
    const volumeStp = moles * 22.414
    return { moles, particles, volumeStp }
  },

  onAction: (s, id) => {
    if (id === 'one-mole') {
      const targetMass = SUBSTANCES[s.substance].molarMass
      return { mass: targetMass, tiltVelocity: 0.15, settled: false }
    }
    if (id === 'tare') {
      return { mass: 0, tiltVelocity: -0.15, settled: false }
    }
  },

  step: (s, dt) => {
    // Mechanical balance beam pendulum oscillations
    const targetTilt = clamp((s.mass - 100) * 0.0015, -0.18, 0.18)
    const spring = (targetTilt - s.tilt) * 12
    const damping = -s.tiltVelocity * 3.5
    const tiltVelocity = s.tiltVelocity + (spring + damping) * dt
    const tilt = s.tilt + tiltVelocity * dt
    return {
      tilt,
      tiltVelocity,
      zoomPhase: s.zoomPhase + dt * 2,
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const sub = SUBSTANCES[s.substance]

    // 1. Analytical Balance Apparatus
    const px = PIVOT.x
    const py = PIVOT.y
    const cosT = Math.cos(s.tilt)
    const sinT = Math.sin(s.tilt)

    // Central Pillar Stand
    nodes.push(
      rect({ x: px - 8, y: py, w: 16, h: 140, r: 4, fill: '#64748b', stroke: '#475569', strokeWidth: 1.5 }),
      rect({ x: px - 60, y: py + 135, w: 120, h: 18, r: 5, fill: '#334155', stroke: '#1e293b', strokeWidth: 2 }),
      // Fulcrum Knife-edge triangle
      circle({ x: px, y: py, r: 8, fill: '#f59e0b', stroke: '#d97706', strokeWidth: 2 }),
    )

    // Swinging Brass Beam
    const leftArmX = px - ARM * cosT
    const leftArmY = py - ARM * sinT
    const rightArmX = px + ARM * cosT
    const rightArmY = py + ARM * sinT

    nodes.push(
      line({ x1: leftArmX, y1: leftArmY, x2: rightArmX, y2: rightArmY, stroke: '#fbbf24', strokeWidth: 5 }),
      circle({ x: leftArmX, y: leftArmY, r: 5, fill: '#d97706' }),
      circle({ x: rightArmX, y: rightArmY, r: 5, fill: '#d97706' }),
    )

    // Central Pointer Needle
    const pointerLen = 50
    const pointerX = px + pointerLen * sinT
    const pointerY = py + pointerLen * cosT
    nodes.push(
      line({ x1: px, y1: py, x2: pointerX, y2: pointerY, stroke: '#ef4444', strokeWidth: 2 }),
      // Graduated scale arc under pointer
      line({ x1: px - 30, y1: py + 52, x2: px + 30, y2: py + 52, stroke: ctx.inkSoft, strokeWidth: 1 }),
    )

    // Left Pan (Sample Pan)
    const leftPanTopY = leftArmY + 55
    nodes.push(
      line({ x1: leftArmX, y1: leftArmY, x2: leftArmX - 22, y2: leftPanTopY, stroke: '#94a3b8', strokeWidth: 1.5 }),
      line({ x1: leftArmX, y1: leftArmY, x2: leftArmX + 22, y2: leftPanTopY, stroke: '#94a3b8', strokeWidth: 1.5 }),
      // Pan plate
      rect({ x: leftArmX - 35, y: leftPanTopY, w: 70, h: 10, r: 4, fill: '#cbd5e1', stroke: '#94a3b8', strokeWidth: 1.5 }),
    )

    // Chemical sample pile on left pan
    if (s.mass > 0) {
      const pileH = Math.min(28, 4 + s.mass * 0.16)
      nodes.push(
        rect({
          x: leftArmX - 25,
          y: leftPanTopY - pileH,
          w: 50,
          h: pileH,
          r: 5,
          fill: sub.colour,
          stroke: '#94a3b8',
          strokeWidth: 1,
          glow: { color: sub.colour, blur: 6 },
        }),
        text({
          x: leftArmX,
          y: leftPanTopY - pileH - 6,
          text: `${s.mass.toFixed(1)} g ${sub.formula}`,
          size: 10,
          weight: 700,
          fill: ctx.ink,
          align: 'center',
        }),
      )
    }

    // Right Pan (Standard Brass Counterweights)
    const rightPanTopY = rightArmY + 55
    nodes.push(
      line({ x1: rightArmX, y1: rightArmY, x2: rightArmX - 22, y2: rightPanTopY, stroke: '#94a3b8', strokeWidth: 1.5 }),
      line({ x1: rightArmX, y1: rightArmY, x2: rightArmX + 22, y2: rightPanTopY, stroke: '#94a3b8', strokeWidth: 1.5 }),
      rect({ x: rightArmX - 35, y: rightPanTopY, w: 70, h: 10, r: 4, fill: '#cbd5e1', stroke: '#94a3b8', strokeWidth: 1.5 }),
      // Standard calibration weights
      rect({ x: rightArmX - 16, y: rightPanTopY - 18, w: 32, h: 18, r: 3, fill: '#eab308', stroke: '#ca8a04', strokeWidth: 1.5 }),
      text({ x: rightArmX, y: rightPanTopY - 22, text: 'Counterweights', size: 9, fill: ctx.inkSoft, align: 'center' }),
    )

    // Top status banner
    nodes.push(
      badge({
        x: px,
        y: 30,
        label: `⚖️ ${sub.label} (${sub.formula}) · M = ${sub.molarMass.toFixed(2)} g/mol`,
        color: ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 13,
      }),
    )

    // 2. Molecular Magnifier Zoom Loupe
    const zoomX = 100
    const zoomY = 300
    const zoomR = 48

    nodes.push(
      circle({
        x: zoomX,
        y: zoomY,
        r: zoomR,
        fill: ctx.dark ? '#0f172a' : '#f8fafc',
        stroke: '#38bdf8',
        strokeWidth: 3,
        glow: { color: '#38bdf8', blur: 10 },
      }),
      text({ x: zoomX, y: zoomY - zoomR - 8, text: '🔬 Molecular Magnifier', size: 10, weight: 700, fill: '#38bdf8', align: 'center' }),
      text({ x: zoomX, y: zoomY + zoomR + 14, text: sub.desc, size: 9, fill: ctx.inkSoft, align: 'center' }),
    )

    // Draw animated micro-lattice in the loupe
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const mx = zoomX + i * 22 + Math.sin(s.zoomPhase + i + j) * 2
        const my = zoomY + j * 22 + Math.cos(s.zoomPhase + i * 2) * 2
        nodes.push(
          circle({
            x: mx,
            y: my,
            r: 5,
            fill: sub.colour,
            stroke: ctx.dark ? '#ffffff' : '#000000',
            strokeWidth: 1,
          }),
        )
      }
    }

    // 3. Right Hand Side: Live Stoichiometric Conversion HUD Card
    const partExp = (s.particles / 1e23).toFixed(3)
    const stpVal = sub.gas ? `${s.volumeStp.toFixed(2)} L` : 'N/A (Solid/Liquid)'

    const stoichHUD = formulaHUD({
      x: 430,
      y: 60,
      w: 265,
      title: 'Stoichiometry & Mole Conversions',
      formula: 'n = m / M · N = n · N_A · V_stp = n · 22.4 L',
      values: [
        { label: 'Sample Mass (m)', value: `${s.mass.toFixed(2)} g`, color: '#38bdf8' },
        { label: 'Molar Mass (M)', value: `${sub.molarMass.toFixed(2)} g/mol`, color: '#fbbf24' },
        { label: 'Amount (n = m/M)', value: `${s.moles.toFixed(3)} mol`, color: '#10b981' },
        { label: 'Particles (N = n·N_A)', value: `${partExp} × 10²³`, color: '#a855f7' },
        { label: 'STP Gas Volume', value: stpVal, color: '#f97316' },
      ],
      ctx,
    })
    nodes.push(...stoichHUD)

    // Stoichiometry roadmap visual bar
    nodes.push(
      rect({
        x: 430,
        y: 275,
        w: 265,
        h: 75,
        r: 10,
        fill: ctx.dark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(241, 245, 249, 0.9)',
        stroke: ctx.dark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(203, 213, 225, 0.8)',
        strokeWidth: 1.5,
      }),
      text({ x: 445, y: 295, text: 'STOICHIOMETRIC ROADMAP', size: 10, weight: 700, fill: ctx.inkSoft }),
      text({
        x: 445,
        y: 325,
        text: `Mass (g)  ──(÷M)──▶  Moles (mol)  ──(×NA)──▶  Particles`,
        size: 9,
        weight: 700,
        fill: '#10b981',
        font: 'mono',
      }),
    )

    return nodes
  },
}
