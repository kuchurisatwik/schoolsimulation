/**
 * Headless smoke test for the simulation engine + every registered simulation.
 * Run with: npm run smoke
 */
import { listSimulations, getSimulation } from '../src/simulation-engine/registry'
import { SimulationRuntime } from '../src/simulation-engine/core/runtime'
import type { RenderContext } from '../src/simulation-engine/core/types'
import { topics } from '../src/data/topics/index'

const ctx: RenderContext = {
  dark: false,
  accent: '#4f46e5',
  ink: '#101426',
  inkSoft: '#808aa6',
  surface: '#ffffff',
  gridColor: '#e4e8f1',
}

let failures = 0
const fail = (msg: string) => {
  failures++
  console.error('  ✗ ' + msg)
}

console.log('--- 1. Every simulation builds, derives, steps and reads out ---')
for (const def of listSimulations()) {
  try {
    const runtime = new SimulationRuntime(def)

    // control keys must exist in state
    for (const control of def.controls) {
      if (control.kind === 'action') continue
      if (!(control.key in runtime.getState())) {
        fail(`${def.id}: control "${control.key}" has no matching state key`)
      }
    }

    // scene builds
    const nodes = def.build(runtime.getState(), ctx)
    if (!Array.isArray(nodes) || nodes.length === 0) fail(`${def.id}: build() returned no nodes`)
    for (const n of nodes) {
      if (!n || typeof (n as { type?: string }).type !== 'string') fail(`${def.id}: produced a node with no type`)
    }

    // readouts resolve
    for (const readout of def.readouts) {
      const value = readout.value ? readout.value(runtime.getState()) : runtime.getState()[readout.key]
      if (value === undefined) fail(`${def.id}: readout "${readout.key}" is undefined`)
      readout.note?.(runtime.getState())
    }

    // 60 simulated steps
    for (let i = 0; i < 60; i++) runtime.stepOnce(1 / 30)

    // graphs render their data source
    for (const graph of def.graphs ?? []) {
      if (graph.mode === 'bars') {
        const bars = graph.bars?.(runtime.getState()) ?? []
        for (const bar of bars) if (!Number.isFinite(bar.value)) fail(`${def.id}: bar "${bar.label}" is not finite`)
      } else {
        for (const series of graph.series ?? []) {
          const points = series.points?.(runtime.getState())
          if (points) {
            for (const p of points) {
              if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) {
                fail(`${def.id}: graph "${graph.id}" series "${series.key}" produced a non-finite point`)
                break
              }
            }
          }
        }
      }
    }

    // actions run
    for (const control of def.controls) {
      if (control.kind === 'action') runtime.dispatch(control.id)
    }

    // sliders drive without error, at both ends of their range
    for (const control of def.controls) {
      if (control.kind === 'slider') {
        runtime.setValue(control.key, control.min)
        def.build(runtime.getState(), ctx)
        runtime.setValue(control.key, control.max)
        def.build(runtime.getState(), ctx)
      }
      if (control.kind === 'select') {
        for (const option of control.options) {
          runtime.setValue(control.key, option.value)
          def.build(runtime.getState(), ctx)
        }
      }
      if (control.kind === 'toggle') {
        runtime.setValue(control.key, !runtime.getState()[control.key])
        def.build(runtime.getState(), ctx)
      }
    }

    // pointer handling, where supported
    if (def.onPointer) {
      runtime.pointer({ x: def.scene.width / 2, y: def.scene.height / 2, phase: 'down', down: true })
      runtime.pointer({ x: def.scene.width / 3, y: def.scene.height / 3, phase: 'move', down: true })
      runtime.pointer({ x: def.scene.width / 3, y: def.scene.height / 3, phase: 'up', down: false })
      def.build(runtime.getState(), ctx)
    }

    runtime.reset()
    console.log(`  ✓ ${def.id.padEnd(24)} ${def.controls.length} controls · ${def.readouts.length} readouts · ${(def.graphs ?? []).length} graphs`)
  } catch (error) {
    fail(`${def.id}: threw — ${(error as Error).message}\n${(error as Error).stack}`)
  }
}

