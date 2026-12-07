import { badge, circle, formulaHUD, rect, text } from '../objects/primitives'
import { clamp, mapRange } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Heat (Class 7 · Chapter 4, Class 11 · Thermal Properties of Matter).
 * 
 * Interactive Dual-Chamber Calorimetry & Conduction Lab.
 * Heat energy flows across a partition wall (Metal conductor, Wood insulator, or Vacuum dewar)
 * until both thermal reservoirs reach thermal equilibrium (T_final).
 */

type State = {
  hotTemp: number
  coldTemp: number
  hotMass: number
  coldMass: number
  wall: 'metal' | 'wood' | 'vacuum'
  tempA: number
  tempB: number
  finalTemp: number
  difference: number
  heatFlow: number
  simTime: number
}

const SCENE = { width: 720, height: 380 }
const WALL_CONDUCTIVITY = { metal: 0.9, wood: 0.18, vacuum: 0.015 }

const createState = (): State => ({
  hotTemp: 80,
  coldTemp: 20,
  hotMass: 200,
  coldMass: 200,
  wall: 'metal',
  tempA: 80,
  tempB: 20,
  finalTemp: 50,
  difference: 60,
  heatFlow: 0,
  simTime: 0,
})

function tempColor(t: number): string {
  const warm = clamp(mapRange(t, 0, 100, 0, 1), 0, 1)
  const r = Math.round(mapRange(warm, 0, 1, 37, 239))
  const g = Math.round(mapRange(warm, 0, 1, 99, 68))
  const b = Math.round(mapRange(warm, 0, 1, 235, 68))
  return `rgb(${r}, ${g}, ${b})`
}

