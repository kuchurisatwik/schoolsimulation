import { badge, circle, rect, text } from '../objects/primitives'
import { clamp } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Physical and Chemical Changes (Class 8).
 * Run a process, then try to reverse it. Whether the reversal works is the
 * evidence for the classification — the label is never simply asserted.
 */

type Process = {
  label: string
  before: string
  after: string
  chemical: boolean
  reversible: boolean
  signs: string[]
  colorBefore: string
  colorAfter: string
  action: string
  /** How fast this change happens in the real world, per second. */
  speed: number
}

const PROCESSES: Record<string, Process> = {
  'melt-ice': {
    label: 'Melt ice',
    before: 'Ice (solid water)',
    after: 'Liquid water',
    chemical: false,
    reversible: true,
    signs: ['State changed', 'Still H₂O'],
    colorBefore: '#bae6fd',
    colorAfter: '#38bdf8',
    action: 'Heat it',
    speed: 0.55,
  },
  'dissolve-sugar': {
    label: 'Dissolve sugar',
    before: 'Sugar + water',
    after: 'Sugar solution',
    chemical: false,
    reversible: true,
    signs: ['Sugar spread through water', 'No new substance'],
    colorBefore: '#f1f5f9',
    colorAfter: '#e2e8f0',
    action: 'Stir it',
    speed: 0.8,
  },
  'burn-paper': {
    label: 'Burn paper',
    before: 'Paper',
    after: 'Ash + smoke + heat',
    chemical: true,
    reversible: false,
    signs: ['Light and heat released', 'Gas given off', 'New substance formed'],
    colorBefore: '#fef9c3',
    colorAfter: '#44403c',
    action: 'Light it',
    speed: 1.6,
  },
  'rust-iron': {
    label: 'Rust an iron nail',
    before: 'Shiny iron nail',
    after: 'Reddish-brown rust',
    chemical: true,
    reversible: false,
    signs: ['Colour changed', 'New compound Fe₂O₃·xH₂O', 'Needs air and water'],
    colorBefore: '#94a3b8',
    colorAfter: '#b45309',
    action: 'Leave it damp',
    speed: 0.12,
  },
  'vinegar-soda': {
    label: 'Vinegar + baking soda',
    before: 'Vinegar and baking soda',
    after: 'Salt, water and CO₂ gas',
    chemical: true,
    reversible: false,
    signs: ['Bubbles of gas', 'Temperature drops', 'New substances formed'],
    colorBefore: '#fde68a',
    colorAfter: '#a3e635',
    action: 'Mix them',
    speed: 2.2,
  },
  'boil-water': {
    label: 'Boil water',
    before: 'Liquid water',
    after: 'Steam',
    chemical: false,
    reversible: true,
    signs: ['State changed', 'Condenses back to water'],
    colorBefore: '#38bdf8',
    colorAfter: '#e2e8f0',
    action: 'Heat it',
    speed: 0.5,
  },
}

type State = {
  process: string
  progress: number
  reversedAttempt: 'none' | 'worked' | 'failed'
  isChemical: boolean
  stage: string
}

const SCENE = { width: 720, height: 360 }

const createState = (): State => ({
  process: 'melt-ice',
  progress: 0,
  reversedAttempt: 'none',
  isChemical: false,
  stage: 'Before',
})

