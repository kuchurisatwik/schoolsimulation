import { badge, circle, ellipse, path, rect, text } from '../objects/primitives'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Cell — Structure and Functions (Class 8).
 * Zoom into a cell, switch between plant and animal, and tap an organelle to
 * find out what it does. The plant-only parts appear and vanish as you switch.
 */

type Organelle = {
  id: string
  name: string
  job: string
  colour: string
  plantOnly?: boolean
  animalOnly?: boolean
  x: number
  y: number
  r: number
}

type State = {
  cellType: 'plant' | 'animal'
  zoom: number
  selected: string
  showLabels: boolean
  organelleCount: number
  selectedJob: string
  /** Clock for cytoplasmic streaming — a living cell is never still. */
  t: number
}

const SCENE = { width: 720, height: 400 }
const CX = 300
const CY = 200

const ORGANELLES: Organelle[] = [
  { id: 'nucleus', name: 'Nucleus', job: 'The control centre: holds DNA and directs everything the cell does.', colour: '#7c3aed', x: 0, y: -10, r: 34 },
  { id: 'cytoplasm', name: 'Cytoplasm', job: 'Jelly-like fluid where the organelles sit and reactions happen.', colour: '#bae6fd', x: 70, y: 60, r: 20 },
  { id: 'membrane', name: 'Cell membrane', job: 'Controls what enters and leaves the cell. Present in every cell.', colour: '#0ea5e9', x: 0, y: -120, r: 16 },
  { id: 'mitochondria', name: 'Mitochondria', job: 'Releases energy from food: the powerhouse of the cell.', colour: '#ef4444', x: -80, y: 55, r: 20 },
  { id: 'wall', name: 'Cell wall', job: 'A rigid outer layer of cellulose that gives a plant cell its shape.', colour: '#65a30d', plantOnly: true, x: -130, y: -110, r: 16 },
  { id: 'chloroplast', name: 'Chloroplast', job: 'Contains chlorophyll and carries out photosynthesis.', colour: '#16a34a', plantOnly: true, x: 90, y: -60, r: 22 },
  { id: 'vacuole', name: 'Large vacuole', job: 'Stores water and sap, keeping the plant cell firm.', colour: '#38bdf8', plantOnly: true, x: -60, y: -70, r: 30 },
  { id: 'lysosome', name: 'Lysosome', job: 'Breaks down waste and worn-out parts: the cleaning crew.', colour: '#f59e0b', animalOnly: true, x: 80, y: 20, r: 15 },
]

const createState = (): State => ({
  cellType: 'plant',
  zoom: 1,
  selected: 'nucleus',
  showLabels: true,
  organelleCount: 0,
  selectedJob: '',
  t: 0,
})

function visibleOrganelles(cellType: State['cellType']): Organelle[] {
  return ORGANELLES.filter((o) => {
    if (o.plantOnly && cellType !== 'plant') return false
    if (o.animalOnly && cellType !== 'animal') return false
    return true
  })
}