export const heatTransfer: SimulationDefinition<State> = {
  id: 'heat-transfer',
  title: 'Calorimetry & Thermal Conduction Lab',
  summary: 'Observe microscopic heat conduction, thermal flux, and the Principle of Calorimetry.',
  subjectId: 'physics',
  tags: ['heat', 'temperature', 'equilibrium', 'conduction', 'insulator', 'thermometer', 'calorimetry'],

  scene: SCENE,
  hasClock: true,
  timeScale: 1,
  hint: 'Adjust water temperatures & masses, select the partition wall, and watch heat flux balance out!',

  variables: [
    { key: 'hotTemp', label: 'Left Initial Temp T₁', unit: '°C', role: 'input' },
    { key: 'coldTemp', label: 'Right Initial Temp T₂', unit: '°C', role: 'input' },
    { key: 'tempA', label: 'Left Water Temp', unit: '°C', role: 'state' },
    { key: 'tempB', label: 'Right Water Temp', unit: '°C', role: 'state' },
    { key: 'finalTemp', label: 'Equilibrium Temp T_eq', unit: '°C', role: 'derived' },
  ],

  controls: [
    { kind: 'slider', key: 'hotTemp', label: 'Left Water Temp (T₁)', min: 20, max: 100, step: 1, unit: '°C' },
    { kind: 'slider', key: 'coldTemp', label: 'Right Water Temp (T₂)', min: 0, max: 80, step: 1, unit: '°C' },
    {
      kind: 'slider',
      key: 'hotMass',
      label: 'Left Water Mass (m₁)',
      min: 50,
      max: 400,
      step: 25,
      unit: 'g',
      tooltip: 'Higher mass stores greater thermal capacity Q = mcΔT.',
    },
    { kind: 'slider', key: 'coldMass', label: 'Right Water Mass (m₂)', min: 50, max: 400, step: 25, unit: 'g' },
    {
      kind: 'select',
      key: 'wall',
      label: 'Partition Wall Material',
      variant: 'chips',
      options: [
        { value: 'metal', label: 'Copper Metal (High k)', swatch: '#f97316' },
        { value: 'wood', label: 'Hardwood (Low k)', swatch: '#a16207' },
        { value: 'vacuum', label: 'Silvered Dewar Vacuum', swatch: '#38bdf8' },
      ],
      tooltip: 'Good conductors facilitate rapid phonon/electron energy transfer.',
    },
  ],

  readouts: [
    { key: 'tempA', label: 'Left Reservoir T₁', unit: '°C', digits: 1 },
    { key: 'tempB', label: 'Right Reservoir T₂', unit: '°C', digits: 1 },
    { key: 'difference', label: 'Temp Difference ΔT', unit: '°C', digits: 1, note: () => 'Driving force of heat flux' },
    {
      key: 'finalTemp',
      label: 'Equilibrium Temp (T_eq)',
      unit: '°C',
      digits: 1,
      primary: true,
      note: (s) => `(m₁T₁ + m₂T₂) ÷ (m₁ + m₂) = ${s.finalTemp.toFixed(1)}°C`,
    },
    { key: 'heatFlow', label: 'Heat Flux Rate', unit: 'J/s', digits: 1 },
  ],

  graphs: [
    {
      id: 'temps',
      title: 'Thermal Relaxation Curves: T₁(t) and T₂(t)',
      xLabel: 'time (s)',
      yLabel: 'Temperature (°C)',
      mode: 'history',
      series: [
        { key: 'a', label: 'Left Chamber T₁', color: '#ef4444' },
        { key: 'b', label: 'Right Chamber T₂', color: '#3b82f6' },
      ],
      height: 160,
    },
  ],

  createState,

  derive: (s) => ({
    finalTemp: (s.hotMass * s.hotTemp + s.coldMass * s.coldTemp) / (s.hotMass + s.coldMass),
    difference: Math.abs(s.tempA - s.tempB),
  }),

  onControlChange: (s, key) => {
    if (key === 'hotTemp') return { tempA: s.hotTemp, tempB: s.coldTemp }
    if (key === 'coldTemp') return { tempA: s.hotTemp, tempB: s.coldTemp }
    if (key === 'hotMass' || key === 'coldMass') return { tempA: s.hotTemp, tempB: s.coldTemp }
  },

  step: (s, dt) => {
    const k = WALL_CONDUCTIVITY[s.wall]
    const flow = k * (s.tempA - s.tempB) * dt * 65
    const dA = -flow / s.hotMass
    const dB = flow / s.coldMass
    return {
      tempA: s.tempA + dA,
      tempB: s.tempB + dB,
      heatFlow: Math.abs((flow * 4.184) / Math.max(dt, 1e-6)),
      simTime: s.simTime + dt,
    }
  },

  isComplete: (s) => Math.abs(s.tempA - s.tempB) < 0.15,

  sample: (s, t) => ({ t: Number(t.toFixed(2)), a: s.tempA, b: s.tempB }),

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const boxX = 30
    const boxY = 65
    const chamberW = 180
    const chamberH = 220
    const wallW = 18

    // 1. Dual-Chamber Calorimeter Container
    // Outer insulated boundary
    nodes.push(
      rect({
        x: boxX - 8,
        y: boxY - 8,
        w: chamberW * 2 + wallW + 16,
        h: chamberH + 16,
        r: 14,
        fill: ctx.dark ? '#0f172a' : '#f1f5f9',
        stroke: ctx.dark ? '#334155' : '#cbd5e1',
        strokeWidth: 3,
      }),
    )

    // Left Chamber Liquid (Hot side)
    const colorA = tempColor(s.tempA)
    const liquidHA = (s.hotMass / 400) * (chamberH - 40)
    nodes.push(
      rect({
        x: boxX,
        y: boxY,
        w: chamberW,
        h: chamberH,
        r: 8,
        fill: ctx.dark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(241, 245, 249, 0.5)',
      }),
      rect({
        x: boxX + 4,
        y: boxY + chamberH - liquidHA - 4,
        w: chamberW - 8,
        h: liquidHA,
        r: 6,
        fill: colorA,
        opacity: 0.75,
        glow: { color: colorA, blur: 8 },
      }),
      text({
        x: boxX + chamberW / 2,
        y: boxY + 25,
        text: `T₁ = ${s.tempA.toFixed(1)} °C`,
        size: 16,
        weight: 800,
        fill: '#ffffff',
        align: 'center',
        glow: { color: '#000000', blur: 4 },
        font: 'mono',
      }),
      text({
        x: boxX + chamberW / 2,
        y: boxY + 44,
        text: `m₁ = ${s.hotMass} g (Water)`,
        size: 10,
        weight: 600,
        fill: ctx.inkSoft,
        align: 'center',
      }),
    )

    // Right Chamber Liquid (Cold side)
    const colorB = tempColor(s.tempB)
    const liquidHB = (s.coldMass / 400) * (chamberH - 40)
    const rightBoxX = boxX + chamberW + wallW

    nodes.push(
      rect({
        x: rightBoxX,
        y: boxY,
        w: chamberW,
        h: chamberH,
        r: 8,
        fill: ctx.dark ? 'rgba(30, 41, 59, 0.4)' : 'rgba(241, 245, 249, 0.5)',
      }),
      rect({
        x: rightBoxX + 4,
        y: boxY + chamberH - liquidHB - 4,
        w: chamberW - 8,
        h: liquidHB,
        r: 6,
        fill: colorB,
        opacity: 0.75,
        glow: { color: colorB, blur: 8 },
      }),
      text({
        x: rightBoxX + chamberW / 2,
        y: boxY + 25,
        text: `T₂ = ${s.tempB.toFixed(1)} °C`,
        size: 16,
        weight: 800,
        fill: '#ffffff',
        align: 'center',
        glow: { color: '#000000', blur: 4 },
        font: 'mono',
      }),
      text({
        x: rightBoxX + chamberW / 2,
        y: boxY + 44,
        text: `m₂ = ${s.coldMass} g (Water)`,
        size: 10,
        weight: 600,
        fill: ctx.inkSoft,
        align: 'center',
      }),
    )

    // Partition Wall in Middle
    const wallX = boxX + chamberW
    const wallColor = s.wall === 'metal' ? '#f97316' : s.wall === 'wood' ? '#a16207' : '#06b6d4'
    nodes.push(
      rect({
        x: wallX,
        y: boxY - 4,
        w: wallW,
        h: chamberH + 8,
        r: 3,
        fill: wallColor,
        stroke: ctx.dark ? '#ffffff' : '#000000',
        strokeWidth: 1,
        glow: s.wall === 'metal' ? { color: '#f97316', blur: 8 } : undefined,
      }),
      text({
        x: wallX + wallW / 2,
        y: boxY + chamberH + 24,
        text: s.wall === 'metal' ? 'Copper Wall' : s.wall === 'wood' ? 'Wood Barrier' : 'Dewar Vacuum',
        size: 9,
        weight: 700,
        fill: wallColor,
        align: 'center',
      }),
    )

    // Animated Thermal Lattice Atoms vibrating in each chamber
    for (let i = 0; i < 8; i++) {
      // Left chamber atoms (vibration speed proportional to tempA)
      const freqA = 2 + s.tempA * 0.15
      const lx = boxX + 30 + (i % 4) * 38 + Math.sin(s.simTime * freqA + i) * 3
      const ly = boxY + chamberH - 25 - Math.floor(i / 4) * 45 + Math.cos(s.simTime * freqA + i * 2) * 3
      nodes.push(
        circle({ x: lx, y: ly, r: 4.5, fill: '#ef4444', stroke: '#ffffff', strokeWidth: 1 }),
      )

      // Right chamber atoms (vibration speed proportional to tempB)
      const freqB = 2 + s.tempB * 0.15
      const rx = rightBoxX + 30 + (i % 4) * 38 + Math.sin(s.simTime * freqB + i) * 3
      const ry = boxY + chamberH - 25 - Math.floor(i / 4) * 45 + Math.cos(s.simTime * freqB + i * 2) * 3
      nodes.push(
        circle({ x: rx, y: ry, r: 4.5, fill: '#3b82f6', stroke: '#ffffff', strokeWidth: 1 }),
      )
    }

    // Heat Flux Transfer Arrows across the partition wall
    if (s.difference > 0.5) {
      const arrowY = boxY + chamberH / 2
      nodes.push(
        {
          type: 'arrow',
          x1: wallX - 25,
          y1: arrowY,
          x2: wallX + wallW + 25,
          y2: arrowY,
          stroke: '#f59e0b',
          strokeWidth: 3.5,
          head: 8,
          glow: { color: '#f59e0b', blur: 6 },
        },
        text({
          x: wallX + wallW / 2,
          y: arrowY - 14,
          text: `Flux: ${s.heatFlow.toFixed(0)} J/s`,
          size: 9,
          weight: 700,
          fill: '#f59e0b',
          align: 'center',
          font: 'mono',
        }),
      )
    }

    // Top status badge
    nodes.push(
      badge({
        x: SCENE.width / 2 - 40,
        y: 28,
        label:
          s.difference < 0.2
            ? `✅ Thermal Equilibrium Reached at ${s.tempA.toFixed(1)} °C`
            : `🔥 Heat Flow in Progress: ΔT = ${s.difference.toFixed(1)} °C · Wall: ${s.wall}`,
        color: s.difference < 0.2 ? '#10b981' : ctx.accent,
        plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.06)',
        size: 13,
      }),
    )

    // 2. Right Hand Side: Principle of Calorimetry HUD Card
    const caloHUD = formulaHUD({
      x: 430,
      y: 65,
      w: 265,
      title: 'Principle of Calorimetry',
      formula: 'Q_lost = Q_gained · m₁c(T₁ - T_eq) = m₂c(T_eq - T₂)',
      values: [
        { label: 'Left Energy State', value: `m₁T₁ = ${(s.hotMass * s.hotTemp).toFixed(0)} g·°C`, color: '#ef4444' },
        { label: 'Right Energy State', value: `m₂T₂ = ${(s.coldMass * s.coldTemp).toFixed(0)} g·°C`, color: '#3b82f6' },
        { label: 'Theoretical T_eq', value: `${s.finalTemp.toFixed(2)} °C`, color: '#10b981' },
        { label: 'Current ΔT', value: `${s.difference.toFixed(1)} °C`, color: '#f59e0b' },
        { label: 'Wall Conductivity k', value: `${WALL_CONDUCTIVITY[s.wall]} W/m·K`, color: '#a855f7' },
      ],
      ctx,
    })
    nodes.push(...caloHUD)

    // Heat equation summary box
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
      text({ x: 445, y: 295, text: 'EQUILIBRIUM FORMULA', size: 10, weight: 700, fill: ctx.inkSoft }),
      text({
        x: 445,
        y: 325,
        text: `T_eq = (m₁T₁ + m₂T₂) / (m₁ + m₂) = ${s.finalTemp.toFixed(1)} °C`,
        size: 10,
        weight: 700,
        fill: '#10b981',
        font: 'mono',
      }),
    )

    return nodes
  },
}
