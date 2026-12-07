import { badge, circle, rect, text } from '../objects/primitives'
import { createRandom } from '../physics'
import type { BarDef, SceneNode, SimulationDefinition } from '../core/types'

/**
 * Probability (Class 12).
 * Roll dice thousands of times and watch the experimental bars settle onto the
 * theoretical values — the law of large numbers, produced rather than stated.
 */

type State = {
  dice: 'one' | 'two'
  focus: number
  autoRoll: boolean
  counts: number[]
  trials: number
  lastRoll: number[]
  experimental: number
  theoretical: number
  accumulator: number
}

const SCENE = { width: 700, height: 320 }
const roll = createRandom(1337)

function outcomes(dice: State['dice']): number[] {
  return dice === 'one' ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
}

function theoreticalProbability(dice: State['dice'], value: number): number {
  if (dice === 'one') return 1 / 6
  const ways = 6 - Math.abs(value - 7)
  return Math.max(0, ways) / 36
}

function emptyCounts(dice: State['dice']): number[] {
  return outcomes(dice).map(() => 0)
}

const createState = (): State => ({
  dice: 'two',
  focus: 7,
  autoRoll: true,
  counts: emptyCounts('two'),
  trials: 0,
  lastRoll: [3, 4],
  experimental: 0,
  theoretical: 6 / 36,
  accumulator: 0,
})

function doRolls(s: State, times: number): Partial<State> {
  const counts = [...s.counts]
  const list = outcomes(s.dice)
  let last = s.lastRoll
  for (let i = 0; i < times; i++) {
    const d1 = Math.floor(roll() * 6) + 1
    const d2 = s.dice === 'two' ? Math.floor(roll() * 6) + 1 : 0
    const total = s.dice === 'two' ? d1 + d2 : d1
    const index = list.indexOf(total)
    if (index >= 0) counts[index] += 1
    last = s.dice === 'two' ? [d1, d2] : [d1]
  }
  const trials = s.trials + times
  const focusIndex = list.indexOf(s.focus)
  return {
    counts,
    trials,
    lastRoll: last,
    experimental: focusIndex >= 0 && trials > 0 ? counts[focusIndex] / trials : 0,
  }
}

