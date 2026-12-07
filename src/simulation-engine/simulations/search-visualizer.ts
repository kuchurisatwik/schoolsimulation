import { rect, text } from '../objects/primitives'
import type { SceneNode, SimulationDefinition } from '../core/types'

/**
 * Searching Algorithms (Class 11, Computer Science).
 * Linear search versus binary search on the same sorted list. The comparison
 * counter makes O(n) versus O(log n) something you watch rather than accept.
 */

type State = {
  algorithm: 'linear' | 'binary'
  size: number
  target: number
  values: number[]
  index: number
  low: number
  high: number
  mid: number
  comparisons: number
  found: boolean
  done: boolean
  accumulator: number
  stepDelay: number
}

const SCENE = { width: 720, height: 320 }
const PLOT = { x: 40, y: 110, w: 640, h: 90 }

function buildList(size: number): number[] {
  // Sorted, with gaps, so binary search has something real to do.
  const values: number[] = []
  let current = 2
  for (let i = 0; i < size; i++) {
    values.push(current)
    current += 1 + Math.floor((i * 7919) % 5)
  }
  return values
}

const createState = (): State => {
  const values = buildList(16)
  return {
    algorithm: 'binary',
    size: 16,
    target: values[11],
    values,
    index: 0,
    low: 0,
    high: values.length - 1,
    mid: -1,
    comparisons: 0,
    found: false,
    done: false,
    accumulator: 0,
    stepDelay: 0.35,
  }
}

/** One comparison of the chosen algorithm. */
function advance(s: State): void {
  if (s.done) return

  if (s.algorithm === 'linear') {
    if (s.index >= s.values.length) {
      s.done = true
      return
    }
    s.comparisons += 1
    if (s.values[s.index] === s.target) {
      s.found = true
      s.done = true
      return
    }
    s.index += 1
    if (s.index >= s.values.length) s.done = true
    return
  }

  if (s.low > s.high) {
    s.done = true
    return
  }
  s.mid = Math.floor((s.low + s.high) / 2)
  s.comparisons += 1
  if (s.values[s.mid] === s.target) {
    s.found = true
    s.done = true
    return
  }
  if (s.values[s.mid] < s.target) s.low = s.mid + 1
  else s.high = s.mid - 1
  if (s.low > s.high) s.done = true
}

function resetSearch(s: State): Partial<State> {
  return {
    index: 0,
    low: 0,
    high: s.values.length - 1,
    mid: -1,
    comparisons: 0,
    found: false,
    done: false,
    accumulator: 0,
  }
}

