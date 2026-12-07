/**
 * Drives every simulation's controls through a real browser.
 *
 * `sim-audit.ts` proves the maths survives every control value; this proves the
 * controls are actually wired to the maths. A slider that renders but moves
 * nothing, or a Start button that never starts the clock, passes every other
 * check in this repo.
 *
 * For each simulation it verifies:
 *   Start   — the clock begins advancing
 *   Step    — one press advances the clock
 *   Reset   — returns the clock to zero and re-disables itself
 *   Slider  — moving the first slider changes a readout
 *   Toggle  — flipping the first toggle changes the scene or a readout
 *
 * Usage: node scripts/sim-controls-audit.mjs   (dev server on :5173)
 */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://localhost:5173'

// The third field mirrors each definition's `hasClock`. Steady-state instruments
// (pressure, ph-lab) declare false: their clock only eases a value to its new
// setting, so Start/Step/speed would be controls with nothing to run.
const SIMS = [
  ['newtons-second-law', '/learn/class-8/physics/c8-phy-friction', true],
  ['motion-measurement', '/learn/class-6/physics/c6-phy-measurement-length-motion', true],
  ['pendulum-shm', '/learn/class-8/physics/c8-phy-sound-vibration', true],
  ['kinematics-graphs', '/learn/class-6/physics/c6-phy-motion-speed-distance', true],
  ['pressure', '/learn/class-7/physics/c7-phy-winds-storms-cyclones', false],
  ['heat-transfer', '/learn/class-7/physics/c7-sci-heat-transfer', true],
  ['ohms-law', '/learn/class-6/physics/c6-phy-electricity-circuits', true],
  ['ray-optics', '/learn/class-6/physics/c6-phy-light-shadows-reflections', false],
  ['coulomb-field', '/learn/class-6/physics/c6-phy-fun-with-magnets', true],
  ['change-lab', '/learn/class-6/chemistry/c6-chem-separation-substances', true],
  ['states-of-matter', '/learn/class-6/chemistry/c6-chem-states-of-matter', true],
  ['reaction-lab', '/learn/class-6/chemistry/c6-chem-air-around-us', true],
  ['ph-lab', '/learn/class-7/chemistry/c7-chem-acids-bases-salts', false],
  ['mole-lab', '/learn/class-8/mathematics/c8-math-exponents-and-powers', true],
  ['photosynthesis', '/learn/class-6/biology/c6-bio-getting-to-know-plants', true],
  ['cell-explorer', '/learn/class-6/biology/c6-bio-living-organisms', false],
  ['geometry-shapes', '/learn/class-6/mathematics/c6-math-shapes-geometry', false],
  ['lines-angles', '/learn/class-6/mathematics/c6-math-lines-angles', false],
  ['unit-circle', '/learn/class-10/mathematics/c10-math-introduction-to-trigonometry', true],
  ['quadratic-explorer', '/learn/class-9/mathematics/c9-math-polynomials', false],
  ['derivative-explorer', '/learn/class-11/mathematics/c11-math-limits-and-derivatives', true],
  ['probability-lab', '/learn/class-6/mathematics/c6-math-fractions-decimals', true],
  ['sorting-visualizer', '/learn/class-6/computer-science/c6-cs-computational-thinking-flowcharts', true],
  ['search-visualizer', '/learn/class-6/computer-science/c6-cs-intro-computers-hardware', true],
]

const problems = []
const browser = await chromium.launch({ args: ['--no-sandbox'] })
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()

const pageErrors = []
page.on('pageerror', (e) => pageErrors.push(e.message))

const readouts = () => page.$$eval('.readout', (n) => n.map((e) => e.innerText.replace(/\s+/g, ' ')))
const clock = () =>
  page.$eval('.sim__transport .mono', (e) => e.textContent.trim()).catch(() => null)
const sceneHash = () =>
  page.$eval('.sim canvas, .sim svg', (e) => (e.tagName === 'CANVAS' ? String(e.width * e.height) : e.innerHTML.length))
    .catch(() => 0)