export const changeLab: SimulationDefinition<State> = {
  id: 'change-lab',
  title: 'Change Lab',
  summary: 'Run a change, then try to undo it. What comes back tells you which kind of change it was.',
  subjectId: 'chemistry',
  tags: ['physical change', 'chemical change', 'reversible', 'rusting', 'burning', 'melting'],

  scene: SCENE,
  hasClock: true,
  timeScale: 0.6,
  hint: 'Press Start to run the change, then use "Try to reverse it".',

  variables: [
    { key: 'process', label: 'Process', role: 'input' },
    { key: 'progress', label: 'Progress', unit: '%', role: 'state' },
    { key: 'isChemical', label: 'Chemical change?', role: 'derived' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'process',
      label: 'Choose a change',
      variant: 'chips',
      options: Object.entries(PROCESSES).map(([value, p]) => ({ value, label: p.label })),
    },
    {
      kind: 'action',
      id: 'reverse',
      label: 'Try to reverse it',
      variant: 'secondary',
      tooltip: 'Cool it, evaporate it, or attempt to get the original substance back.',
      disabled: (s) => s.progress < 0.999,
    },
    {
      kind: 'action',
      id: 'complete',
      label: 'Skip to the end',
      variant: 'secondary',
      disabled: (s) => s.progress >= 0.999,
    },
  ],

  readouts: [
    { key: 'stage', label: 'Stage' },
    { key: 'progress', label: 'Progress', unit: '%', value: (s) => Math.round(s.progress * 100), digits: 0 },
    {
      key: 'kind',
      label: 'Type of change',
      primary: true,
      value: (s) => (s.progress < 0.999 ? '—' : PROCESSES[s.process].chemical ? 'Chemical' : 'Physical'),
      note: (s) => (s.progress < 0.999 ? 'run the change first' : PROCESSES[s.process].chemical ? 'new substance formed' : 'same substance, new form'),
    },
    {
      key: 'reversal',
      label: 'Reversal',
      value: (s) => (s.reversedAttempt === 'none' ? 'not tried' : s.reversedAttempt === 'worked' ? 'came back' : 'cannot undo'),
    },
  ],

  createState,

  derive: (s) => ({
    isChemical: PROCESSES[s.process].chemical,
    stage: s.progress < 0.02 ? 'Before' : s.progress < 0.999 ? 'Changing' : 'After',
  }),

  step: (s, dt) => {
    if (s.progress >= 1) return
    // Rust creeps; vinegar and baking soda is over in a moment.
    return { progress: clamp(s.progress + dt * PROCESSES[s.process].speed, 0, 1) }
  },

  isComplete: (s) => s.progress >= 1,

  onAction: (s, id) => {
    if (id === 'complete') return { progress: 1 }
    if (id === 'reverse') {
      const process = PROCESSES[s.process]
      return process.reversible ? { reversedAttempt: 'worked', progress: 0 } : { reversedAttempt: 'failed' }
    }
  },

  onControlChange: (_s, key) => {
    if (key === 'process') return { progress: 0, reversedAttempt: 'none' }
  },

  build: (s, ctx): SceneNode[] => {
    const p = PROCESSES[s.process]
    const nodes: SceneNode[] = []
    const cx = SCENE.width / 2

    // Blend the "before" colour into the "after" colour as the change runs
    const blend = s.progress
    nodes.push(
      rect({ x: cx - 130, y: 90, w: 260, h: 170, r: 16, fill: p.colorBefore, opacity: 1 - blend }),
      rect({ x: cx - 130, y: 90, w: 260, h: 170, r: 16, fill: p.colorAfter, opacity: blend }),
      rect({ x: cx - 130, y: 90, w: 260, h: 170, r: 16, stroke: ctx.inkSoft, strokeWidth: 2 }),
      text({
        x: cx,
        y: 180,
        text: blend < 0.5 ? p.before : p.after,
        size: 15,
        weight: 700,
        fill: 'rgba(15,23,42,0.85)',
        align: 'center',
        baseline: 'middle',
      }),
    )

    // Bubbles / smoke while a chemical change runs
    if (p.chemical && blend > 0.05 && blend < 1) {
      for (let i = 0; i < 10; i++) {
        const t = (blend * 3 + i * 0.13) % 1
        nodes.push(
          circle({
            x: cx - 80 + ((i * 43) % 160),
            y: 240 - t * 150,
            r: 4 + (i % 3),
            fill: p.colorAfter,
            opacity: 0.6 * (1 - t),
          }),
        )
      }
    }

    // Progress bar
    nodes.push(
      rect({ x: cx - 130, y: 282, w: 260, h: 10, r: 5, fill: ctx.gridColor }),
      rect({ x: cx - 130, y: 282, w: 260 * blend, h: 10, r: 5, fill: ctx.accent }),
      text({
        x: cx - 130,
        y: 312,
        text: p.speed < 0.2 ? p.action + ' (this one takes days in real life)' : p.action,
        size: 12,
        fill: ctx.inkSoft,
        align: 'left',
      }),
      text({ x: cx + 130, y: 312, text: `${Math.round(blend * 100)}%`, size: 12, fill: ctx.inkSoft, align: 'right', font: 'mono' }),
    )

    // Evidence list appears as the change proceeds
    nodes.push(text({ x: 40, y: 60, text: 'What you can observe', size: 11, fill: ctx.inkSoft, align: 'left' }))
    p.signs.forEach((sign, i) => {
      const shown = blend > (i + 1) / (p.signs.length + 1)
      nodes.push(
        text({
          x: 40,
          y: 90 + i * 26,
          text: `${shown ? '●' : '○'}  ${sign}`,
          size: 12,
          fill: shown ? ctx.ink : ctx.inkSoft,
          align: 'left',
          opacity: shown ? 1 : 0.5,
        }),
      )
    })

    if (blend >= 1) {
      nodes.push(
        badge({
          x: SCENE.width - 40,
          y: 60,
          label: p.chemical ? 'CHEMICAL CHANGE' : 'PHYSICAL CHANGE',
          color: p.chemical ? '#ea580c' : '#0ea5e9',
          plate: ctx.dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.05)',
          size: 13,
          align: 'right',
        }),
      )
    }

    if (s.reversedAttempt !== 'none') {
      nodes.push(
        badge({
          x: SCENE.width - 40,
          y: 96,
          label:
            s.reversedAttempt === 'worked'
              ? 'Reversed: the original substance is back'
              : 'Cannot be reversed: the substance is gone for good',
          color: s.reversedAttempt === 'worked' ? '#16a34a' : '#ef4444',
          plate: 'transparent',
          size: 12,
          align: 'right',
        }),
      )
    }

    return nodes
  },
}
