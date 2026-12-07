import { rect, text } from '../objects/primitives'
import { createRandom } from '../physics'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Sorting Algorithms (Class 10, Computer Science).
 * The same list, three algorithms, one comparison per tick. The comparison
 * counter is the whole lesson: same answer, very different amount of work.
 */

type Algorithm = 'bubble' | 'selection' | 'insertion'

type State = {
  algorithm: Algorithm
  size: number
  arrangement: 'random' | 'nearly' | 'reversed'
  values: number[]
  i: number
  j: number
  minIndex: number
  comparisons: number
  swaps: number
  done: boolean
  accumulator: number
  compareA: number
  compareB: number
  stepDelay: number
}

const SCENE = { width: 720, height: 340 }
const PLOT = { x: 40, y: 60, w: 640, h: 210 }
const random = createRandom(99)

function buildArray(size: number, arrangement: State['arrangement']): number[] {
  const values = Array.from({ length: size }, (_, i) => i + 1)
  if (arrangement === 'reversed') return values.reverse()
  if (arrangement === 'nearly') {
    // Sorted, then a couple of neighbours swapped.
    for (let k = 0; k < Math.max(1, Math.floor(size / 8)); k++) {
      const idx = Math.floor(random() * (size - 1))
      ;[values[idx], values[idx + 1]] = [values[idx + 1], values[idx]]
    }
    return values
  }
  for (let k = values.length - 1; k > 0; k--) {
    const swapWith = Math.floor(random() * (k + 1))
    ;[values[k], values[swapWith]] = [values[swapWith], values[k]]
  }
  return values
}

const createState = (): State => ({
  algorithm: 'bubble',
  size: 16,
  arrangement: 'random',
  values: buildArray(16, 'random'),
  i: 0,
  j: 0,
  minIndex: 0,
  comparisons: 0,
  swaps: 0,
  done: false,
  accumulator: 0,
  compareA: 0,
  compareB: 1,
  stepDelay: 0.06,
})

/** Perform exactly one comparison of the chosen algorithm. */
function advance(s: State): void {
  const n = s.values.length
  if (s.done) return

  if (s.algorithm === 'bubble') {
    if (s.i >= n - 1) {
      s.done = true
      return
    }
    s.compareA = s.j
    s.compareB = s.j + 1
    s.comparisons += 1
    if (s.values[s.j] > s.values[s.j + 1]) {
      ;[s.values[s.j], s.values[s.j + 1]] = [s.values[s.j + 1], s.values[s.j]]
      s.swaps += 1
    }
    s.j += 1
    if (s.j >= n - 1 - s.i) {
      s.j = 0
      s.i += 1
      if (s.i >= n - 1) s.done = true
    }
    return
  }

  if (s.algorithm === 'selection') {
    if (s.i >= n - 1) {
      s.done = true
      return
    }
    if (s.j < n) {
      s.compareA = s.j
      s.compareB = s.minIndex
      s.comparisons += 1
      if (s.values[s.j] < s.values[s.minIndex]) s.minIndex = s.j
      s.j += 1
      return
    }
    if (s.minIndex !== s.i) {
      ;[s.values[s.i], s.values[s.minIndex]] = [s.values[s.minIndex], s.values[s.i]]
      s.swaps += 1
    }
    s.i += 1
    s.j = s.i + 1
    s.minIndex = s.i
    if (s.i >= n - 1) s.done = true
    return
  }

  // insertion
  if (s.i >= n) {
    s.done = true
    return
  }
  if (s.j > 0) {
    s.compareA = s.j
    s.compareB = s.j - 1
    s.comparisons += 1
    if (s.values[s.j - 1] > s.values[s.j]) {
      ;[s.values[s.j - 1], s.values[s.j]] = [s.values[s.j], s.values[s.j - 1]]
      s.swaps += 1
      s.j -= 1
      return
    }
  }
  s.i += 1
  s.j = s.i
  if (s.i >= n) s.done = true
}