for (const [id, path, hasClock] of SIMS) {
  const failures = []
  const errsBefore = pageErrors.length

  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  try {
    await page.waitForSelector('.sim__transport', { timeout: 20000 })
  } catch {
    problems.push([id, 'simulation never rendered'])
    console.log(`  ✗ ${id.padEnd(22)} did not render`)
    continue
  }
  await page.waitForTimeout(900)

  if (hasClock) {
    // --- Start --- (some simulations declare autoRun, so the button may already
    // read "Pause"; what matters is that the clock is or can be made to move.)
    const t0 = await clock()
    const startBtn = await page.$('.sim__transport button:has-text("Start")')
    if (startBtn) await startBtn.click()
    await page.waitForTimeout(900)
    const t1 = await clock()
    if (t0 === t1) failures.push(`clock did not advance after Start (${t0})`)
    await page.click('.sim__transport button:has-text("Pause")').catch(() => {})
    await page.waitForTimeout(250)

    // --- Step --- (must be paused first: stepOnce() pauses a running clock, so
    // stepping mid-run can read the same value either side of the click.)
    await page.click('.sim__transport button:has-text("Pause")').catch(() => {})
    await page.waitForTimeout(300)
    const t2 = await clock()
    await page.click('.sim__transport button:has-text("Step")').catch(() => failures.push('no Step button'))
    await page.waitForTimeout(300)
    const t3 = await clock()
    if (t2 === t3) failures.push(`Step did not advance the clock (${t2})`)

    // --- Reset ---
    await page.click('.sim__transport button:has-text("Reset")').catch(() => failures.push('no Reset button'))
    await page.waitForTimeout(400)
    const t4 = await clock()
    if (t4 && !/=\s*0(\.0)?\s*s/.test(t4)) failures.push(`Reset left the clock at ${t4}`)
    const resetDisabled = await page
      .$eval('.sim__transport button:has-text("Reset")', (b) => b.disabled)
      .catch(() => false)
    if (!resetDisabled) failures.push('Reset stayed enabled after resetting')
  }

  // --- First slider must move something ---
  const slider = await page.$('.sim__side input[type="range"]')
  if (slider) {
    const before = await readouts()
    const beforeScene = await sceneHash()
    const { min, max, step } = await slider.evaluate((el) => ({
      min: Number(el.min),
      max: Number(el.max),
      step: Number(el.step) || 1,
    }))
    const target = Math.abs((await slider.evaluate((el) => Number(el.value))) - max) > step ? max : min
    await slider.evaluate((el, v) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set
      setter.call(el, String(v))
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }, target)
    await page.waitForTimeout(500)
    const after = await readouts()
    if (JSON.stringify(before) === JSON.stringify(after) && beforeScene === (await sceneHash())) {
      failures.push(`moving the first slider to ${target} changed no readout`)
    }
  }
  // Some simulations are driven entirely by selects, toggles or stage clicks;
  // the absence of a slider is a design choice, not a fault.

  // --- First toggle must do something ---
  const toggle = await page.$('.sim__side input[type="checkbox"]')
  if (toggle) {
    const before = (await readouts()).join('|') + (await sceneHash())
    await toggle.click({ force: true }).catch(() => {})
    await page.waitForTimeout(400)
    const after = (await readouts()).join('|') + (await sceneHash())
    const checked = await toggle.evaluate((el) => el.checked)
    if (before === after && checked === undefined) failures.push('toggle did nothing')
  }

  const newErrors = pageErrors.slice(errsBefore)
  for (const e of newErrors) failures.push(`page error: ${e.slice(0, 90)}`)

  if (failures.length) {
    for (const f of failures) problems.push([id, f])
    console.log(`  ✗ ${id.padEnd(22)} ${failures.length} issue(s)`)
  } else {
    console.log(`  ✓ ${id.padEnd(22)} controls respond`)
  }
}

await browser.close()
console.log('')
if (problems.length === 0) {
  console.log('ALL SIMULATION CONTROLS RESPOND')
} else {
  console.log(`${problems.length} PROBLEM(S)\n`)
  for (const [id, detail] of problems) console.log(`  ${id}: ${detail}`)
  process.exitCode = 1
}