export const probabilityLab: SimulationDefinition<State> = {
  id: 'probability-lab',
  title: 'Dice Probability Lab',
  summary: 'Roll once, or ten thousand times, and watch experiment close in on theory.',
  subjectId: 'mathematics',
  tags: ['probability', 'dice', 'random', 'experiment', 'law of large numbers', 'distribution'],

  scene: SCENE,
  hasClock: true,
  hint: 'Press Start to roll continuously: watch the bars settle onto the dashed lines.',

  variables: [
    { key: 'dice', label: 'Number of dice', role: 'input' },
    { key: 'trials', label: 'Trials', role: 'state' },
    { key: 'experimental', label: 'Experimental probability', role: 'derived' },
    { key: 'theoretical', label: 'Theoretical probability', role: 'derived' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'dice',
      label: 'How many dice',
      variant: 'chips',
      options: [
        { value: 'one', label: 'One die' },
        { value: 'two', label: 'Two dice' },
      ],
    },
    {
      kind: 'slider',
      key: 'focus',
      label: 'Outcome to track',
      min: 1,
      max: 12,
      step: 1,
      tooltip: 'The bar and the probabilities below follow this outcome.',
    },
    { kind: 'action', id: 'roll-1', label: 'Roll once', variant: 'primary' },
    { kind: 'action', id: 'roll-100', label: 'Roll 100 times' },
    { kind: 'action', id: 'roll-1000', label: 'Roll 1000 times' },
    { kind: 'action', id: 'clear', label: 'Clear results' },
  ],

  readouts: [
    { key: 'trials', label: 'Trials', digits: 0 },
    {
      key: 'experimental',
      label: 'Experimental P',
      digits: 4,
      primary: true,
      note: (s) => {
        const index = outcomes(s.dice).indexOf(s.focus)
        return index >= 0 ? `${s.counts[index]} ÷ ${s.trials || 1}` : 'not possible'
      },
    },
    {
      key: 'theoretical',
      label: 'Theoretical P',
      digits: 4,
      note: (s) =>
        s.dice === 'one'
          ? '1 out of 6'
          : `${Math.max(0, 6 - Math.abs(s.focus - 7))} ways out of 36`,
    },
    {
      key: 'gap',
      label: 'Difference',
      value: (s) => Math.abs(s.experimental - s.theoretical).toFixed(4),
      note: () => 'shrinks as trials grow',
    },
  ],

  graphs: [
    {
      id: 'distribution',
      title: 'How often each outcome came up (dashed = theory)',
      xLabel: 'outcome',
      yLabel: 'count',
      mode: 'bars',
      height: 190,
      bars: (s: State): BarDef[] =>
        outcomes(s.dice).map((value, i) => ({
          label: String(value),
          value: s.counts[i],
          color: value === s.focus ? '#7c3aed' : '#c4b5fd',
          target: theoreticalProbability(s.dice, value) * s.trials,
        })),
    },
  ],

  createState,

  derive: (s) => {
    const list = outcomes(s.dice)
    const index = list.indexOf(s.focus)
    return {
      theoretical: theoreticalProbability(s.dice, s.focus),
      experimental: index >= 0 && s.trials > 0 ? s.counts[index] / s.trials : 0,
    }
  },

  step: (s, dt) => {
    if (!s.autoRoll) return
    // Roll in bursts so the graph fills at a watchable speed.
    const accumulator = s.accumulator + dt
    if (accumulator < 0.05) return { accumulator }
    return { accumulator: 0, ...doRolls(s, 12) }
  },

  onAction: (s, id) => {
    if (id === 'roll-1') return doRolls(s, 1)
    if (id === 'roll-100') return doRolls(s, 100)
    if (id === 'roll-1000') return doRolls(s, 1000)
    if (id === 'clear') return { counts: emptyCounts(s.dice), trials: 0, experimental: 0 }
  },

  onControlChange: (s, key) => {
    if (key === 'dice') {
      return {
        counts: emptyCounts(s.dice),
        trials: 0,
        experimental: 0,
        focus: s.dice === 'one' ? 6 : 7,
        lastRoll: s.dice === 'one' ? [3] : [3, 4],
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []

    // The dice themselves
    const pips: Record<number, Array<[number, number]>> = {
      1: [[0.5, 0.5]],
      2: [
        [0.28, 0.28],
        [0.72, 0.72],
      ],
      3: [
        [0.26, 0.26],
        [0.5, 0.5],
        [0.74, 0.74],
      ],
      4: [
        [0.28, 0.28],
        [0.72, 0.28],
        [0.28, 0.72],
        [0.72, 0.72],
      ],
      5: [
        [0.27, 0.27],
        [0.73, 0.27],
        [0.5, 0.5],
        [0.27, 0.73],
        [0.73, 0.73],
      ],
      6: [
        [0.28, 0.24],
        [0.72, 0.24],
        [0.28, 0.5],
        [0.72, 0.5],
        [0.28, 0.76],
        [0.72, 0.76],
      ],
    }

    const size = 92
    const startX = s.lastRoll.length === 2 ? 90 : 150
    s.lastRoll.forEach((face, i) => {
      const x = startX + i * (size + 26)
      const y = 90
      nodes.push(rect({ x, y, w: size, h: size, r: 16, fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 2, shadow: true }))
      for (const [px, py] of pips[face] ?? []) {
        nodes.push(circle({ x: x + px * size, y: y + py * size, r: 8, fill: '#1e293b' }))
      }
    })

    nodes.push(
      text({
        x: startX,
        y: 216,
        text: s.lastRoll.length === 2 ? `sum = ${s.lastRoll[0] + s.lastRoll[1]}` : `rolled ${s.lastRoll[0]}`,
        size: 14,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
    )

    // Comparison panel
    const px = 400
    nodes.push(
      text({ x: px, y: 78, text: `Tracking outcome ${s.focus}`, size: 12, fill: ctx.inkSoft, align: 'left' }),
      text({ x: px, y: 112, text: 'Experimental', size: 11, fill: ctx.inkSoft, align: 'left' }),
      text({
        x: px,
        y: 140,
        text: s.trials ? s.experimental.toFixed(4) : '—',
        size: 22,
        weight: 800,
        fill: ctx.accent,
        align: 'left',
        font: 'mono',
      }),
      text({ x: px + 150, y: 112, text: 'Theoretical', size: 11, fill: ctx.inkSoft, align: 'left' }),
      text({
        x: px + 150,
        y: 140,
        text: s.theoretical.toFixed(4),
        size: 22,
        weight: 800,
        fill: '#16a34a',
        align: 'left',
        font: 'mono',
      }),
    )

    // Convergence bar: how close experiment is to theory
    const closeness = s.trials ? Math.max(0, 1 - Math.abs(s.experimental - s.theoretical) / Math.max(s.theoretical, 0.02)) : 0
    nodes.push(
      text({ x: px, y: 190, text: 'How close they are', size: 11, fill: ctx.inkSoft, align: 'left' }),
      rect({ x: px, y: 202, w: 240, h: 14, r: 7, fill: ctx.gridColor }),
      rect({ x: px, y: 202, w: 240 * closeness, h: 14, r: 7, fill: '#16a34a' }),
      text({
        x: px,
        y: 244,
        text: `${s.trials.toLocaleString()} trials`,
        size: 13,
        fill: ctx.ink,
        align: 'left',
        font: 'mono',
      }),
    )

    nodes.push(
      badge({
        x: SCENE.width / 2,
        y: 32,
        label:
          s.trials < 30
            ? 'Roll more: a handful of trials tells you very little'
            : s.trials < 500
              ? 'Getting closer: keep rolling'
              : 'Experiment has settled onto the theory',
        color: s.trials < 30 ? '#ef4444' : s.trials < 500 ? '#f59e0b' : '#16a34a',
        plate: ctx.dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)',
        size: 12,
      }),
    )

    return nodes
  },
}