export const cellExplorer: SimulationDefinition<State> = {
  id: 'cell-explorer',
  title: 'Cell Explorer',
  summary: 'Zoom in, switch between plant and animal, and tap any part to learn its job.',
  subjectId: 'biology',
  tags: ['cell', 'nucleus', 'organelle', 'plant cell', 'animal cell', 'chloroplast', 'membrane', 'microscope'],

  scene: SCENE,
  hasClock: false,
  autoRun: true,
  hint: 'The cytoplasm is streaming: tap any organelle to find out what it does.',

  variables: [
    { key: 'cellType', label: 'Cell type', role: 'input' },
    { key: 'zoom', label: 'Magnification', unit: '×', role: 'input' },
    { key: 'selected', label: 'Selected part', role: 'state' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'cellType',
      label: 'Cell type',
      variant: 'chips',
      options: [
        { value: 'plant', label: 'Plant cell', swatch: '#16a34a' },
        { value: 'animal', label: 'Animal cell', swatch: '#f472b6' },
      ],
    },
    {
      kind: 'slider',
      key: 'zoom',
      label: 'Microscope zoom',
      min: 0.6,
      max: 2,
      step: 0.1,
      unit: '×',
      tooltip: 'A real light microscope reaches about 1000×: enough to see these parts.',
    },
    {
      kind: 'select',
      key: 'selected',
      label: 'Look at',
      variant: 'chips',
      options: ORGANELLES.map((o) => ({ value: o.id, label: o.name, swatch: o.colour })),
    },
    { kind: 'toggle', key: 'showLabels', label: 'Show labels' },
  ],

  readouts: [
    { key: 'organelleCount', label: 'Parts visible', digits: 0 },
    {
      key: 'selectedName',
      label: 'Selected',
      primary: true,
      value: (s) => ORGANELLES.find((o) => o.id === s.selected)?.name ?? '—',
    },
    { key: 'zoom', label: 'Zoom', unit: '×', digits: 1 },
    {
      key: 'onlyIn',
      label: 'Found in',
      value: (s) => {
        const organelle = ORGANELLES.find((o) => o.id === s.selected)
        if (!organelle) return '—'
        return organelle.plantOnly ? 'Plant cells only' : organelle.animalOnly ? 'Animal cells only' : 'Both'
      },
    },
  ],

  createState,

  derive: (s) => {
    const list = visibleOrganelles(s.cellType)
    const selected = list.some((o) => o.id === s.selected) ? s.selected : 'nucleus'
    return {
      organelleCount: list.length,
      selected,
      selectedJob: ORGANELLES.find((o) => o.id === selected)?.job ?? '',
    }
  },

  step: (s, dt) => ({ t: s.t + dt }),

  onPointer: (s, pointer) => {
    if (pointer.phase !== 'down') return
    const isPlant = s.cellType === 'plant'
    const bodyW = isPlant ? 160 * s.zoom : 150 * s.zoom
    const bodyH = isPlant ? 130 * s.zoom : 130 * s.zoom

    // Check click on organelles
    for (const organelle of visibleOrganelles(s.cellType)) {
      let ox = CX + organelle.x * s.zoom
      let oy = CY + organelle.y * s.zoom
      if (organelle.id === 'membrane' || organelle.id === 'wall') {
        ox = isPlant && organelle.id === 'wall' ? CX - bodyW : CX
        oy = CY - bodyH
      }
      const dist = Math.hypot(pointer.x - ox, pointer.y - oy)
      if (dist <= Math.max(22, organelle.r * s.zoom + 12)) {
        return { selected: organelle.id }
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const zoom = s.zoom
    const isPlant = s.cellType === 'plant'
    const bodyW = isPlant ? 160 * zoom : 150 * zoom
    const bodyH = isPlant ? 130 * zoom : 130 * zoom

    // 1. Microscope Circular Field of View & Iris
    nodes.push(
      circle({ x: CX, y: CY, r: 175, fill: ctx.dark ? '#020617' : '#f0fdf4', stroke: '#475569', strokeWidth: 8, shadow: true }),
      circle({ x: CX, y: CY, r: 175, stroke: '#94a3b8', strokeWidth: 1.5, dash: [6, 6] }),
    )

    // 2. Cell Wall & Outer Membrane
    if (isPlant) {
      // Hexagonal / Rounded Rectangular Plant Cell Wall
      nodes.push(
        rect({
          x: CX - bodyW,
          y: CY - bodyH,
          w: bodyW * 2,
          h: bodyH * 2,
          r: 32 * zoom,
          fill: ctx.dark ? '#064e3b' : '#dcfce7',
          stroke: '#16a34a',
          strokeWidth: 8 * zoom,
          shadow: true,
        }),
        // Inner Plasma Membrane
        rect({
          x: CX - bodyW + 8 * zoom,
          y: CY - bodyH + 8 * zoom,
          w: (bodyW - 8 * zoom) * 2,
          h: (bodyH - 8 * zoom) * 2,
          r: 26 * zoom,
          stroke: '#0ea5e9',
          strokeWidth: 3 * zoom,
        }),
      )
    } else {
      // Animal Cell Flexible Plasma Membrane
      nodes.push(
        ellipse({
          x: CX,
          y: CY,
          rx: bodyW,
          ry: bodyH,
          fill: ctx.dark ? '#4a044e' : '#fdf2f8',
          stroke: '#db2777',
          strokeWidth: 5 * zoom,
          shadow: true,
        }),
      )
    }

    // 3. Organelles with Cytoplasmic Streaming
    for (const [index, organelle] of visibleOrganelles(s.cellType).entries()) {
      const driftPhase = s.t * 0.35 + index * 1.7
      const driftScale = organelle.id === 'nucleus' ? 2.5 : 7
      const driftX = Math.cos(driftPhase) * driftScale * zoom
      const driftY = Math.sin(driftPhase * 0.8) * driftScale * 0.7 * zoom

      const x = CX + organelle.x * zoom + driftX
      const y = CY + organelle.y * zoom + driftY
      const r = organelle.r * zoom * (organelle.id === 'nucleus' ? 1 + Math.sin(s.t * 0.9) * 0.02 : 1)
      const active = organelle.id === s.selected

      if (organelle.id === 'mitochondria') {
        // Mitochondria with inner cristae folds
        nodes.push(
          ellipse({
            x,
            y,
            rx: r,
            ry: r * 0.55,
            fill: organelle.colour,
            opacity: active ? 1 : 0.85,
            stroke: active ? '#ffffff' : '#991b1b',
            strokeWidth: active ? 3 : 1.5,
            glow: active ? { color: '#ef4444', blur: 14 } : undefined,
          }),
          path({
            points: [
              { x: x - r * 0.6, y },
              { x: x - r * 0.2, y: y - r * 0.3 },
              { x: x + r * 0.2, y: y + r * 0.3 },
              { x: x + r * 0.6, y },
            ],
            stroke: '#ffffff',
            strokeWidth: 2,
            opacity: 0.9,
          }),
        )
      } else if (organelle.id === 'chloroplast') {
        // Chloroplast with inner thylakoid discs
        nodes.push(
          ellipse({
            x,
            y,
            rx: r,
            ry: r * 0.6,
            fill: organelle.colour,
            opacity: active ? 1 : 0.88,
            stroke: active ? '#ffffff' : '#14532d',
            strokeWidth: active ? 3 : 1.5,
            glow: active ? { color: '#22c55e', blur: 14 } : undefined,
          }),
          // Grana thylakoid stacks
          circle({ x: x - r * 0.35, y: y - 2, r: 3.5, fill: '#15803d' }),
          circle({ x: x, y: y + 1, r: 3.5, fill: '#15803d' }),
          circle({ x: x + r * 0.35, y: y - 2, r: 3.5, fill: '#15803d' }),
        )
      } else if (organelle.id === 'nucleus') {
        // Double Nuclear Membrane & Chromatin Network
        nodes.push(
          circle({
            x,
            y,
            r,
            fill: organelle.colour,
            opacity: active ? 1 : 0.85,
            stroke: active ? '#ffffff' : '#581c87',
            strokeWidth: active ? 3.5 : 2,
            glow: active ? { color: '#a855f7', blur: 18 } : undefined,
          }),
          // Dense Nucleolus (Ribosome synthesis)
          circle({ x: x + 8 * zoom, y: y - 8 * zoom, r: 9 * zoom, fill: '#3b0764' }),
        )
      } else if (organelle.id === 'membrane' || organelle.id === 'wall') {
        const px = isPlant && organelle.id === 'wall' ? CX - bodyW : CX
        const py = CY - bodyH
        nodes.push(
          circle({ x: px, y: py, r: 9, fill: organelle.colour, stroke: active ? '#ffffff' : '#334155', strokeWidth: 2, glow: active ? { color: organelle.colour, blur: 10 } : undefined }),
        )
      } else {
        nodes.push(
          circle({
            x,
            y,
            r,
            fill: organelle.colour,
            opacity: active ? 1 : 0.8,
            stroke: active ? '#ffffff' : undefined,
            strokeWidth: 2.5,
            glow: active ? { color: organelle.colour, blur: 12 } : undefined,
          }),
        )
      }

      if (s.showLabels && organelle.id !== 'membrane' && organelle.id !== 'wall') {
        nodes.push(
          text({
            x,
            y: y + r + 14,
            text: organelle.name,
            size: 10,
            weight: active ? 800 : 600,
            fill: active ? ctx.accent : ctx.inkSoft,
            align: 'center',
          }),
        )
      }
    }

    // 4. Interactive Organelle Inspector Panel on the Right
    const selected = ORGANELLES.find((o) => o.id === s.selected)
    if (selected) {
      const px = 500
      nodes.push(
        rect({
          x: px,
          y: 70,
          w: 200,
          h: 220,
          r: 12,
          fill: ctx.surface,
          stroke: ctx.accent,
          strokeWidth: 1.5,
          shadow: true,
        }),
        circle({ x: px + 24, y: 98, r: 12, fill: selected.colour, stroke: '#ffffff', strokeWidth: 2, glow: { color: selected.colour, blur: 8 } }),
        text({ x: px + 44, y: 102, text: selected.name, size: 14, weight: 800, fill: ctx.ink, align: 'left' }),
        rect({ x: px + 16, y: 122, w: 168, h: 1, fill: ctx.inkSoft, opacity: 0.3 }),
      )

      // Organelle role description
      const words = selected.job.split(' ')
      let lineText = ''
      let lineY = 148
      for (const word of words) {
        if ((lineText + word).length > 24) {
          nodes.push(text({ x: px + 16, y: lineY, text: lineText.trim(), size: 11, fill: ctx.ink, align: 'left' }))
          lineText = ''
          lineY += 18
        }
        lineText += word + ' '
      }
      if (lineText.trim()) {
        nodes.push(text({ x: px + 16, y: lineY, text: lineText.trim(), size: 11, fill: ctx.ink, align: 'left' }))
      }

      nodes.push(
        badge({
          x: px + 100,
          y: 260,
          label: selected.plantOnly ? '🌿 PLANT EXCLUSIVE' : selected.animalOnly ? '🐾 ANIMAL EXCLUSIVE' : '🧬 PRESENT IN ALL CELLS',
          color: selected.plantOnly ? '#16a34a' : selected.animalOnly ? '#db2777' : ctx.accent,
          plate: 'rgba(0,0,0,0.06)',
          size: 10,
        }),
      )
    }

    // 5. Header Badge
    nodes.push(
      badge({
        x: 24,
        y: 26,
        label: `🔬 ${isPlant ? 'PLANT' : 'ANIMAL'} CELL (NCERT Class 8/9/11)  ·  Tap any organelle to inspect`,
        color: isPlant ? '#16a34a' : '#ec4899',
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 12,
        align: 'left',
      }),
    )

    return nodes
  },
}