console.log('\n--- 2. Newton second law physics is actually F = m a ---')
{
  const def = getSimulation('newtons-second-law')!
  const runtime = new SimulationRuntime(def)
  runtime.setValue('friction', 0)
  runtime.setValue('force', 20)
  runtime.setValue('mass', 4)
  const a1 = (runtime.getState() as Record<string, number>).acceleration
  console.log(`  F=20 N, m=4 kg  → a = ${a1} m/s²  (expected 5)`)
  if (Math.abs(a1 - 5) > 1e-9) fail('acceleration is not F/m')

  runtime.setValue('mass', 8)
  const a2 = (runtime.getState() as Record<string, number>).acceleration
  console.log(`  doubling the mass → a = ${a2} m/s²  (expected 2.5)`)
  if (Math.abs(a2 - 2.5) > 1e-9) fail('doubling mass did not halve acceleration')

  runtime.setValue('force', 40)
  const a3 = (runtime.getState() as Record<string, number>).acceleration
  console.log(`  doubling the force → a = ${a3} m/s²  (expected 5)`)
  if (Math.abs(a3 - 5) > 1e-9) fail('doubling force did not double acceleration')

  // friction should be able to hold the block still
  runtime.reset()
  runtime.setValue('friction', 0.6)
  runtime.setValue('mass', 10)
  runtime.setValue('force', 10)
  const held = runtime.getState() as Record<string, number>
  console.log(`  μ=0.6, m=10 kg, F=10 N → net = ${held.netForce.toFixed(2)} N, a = ${held.acceleration.toFixed(2)} m/s²`)
  if (held.acceleration !== 0) fail('friction failed to hold a stationary block')

  // integrate for 2 s at a = 5 and check v ≈ a·t
  runtime.reset()
  runtime.setValue('friction', 0)
  runtime.setValue('force', 20)
  runtime.setValue('mass', 4)
  const dt = 1 / 240
  for (let i = 0; i < 480; i++) runtime.stepOnce(dt)
  const moved = runtime.getState() as Record<string, number>
  console.log(`  after 2 s → v = ${moved.velocity.toFixed(2)} m/s (expected ≈10), s = ${moved.position.toFixed(2)} m (expected ≈10, track ends at 10)`)
  if (Math.abs(moved.velocity - 10) > 0.15) fail('velocity did not follow v = at')
}

console.log('\n--- 3. Ohm law + reuse checks ---')
{
  const def = getSimulation('ohms-law')!
  const runtime = new SimulationRuntime(def)
  runtime.setValue('voltage', 12)
  runtime.setValue('r1', 24)
  const s = runtime.getState() as Record<string, number>
  console.log(`  V=12, R=24 → I = ${s.current} A (expected 0.5), P = ${s.power} W (expected 6)`)
  if (Math.abs(s.current - 0.5) > 1e-9) fail('Ohm law current wrong')

  runtime.setValue('useSecond', true)
  runtime.setValue('r2', 24)
  runtime.setValue('wiring', 'parallel')
  const p = runtime.getState() as Record<string, number>
  console.log(`  24 Ω ∥ 24 Ω → R = ${p.totalR} Ω (expected 12)`)
  if (Math.abs(p.totalR - 12) > 1e-9) fail('parallel resistance wrong')
}

console.log('\n--- 4. Content ↔ simulation wiring ---')
{
  const missing = topics.filter((t) => t.simulationId && !getSimulation(t.simulationId))
  if (missing.length) fail(`topics point at unknown simulations: ${missing.map((t) => t.simulationId).join(', ')}`)
  const withSim = topics.filter((t) => t.simulationId).length
  console.log(`  ${withSim}/${topics.length} topics have a working simulation`)

  const shared = new Map<string, string[]>()
  for (const t of topics) {
    if (!t.simulationId) continue
    shared.set(t.simulationId, [...(shared.get(t.simulationId) ?? []), t.id])
  }
  for (const [simId, list] of shared) {
    if (list.length > 1) console.log(`  reused: ${simId} → ${list.join(', ')}`)
  }
}