export const searchVisualizer: SimulationDefinition<State> = {
  id: 'search-visualizer',
  title: 'Linear vs Binary Search',
  summary: 'Hunt for the same value both ways and count how many looks each one needs.',
  subjectId: 'computer-science',
  tags: ['search', 'binary search', 'linear search', 'algorithm', 'complexity', 'sorted', 'log n'],

  scene: SCENE,
  hasClock: true,
  hint: 'Run both algorithms on the same target: binary search barely looks at the list.',

  variables: [
    { key: 'algorithm', label: 'Algorithm', role: 'input' },
    { key: 'target', label: 'Value being searched for', role: 'input' },
    { key: 'comparisons', label: 'Comparisons', role: 'state' },
  ],

  controls: [
    {
      kind: 'select',
      key: 'algorithm',
      label: 'Algorithm',
      variant: 'chips',
      options: [
        { value: 'linear', label: 'Linear search' },
        { value: 'binary', label: 'Binary search' },
      ],
      tooltip: 'Binary search only works because the list is sorted.',
    },
    { kind: 'slider', key: 'size', label: 'List size (n)', min: 8, max: 32, step: 1 },
    {
      kind: 'slider',
      key: 'target',
      label: 'Search for value',
      min: 2,
      max: 120,
      step: 1,
      hint: 'a value not in the list shows the worst case',
    },
    { kind: 'slider', key: 'stepDelay', label: 'Delay per step', min: 0.05, max: 1, step: 0.05, unit: 's' },
    { kind: 'action', id: 'step', label: 'One comparison', variant: 'secondary', disabled: (s) => s.done },
    { kind: 'action', id: 'pick', label: 'Pick a value from the list' },
  ],

  readouts: [
    {
      key: 'comparisons',
      label: 'Comparisons',
      digits: 0,
      primary: true,
      note: (s) =>
        s.algorithm === 'binary'
          ? `binary worst case ≈ ${Math.ceil(Math.log2(s.values.length + 1))}`
          : `linear worst case = ${s.values.length}`,
    },
    { key: 'target', label: 'Looking for', digits: 0 },
    {
      key: 'range',
      label: 'Still searching',
      value: (s) =>
        s.algorithm === 'binary'
          ? s.done
            ? '—'
            : `${Math.max(0, s.high - s.low + 1)} of ${s.values.length}`
          : `${Math.max(0, s.values.length - s.index)} of ${s.values.length}`,
      note: () => 'binary halves this every step',
    },
    {
      key: 'status',
      label: 'Result',
      value: (s) => (!s.done ? 'Searching…' : s.found ? 'Found it' : 'Not in the list'),
    },
  ],

  createState,

  step: (s, dt) => {
    if (s.done) return
    let accumulator = s.accumulator + dt
    let guard = 0
    while (accumulator >= s.stepDelay && !s.done && guard < 100) {
      advance(s)
      accumulator -= s.stepDelay
      guard += 1
    }
    return { accumulator }
  },

  isComplete: (s) => s.done,

  onAction: (s, id) => {
    if (id === 'step') {
      advance(s)
      return {}
    }
    if (id === 'pick') {
      const pick = s.values[Math.floor(s.values.length / 3)]
      return { target: pick, ...resetSearch(s) }
    }
  },

  onControlChange: (s, key) => {
    if (key === 'size') {
      const values = buildList(s.size)
      return { values, ...resetSearch({ ...s, values }) }
    }
    if (key === 'algorithm' || key === 'target') return resetSearch(s)
  },


  build: (s, ctx): SceneNode[] => {
    const nodes: SceneNode[] = []
    const n = s.values.length
    const slot = PLOT.w / n
    const boxW = Math.max(8, slot * 0.82)

    // 1. Target Value Header Card
    nodes.push(
      rect({
        x: PLOT.x,
        y: 12,
        w: PLOT.w,
        h: 46,
        r: 8,
        fill: ctx.surface,
        stroke: s.found ? '#16a34a' : ctx.accent,
        strokeWidth: 1.5,
        shadow: true,
      }),
    )

    const narration = s.done
      ? s.found
        ? `🎯 TARGET ${s.target} FOUND at index [${s.mid >= 0 ? s.mid : s.index}] in ${s.comparisons} comparison${s.comparisons === 1 ? '' : 's'}!`
        : `❌ Target ${s.target} NOT FOUND after ${s.comparisons} comparisons.`
      : s.algorithm === 'binary'
        ? s.mid >= 0
          ? `Midpoint A[${s.mid}] = ${s.values[s.mid]} vs Target ${s.target} ⟹ ${s.values[s.mid] === s.target ? 'EQUAL (Found!)' : s.values[s.mid] < s.target ? 'A[mid] < Target ➔ Discard Left Half' : 'A[mid] > Target ➔ Discard Right Half'}`
          : `Binary Search: Computing mid = ⌊(${s.low} + ${s.high})/2⌋`
        : `Linear Search: Checking index [${s.index}] (A[${s.index}] = ${s.values[s.index] ?? 'end'}) against Target ${s.target}`

    nodes.push(
      text({
        x: PLOT.x + 16,
        y: 28,
        text: narration,
        size: 11,
        weight: 800,
        fill: s.found ? '#16a34a' : ctx.accent,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: PLOT.x + 16,
        y: 46,
        text: s.algorithm === 'binary'
          ? `Binary Search: Divide & Conquer · O(log₂ n) = ⌈log₂(${n})⌉ = ${Math.ceil(Math.log2(n))} max steps`
          : `Linear Scan: Sequential Search · O(n) = ${n} max steps`,
        size: 10,
        fill: ctx.inkSoft,
        align: 'left',
        font: 'mono',
      }),
      text({
        x: PLOT.x + PLOT.w - 16,
        y: 36,
        text: `Target: ${s.target}  |  Comparisons: ${s.comparisons}`,
        size: 12,
        weight: 750,
        fill: ctx.ink,
        align: 'right',
        font: 'mono',
      }),
    )

    // 2. Array Element Tiles
    s.values.forEach((value, index) => {
      const x = PLOT.x + slot * index + (slot - boxW) / 2
      const isMid = s.algorithm === 'binary' && index === s.mid
      const isLinearActive = s.algorithm === 'linear' && index === s.index
      const active = isMid || isLinearActive
      const inRange = s.algorithm === 'binary' ? index >= s.low && index <= s.high : true
      const isMatch = s.found && value === s.target && (s.algorithm === 'binary' ? index === s.mid : index === s.index)

      const colour = isMatch
        ? '#16a34a'
        : active
          ? '#ef4444'
          : inRange
            ? ctx.accent
            : ctx.dark ? '#1e293b' : '#cbd5e1'

      nodes.push(
        rect({
          x,
          y: PLOT.y,
          w: boxW,
          h: PLOT.h,
          r: 6,
          fill: colour,
          stroke: isMatch ? '#22c55e' : active ? '#ffffff' : undefined,
          strokeWidth: active ? 2.5 : 0,
          opacity: inRange || isMatch ? 1 : 0.35,
          glow: isMatch ? { color: '#16a34a', blur: 16 } : active ? { color: '#ef4444', blur: 14 } : undefined,
          shadow: active || isMatch,
        }),
        text({
          x: x + boxW / 2,
          y: PLOT.y + PLOT.h / 2 + 5,
          text: String(value),
          size: n > 20 ? 10 : 13,
          weight: 800,
          fill: inRange || active ? '#ffffff' : ctx.inkSoft,
          align: 'center',
          font: 'mono',
        }),
        text({
          x: x + boxW / 2,
          y: PLOT.y + PLOT.h + 16,
          text: `[${index}]`,
          size: 9,
          fill: inRange ? ctx.ink : ctx.inkSoft,
          align: 'center',
          font: 'mono',
        }),
      )
    })

    // 3. Low, Mid, High Pointers for Binary Search
    if (s.algorithm === 'binary' && !s.done) {
      if (s.low >= 0 && s.low < n) {
        const lowX = PLOT.x + slot * s.low + slot / 2
        nodes.push(text({ x: lowX, y: PLOT.y + PLOT.h + 34, text: '▲ low', size: 10, weight: 800, fill: '#2563eb', align: 'center', font: 'mono' }))
      }
      if (s.high >= 0 && s.high < n) {
        const highX = PLOT.x + slot * s.high + slot / 2
        nodes.push(text({ x: highX, y: PLOT.y + PLOT.h + 34, text: '▲ high', size: 10, weight: 800, fill: '#7c3aed', align: 'center', font: 'mono' }))
      }
      if (s.mid >= 0 && s.mid < n) {
        const midX = PLOT.x + slot * s.mid + slot / 2
        nodes.push(
          text({ x: midX, y: PLOT.y + PLOT.h + 48, text: '▲ MID (Examining)', size: 11, weight: 800, fill: '#ef4444', align: 'center', font: 'mono' }),
        )
      }
    } else if (!s.done && s.algorithm === 'linear') {
      const index = Math.min(s.index, n - 1)
      nodes.push(
        text({
          x: PLOT.x + slot * index + slot / 2,
          y: PLOT.y + PLOT.h + 36,
          text: '▲ Probe',
          size: 11,
          weight: 800,
          fill: '#ef4444',
          align: 'center',
          font: 'mono',
        }),
      )
    }

    return nodes
  },
}

