/**
 * Deep audit of every registered simulation.
 *
 * The smoke test proves each simulation runs from its default state. This one
 * sweeps every control across its full declared range — including the extremes
 * a student will absolutely reach by dragging a slider to its end — and checks
 * that nothing produces NaN, Infinity, or a runaway value.
 *
 * Run with: npx tsx scripts/sim-audit.ts
 */
import { listSimulations } from '../src/simulation-engine/registry'
import { SimulationRuntime } from '../src/simulation-engine/core/runtime'
import type { AnySimulationDefinition, RenderContext, SimState } from '../src/simulation-engine/core/types'

const ctx: RenderContext = {
  dark: false,
  accent: '#4f46e5',
  ink: '#101426',
  inkSoft: '#808aa6',
  surface: '#ffffff',
  gridColor: '#e4e8f1',
}

interface Issue {
  sim: string
  control: string
  value: string
  detail: string
}

/**
 * State keys that are allowed to be non-finite, with the reason.
 *
 * Non-finite is normally a bug, but sometimes it is the mathematically correct
 * answer and suppressing it would be the real error. Anything not listed here
 * still fails the audit, so a new blow-up is caught.
 */
const ALLOWED_NON_FINITE: Record<string, Set<string>> = {
  // tan θ is genuinely undefined at 90° and 270°.
  'unit-circle': new Set(['state.tan']),
  // Rays leaving parallel form no image, so the image distance is at infinity.
  'ray-optics': new Set(['state.imageDistance', 'state.magnification', 'state.imageHeight']),
}

const allowed = (sim: string, key: string) => ALLOWED_NON_FINITE[sim]?.has(key) ?? false

const issues: Issue[] = []
const note = (sim: string, control: string, value: string, detail: string) =>
  issues.push({ sim, control, value, detail })

/** Values a student can actually select for one control. */
function sweepValues(control: Record<string, unknown>): unknown[] {
  switch (control.kind) {
    case 'slider':
    case 'number': {
      const min = control.min as number
      const max = control.max as number
      const step = (control.step as number) || 1
      const out = new Set<number>([min, max])
      // Interior samples plus the neighbours of zero, where division bites.
      for (let i = 0; i <= 8; i += 1) out.add(min + ((max - min) * i) / 8)
      if (min < 0 && max > 0) {
        out.add(0)
        out.add(step)
        out.add(-step)
      }
      return [...out].map((v) => Math.round(v / step) * step)
    }
    case 'toggle':
      return [true, false]
    case 'select':
      return (control.options as Array<{ value: string }>).map((o) => o.value)
    default:
      return []
  }
}

/** Every number reachable from a state object, one level into nested arrays. */
function numbersIn(value: unknown, path: string, out: Array<[string, number]>, depth = 0): void {
  if (depth > 3) return
  if (typeof value === 'number') {
    out.push([path, value])
  } else if (Array.isArray(value)) {
    value.slice(0, 40).forEach((v, i) => numbersIn(v, `${path}[${i}]`, out, depth + 1))
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) numbersIn(v, `${path}.${k}`, out, depth + 1)
  }
}

function auditRun(def: AnySimulationDefinition, label: string, value: string) {
  const runtime = new SimulationRuntime(def as AnySimulationDefinition)
  const applied = runtime.getState()

  // Readouts must resolve to something displayable.
  for (const readout of def.readouts) {
    const raw = readout.value ? readout.value(applied as never) : (applied as SimState)[readout.key]
    if (raw === undefined || raw === null) {
      note(def.id, label, value, `readout "${readout.key}" is ${String(raw)}`)
    } else if (typeof raw === 'number' && !Number.isFinite(raw)) {
      note(def.id, label, value, `readout "${readout.key}" is ${raw}`)
    }
  }

  // Run 300 steps — long enough for an instability to blow up.
  for (let i = 0; i < 300; i += 1) {
    runtime.stepOnce(1 / 30)
    if (i % 60 !== 0) continue
    const nums: Array<[string, number]> = []
    numbersIn(runtime.getState(), 'state', nums)
    for (const [key, n] of nums) {
      if (allowed(def.id, key)) continue
      if (Number.isNaN(n)) {
        note(def.id, label, value, `${key} became NaN after ${i} steps`)
        return
      }
      if (!Number.isFinite(n)) {
        note(def.id, label, value, `${key} became ${n} after ${i} steps`)
        return
      }
      // Some simulations legitimately hold enormous numbers — a mole is
      // 6.022e23 particles. Only flag a value that is absurd even by those
      // standards, which catches a genuine numerical blow-up.
      if (Math.abs(n) > 1e30) {
        note(def.id, label, value, `${key} ran away to ${n.toExponential(2)} after ${i} steps`)
        return
      }
    }
  }

  // The scene must still be drawable at the end of the run.
  try {
    const nodes = def.build(runtime.getState() as never, ctx)
    if (!Array.isArray(nodes) || nodes.length === 0) {
      note(def.id, label, value, 'build() returned no nodes after running')
    }
    const nums: Array<[string, number]> = []
    numbersIn(nodes, 'scene', nums)
    for (const [key, n] of nums) {
      if (!Number.isFinite(n)) {
        note(def.id, label, value, `scene coordinate ${key} is ${n}`)
        break
      }
    }
  } catch (error) {
    note(def.id, label, value, `build() threw: ${(error as Error).message}`)
  }
}

console.log('--- Sweeping every control of every simulation ---\n')

for (const def of listSimulations()) {
  const before = issues.length

  // Default state first.
  auditRun(def, '(defaults)', '—')

  for (const control of def.controls) {
    if (control.kind === 'action') continue
    const key = (control as { key: string }).key
    for (const value of sweepValues(control as unknown as Record<string, unknown>)) {
      const runtime = new SimulationRuntime(def as AnySimulationDefinition)
      try {
        runtime.setValue(key, value)
      } catch (error) {
        note(def.id, key, String(value), `setControl threw: ${(error as Error).message}`)
        continue
      }
      // Re-run the full audit from the mutated state.
      for (let i = 0; i < 300; i += 1) runtime.stepOnce(1 / 30)
      const nums: Array<[string, number]> = []
      numbersIn(runtime.getState(), 'state', nums)
      for (const [k, n] of nums) {
        if (allowed(def.id, k)) continue
        if (!Number.isFinite(n) || Math.abs(n) > 1e30) {
          note(def.id, key, String(value), `${k} = ${n}`)
          break
        }
      }
      try {
        const nodes = def.build(runtime.getState() as never, ctx)
        const sceneNums: Array<[string, number]> = []
        numbersIn(nodes, 'scene', sceneNums)
        for (const [k, n] of sceneNums) {
          if (!Number.isFinite(n)) {
            note(def.id, key, String(value), `scene ${k} = ${n}`)
            break
          }
        }
      } catch (error) {
        note(def.id, key, String(value), `build() threw: ${(error as Error).message}`)
      }
    }
  }

  const found = issues.length - before
  console.log(`${found === 0 ? '  ✓' : '  ✗'} ${def.id.padEnd(24)} ${found === 0 ? 'clean' : `${found} issue(s)`}`)
}

console.log('')
if (issues.length === 0) {
  console.log('NO ISSUES FOUND')
} else {
  console.log(`${issues.length} ISSUE(S)\n`)
  for (const issue of issues) {
    console.log(`  ${issue.sim} — ${issue.control} = ${issue.value}`)
    console.log(`      ${issue.detail}`)
  }
  process.exitCode = 1
}