console.log('\n--- 5. Simulations behave like living, physical systems ---')
{
  const run = (id: string, setup: Record<string, unknown>, seconds: number) => {
    const def = getSimulation(id)!
    const runtime = new SimulationRuntime(def)
    for (const [key, value] of Object.entries(setup)) runtime.setValue(key, value)
    const steps = Math.round(seconds / (1 / 30))
    for (let i = 0; i < steps; i++) runtime.stepOnce(1 / 30)
    return runtime.getState() as Record<string, never> as Record<string, number | boolean | string>
  }

  // A plant with light but no water should wilt, then die and rot.
  const starved = run('photosynthesis', { water: 0, light: 80, co2: 60, temperature: 25 }, 40)
  console.log(
    `  no water, plenty of light → health ${Number(starved.health).toFixed(0)}%, dead=${starved.dead}, rot=${Number(
      starved.rot,
    ).toFixed(2)}, wilt=${Number(starved.wilt).toFixed(2)}`,
  )
  if (!starved.dead) fail('a plant with no water survived 40 s')
  if (Number(starved.rot) <= 0) fail('the dead plant never started to rot')

  // The same plant, looked after, should stay healthy.
  const cared = run('photosynthesis', { water: 85, light: 70, co2: 70, temperature: 26 }, 40)
  console.log(`  well watered and lit → health ${Number(cared.health).toFixed(0)}%, dead=${cared.dead}`)
  if (cared.dead) fail('a well-tended plant died')
  if (Number(cared.health) < 90) fail('a well-tended plant lost health')

  // Darkness starves it more slowly than drought does.
  const dark = run('photosynthesis', { water: 85, light: 0, co2: 60, temperature: 25 }, 20)
  console.log(`  watered but in the dark, 20 s → health ${Number(dark.health).toFixed(0)}%`)
  if (Number(dark.health) >= 100) fail('darkness caused no harm at all')
  if (Number(dark.health) < Number(starved.health)) fail('darkness killed faster than drought')

  // Too much current for too long destroys the resistor.
  const overloaded = run('ohms-law', { voltage: 24, r1: 1 }, 20)
  console.log(`  24 V across 1 Ω → ${Number(overloaded.temperature).toFixed(0)} °C, burnt=${overloaded.burnt}`)
  if (!overloaded.burnt) fail('the resistor survived 24 V across 1 Ω')
  if (Number(overloaded.current) !== 0) fail('current still flows through a burnt-out resistor')

  // A modest load should not burn out.
  const safe = run('ohms-law', { voltage: 6, r1: 60 }, 20)
  console.log(`  6 V across 60 Ω → ${Number(safe.temperature).toFixed(0)} °C, burnt=${safe.burnt}`)
  if (safe.burnt) fail('a 0.6 W load burnt out the resistor')

  // Unlike charges left free should actually come together.
  const attracting = run('coulomb-field', { q1: 8, q2: -8, freeToMove: true }, 6)
  console.log(`  +8 µC and −8 µC released → separation ${Number(attracting.distance).toFixed(2)} m`)
  if (Number(attracting.distance) >= 1.3) fail('opposite charges did not move towards each other')

  // Like charges should fly apart instead.
  const repelling = run('coulomb-field', { q1: 8, q2: 8, freeToMove: true }, 4)
  console.log(`  +8 µC and +8 µC released → separation ${Number(repelling.distance).toFixed(2)} m`)
  if (Number(repelling.distance) <= 1.3) fail('like charges did not move apart')

  // The exothermic reaction should warm its own flask while it runs, then the
  // flask should cool again once the reactant is used up.
  {
    const def = getSimulation('reaction-lab')!
    const runtime = new SimulationRuntime(def)
    runtime.setValue('concentration', 2.5)
    runtime.setValue('temperature', 40)
    let peak = 40
    for (let i = 0; i < 300; i++) {
      runtime.stepOnce(1 / 30)
      peak = Math.max(peak, Number((runtime.getState() as Record<string, number>).temperature))
    }
    const end = runtime.getState() as Record<string, number>
    console.log(`  reaction running → peaked at ${peak.toFixed(0)} °C, cooled back to ${end.temperature.toFixed(0)} °C`)
    if (peak <= 41) fail('the exothermic reaction released no heat')
    if (end.temperature >= peak) fail('the flask never cooled after the reaction finished')
  }
}

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