export const sortingVisualizer: SimulationDefinition<State> = {
  id: 'sorting-visualizer',
  title: 'Sorting Algorithm Visualiser',
  summary: 'Watch three algorithms sort the same list: and count how much work each one does.',
  subjectId: 'computer-science',
  tags: ['sorting', 'algorithm', 'bubble sort', 'selection sort', 'insertion sort', 'comparisons', 'complexity'],

  scene: SCENE,
  hasClock: true,
  hint: 'Run the same list through all three algorithms and compare the comparison counts.',

  variables: [
    { key: 'algorithm', label: 'Algorithm', role: 'input' },
    { key: 'comparisons', label: 'Comparisons', role: 'state' },
    { key: 'swaps', label: 'Swaps', role: 'state' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'algorithm',
      label: 'Algorithm',
      variant: 'chips',
      options: [
        { value: 'bubble', label: 'Bubble sort' },
        { value: 'selection', label: 'Selection sort' },
        { value: 'insertion', label: 'Insertion sort' },
      ],
    },
    {
      kind: 'select',
      key: 'arrangement',
      label: 'Starting list',
      variant: 'chips',
      options: [
        { value: 'random', label: 'Shuffled' },
        { value: 'nearly', label: 'Nearly sorted' },
        { value: 'reversed', label: 'Reversed' },
      ],
      tooltip: 'Insertion sort is dramatically faster on a nearly-sorted list.',
    },
    { kind: 'slider', key: 'size', label: 'List size (n)', min: 6, max: 30, step: 1 },
    {
      kind: 'slider',
      key: 'stepDelay',
      label: 'Delay per comparison',
      min: 0.005,
      max: 0.3,
      step: 0.005,
      unit: 's',
    },
    { kind: 'action', id: 'shuffle', label: 'New list', variant: 'secondary' },
    { kind: 'action', id: 'step', label: 'One comparison', variant: 'secondary', disabled: (s) => s.done },
  ],

  readouts: [
    {
      key: 'comparisons',
      label: 'Comparisons',
      digits: 0,
      primary: true,
      note: (s) => `worst case n(n−1)/2 = ${(s.size * (s.size - 1)) / 2}`,
    },
    { key: 'swaps', label: 'Swaps', digits: 0 },
    { key: 'size', label: 'List size', digits: 0 },
    {
      key: 'status',
      label: 'Status',
      value: (s) => (s.done ? 'Sorted' : s.comparisons === 0 ? 'Ready' : 'Sorting…'),
      note: (s) => (s.done ? 'the list is in order' : `pass ${s.i + 1}`),
    },
  ],

  createState,

  step: (s, dt) => {
    if (s.done) return
    let accumulator = s.accumulator + dt
    let guard = 0
    while (accumulator >= s.stepDelay && !s.done && guard < 400) {
      advance(s)
      accumulator -= s.stepDelay
      guard += 1
    }
    return { accumulator }
  },

  isComplete: (s) => s.done,

  onAction: (s, id) => {
    if (id === 'shuffle') {
      return {
        values: buildArray(s.size, s.arrangement),
        i: 0,
        j: s.algorithm === 'selection' ? 1 : s.algorithm === 'insertion' ? 0 : 0,
        minIndex: 0,
        comparisons: 0,
        swaps: 0,
        done: false,
      }
    }
    if (id === 'step') {
      advance(s)
      return {}
    }
  },

  onControlChange: (s, key) => {
    if (key === 'algorithm' || key === 'size' || key === 'arrangement') {
      return {
        values: buildArray(s.size, s.arrangement),
        i: 0,
        j: s.algorithm === 'selection' ? 1 : 0,
        minIndex: 0,
        comparisons: 0,
        swaps: 0,
        done: false,
        accumulator: 0,
      }
    }
  },

  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const n = s.values.length
    const slot = PLOT.w / n
    const barW = Math.max(6, slot * 0.76)
    const maxValue = Math.max(...s.values)

    const sortedRegion = (index: number): boolean => {
      if (s.done) return true
      if (s.algorithm === 'bubble') return index >= n - s.i
      if (s.algorithm === 'selection') return index < s.i
      return index < s.i
    }

    // 1. Algorithmic Comparison Array Bars
    s.values.forEach((value, index) => {
      const h = (value / maxValue) * PLOT.h
      const x = PLOT.x + slot * index + (slot - barW) / 2
      const y = PLOT.y + PLOT.h - h
      const isComparing = !s.done && (index === s.compareA || index === s.compareB)
      const isMin = !s.done && index === s.minIndex && s.algorithm === 'selection'
      const isSorted = sortedRegion(index)

      const colour = s.done
        ? '#16a34a'
        : isComparing
          ? '#ef4444'
          : isMin
            ? '#f59e0b'
            : isSorted
              ? '#10b981'
              : ctx.accent

      nodes.push(
        rect({
          x,
          y,
          w: barW,
          h,
          r: 4,
          fill: colour,
          stroke: isComparing ? '#ffffff' : undefined,
          strokeWidth: isComparing ? 2 : 0,
          opacity: isComparing ? 1 : isSorted ? 0.95 : 0.82,
          glow: isComparing ? { color: '#ef4444', blur: 12 } : isSorted ? { color: '#10b981', blur: 6 } : undefined,
        }),
      )

      // Value pill tag above each bar
      if (n <= 24) {
        nodes.push(
          text({
            x: x + barW / 2,
            y: y - 6,
            text: String(value),
            size: 10,
            weight: isComparing ? 800 : 700,
            fill: isComparing ? '#ef4444' : ctx.ink,
            align: 'center',
            font: 'mono',
          }),
          text({
            x: x + barW / 2,
            y: PLOT.y + PLOT.h + 16,
            text: `[${index}]`,
            size: 9,
            fill: ctx.inkSoft,
            align: 'center',
            font: 'mono',
          }),
        )
      }
    })

    // 2. Active Pointer indicators
    if (!s.done && s.compareA >= 0 && s.compareA < n) {
      const p1X = PLOT.x + slot * s.compareA + slot / 2
      const p2X = PLOT.x + slot * Math.min(s.compareB, n - 1) + slot / 2
      nodes.push(
        text({ x: p1X, y: PLOT.y + PLOT.h + 30, text: '▲ i', size: 10, weight: 800, fill: '#ef4444', align: 'center', font: 'mono' }),
        text({ x: p2X, y: PLOT.y + PLOT.h + 30, text: '▲ j', size: 10, weight: 800, fill: '#ef4444', align: 'center', font: 'mono' }),
      )
    }

    // 3. Step-by-Step Live Narration Banner
    const valA = s.values[s.compareA]
    const valB = s.values[s.compareB]
    const stepText = s.done
      ? `✅ Sorted! Total comparisons: ${s.comparisons}, Total swaps: ${s.swaps}`
      : s.algorithm === 'bubble'
        ? `Comparing A[${s.compareA}] (${valA}) & A[${s.compareB}] (${valB}): ${valA > valB ? `${valA} > ${valB} ⟹ SWAPPING` : `${valA} ≤ ${valB} ⟹ IN ORDER`}`
        : s.algorithm === 'selection'
          ? `Scanning for minimum: Current min is A[${s.minIndex}] (${s.values[s.minIndex]}), comparing against A[${s.j}]`
          : `Inserting element into sorted prefix [0..${s.i}]`

    const complexity = s.algorithm === 'bubble'
      ? 'Time Complexity: Worst O(n²), Best O(n)'
      : s.algorithm === 'selection'
        ? 'Time Complexity: O(n²) comparisons'
        : 'Time Complexity: Worst O(n²), Best O(n)'

    nodes.push(
      rect({
        x: PLOT.x,
        y: 12,
        w: PLOT.w,
        h: 46,
        r: 8,
        fill: ctx.surface,
        stroke: s.done ? '#16a34a' : ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
      text({
        x: PLOT.x + 16,
        y: 28,
        text: stepText,
        size: 11,
        weight: 800,
        fill: s.done ? '#16a34a' : ctx.accent,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: PLOT.x + 16,
        y: 46,
        text: complexity,
        size: 10,
        fill: ctx.inkSoft,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: PLOT.x + PLOT.w - 16,
        y: 36,
        text: `Comparisons: ${s.comparisons}  |  Swaps: ${s.swaps}`,
        size: 11,
        weight: 750,
        fill: ctx.ink,
        align: 'right',
        font: 'mono',
      }),
    )

    return nodes
  },
}

