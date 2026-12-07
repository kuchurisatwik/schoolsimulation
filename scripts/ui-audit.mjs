/**
 * Clicks every interactive element on every major route and reports anything
 * that throws, logs an error, or does nothing at all.
 *
 * "Does nothing at all" is the interesting case: a button that renders fine and
 * handles its click without changing a single thing on the page is a dead
 * control, and typechecking will never catch one.
 *
 * Usage:  node scripts/ui-audit.mjs            (expects the dev server on :5173)
 *         BASE=http://localhost:4173 node scripts/ui-audit.mjs
 *
 * Playwright is not a project dependency; run it from a scratch install or with
 * `npx playwright`.
 */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://localhost:5173'

const ROUTES = [
  ['home', '/'],
  ['classes', '/classes'],
  ['subjects', '/classes/class-7'],
  ['topics', '/classes/class-7/physics'],
  ['learn-physics', '/learn/class-7/physics/c7-phy-motion-and-time'],
  ['learn-maths', '/learn/class-10/mathematics/c10-math-quadratic-equations'],
  ['learn-cs', '/learn/class-8/computer-science/c8-cs-bubble-sort-mechanics'],
  ['learn-bio', '/learn/class-9/biology/c9-bio-fundamental-unit-of-life'],
  ['learn-chem', '/learn/class-10/chemistry/c10-chem-acids-bases-salts'],
  ['simulations', '/simulations'],
  ['subject-hub', '/subjects'],
  ['revision', '/revision'],
  ['progress', '/progress'],
]

/** Controls we must not click: they open the print dialog or leave the page. */
const SKIP = /print|save pdf|gradebook|export|fullscreen|^exit$/i

const problems = []
const note = (route, kind, detail) => problems.push({ route, kind, detail })

const browser = await chromium.launch({ args: ['--no-sandbox'] })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

const consoleErrors = []
page.on('console', (m) => {
  // The optional analytics backend is not running in this harness.
  const t = m.text()
  if (m.type() === 'error' && !/500|Failed to load resource|net::ERR/.test(t)) consoleErrors.push(t)
})
page.on('pageerror', (e) => consoleErrors.push('PAGEERROR: ' + e.message))

/**
 * A fingerprint of what the user can currently see.
 *
 * Counting active elements is not enough: switching between two speed buttons
 * keeps the count at one, and an icon-only toggle that swaps 🔊 for 🔇 keeps the
 * text length identical. Both looked like dead controls. So this records *which*
 * elements are active and includes aria-labels and control values.
 */
const fingerprint = () =>
  page.evaluate(() => {
    const marks = [...document.querySelectorAll('[aria-selected="true"],.is-active,.is-open,.btn--primary,[open],[aria-pressed="true"]')]
      .map((n) => `${n.tagName}:${(n.getAttribute('aria-label') || n.textContent || '').trim().slice(0, 24)}`)
      .join(',')
    const labels = [...document.querySelectorAll('[aria-label]')]
      .map((n) => n.getAttribute('aria-label'))
      .join(',')
    const values = [...document.querySelectorAll('input,select,textarea')]
      .map((n) => `${n.type || ''}=${n.value}${n.checked ? ':on' : ''}`)
      .join(',')
    // Hash the text, not its length: a readout going from "2.4 s" to "2.5 s" is
    // the same number of characters, so length alone made live numeric updates
    // look like a control that did nothing.
    const text = document.body.innerText
    let hash = 0x811c9dc5
    for (let i = 0; i < text.length; i += 1) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193)
    return [
      location.pathname,
      hash >>> 0,
      document.body.querySelectorAll('*').length,
      marks,
      labels,
      values,
      document.querySelectorAll('[role="dialog"],.modal-backdrop').length,
    ].join('|')
  })

// Seed progress so status filters have a mix to work with; an empty store makes
// "Not started" and "Completed" legitimately no-op and look like dead buttons.
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' })
await page.evaluate(() => {
  const now = Date.now()
  localStorage.setItem(
    'labmate.progress.v1',
    JSON.stringify({
      updatedAt: new Date(now).toISOString(),
      topics: {
        'c7-phy-motion-and-time': { topicId: 'c7-phy-motion-and-time', status: 'completed', interactions: 30, sessions: 2, timeSpentMs: 300000, firstOpenedAt: now, lastOpenedAt: now },
        'c7-phy-electric-current-effects': { topicId: 'c7-phy-electric-current-effects', status: 'in-progress', interactions: 10, sessions: 1, timeSpentMs: 60000, firstOpenedAt: now, lastOpenedAt: now },
      },
    }),
  )
})

for (const [name, path] of ROUTES) {
  const before = consoleErrors.length
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  try {
    await page.waitForSelector('main, .page, .learn', { timeout: 15000 })
  } catch {
    note(name, 'render', 'no main content rendered')
    continue
  }
  await page.waitForTimeout(700)

  const buttons = await page.$$('button:not([disabled])')
  let dead = 0
  let checked = 0

  for (let i = 0; i < buttons.length; i += 1) {
    // Re-query: clicking can re-render and detach earlier handles.
    const fresh = await page.$$('button:not([disabled])')
    const el = fresh[i]
    if (!el) continue

    let label = ''
    try {
      label = ((await el.getAttribute('aria-label')) || (await el.innerText()) || '').trim().slice(0, 40)
      if (!(await el.isVisible())) continue
    } catch {
      continue
    }
    if (SKIP.test(label)) continue

    // A tab or filter that is already selected is *supposed* to do nothing.
    // Flagging it would bury the real dead controls in noise.
    const alreadyActive = await el.evaluate(
      (n) =>
        n.getAttribute('aria-selected') === 'true' ||
        n.classList.contains('is-active') ||
        n.classList.contains('btn--primary') ||
        n.getAttribute('aria-pressed') === 'true',
    )

    const pre = await fingerprint()
    try {
      await el.click({ timeout: 2500 })
    } catch {
      continue // covered by another element or animating; not a dead handler
    }
    await page.waitForTimeout(220)
    const post = await fingerprint()
    checked += 1

    if (pre === post && !alreadyActive) {
      dead += 1
      note(name, 'dead-control', `"${label || '(unlabelled)'}" changed nothing`)
    }

    // Close anything modal we opened so the next click is not blocked.
    const dialog = await page.$('[role="dialog"], .modal-backdrop')
    if (dialog) {
      const closer = await page.$('[aria-label*="lose" i], [aria-label*="ismiss" i], .modal-backdrop button')
      if (closer) await closer.click({ timeout: 1500 }).catch(() => {})
      else await page.keyboard.press('Escape')
      await page.waitForTimeout(200)
    }
    // Clicks may navigate (cards are links); come back if so.
    if (!page.url().endsWith(path)) {
      await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
      await page.waitForTimeout(500)
    }
  }

  const newErrors = consoleErrors.slice(before)
  for (const e of new Set(newErrors)) note(name, 'console', e.slice(0, 160))

  console.log(
    `  ${dead === 0 && newErrors.length === 0 ? '✓' : '✗'} ${name.padEnd(15)} ${String(checked).padStart(3)} controls` +
      `${dead ? `  ${dead} dead` : ''}${newErrors.length ? `  ${newErrors.length} console` : ''}`,
  )
}

await browser.close()

console.log('')
if (problems.length === 0) {
  console.log('UI AUDIT CLEAN')
} else {
  console.log(`${problems.length} PROBLEM(S)\n`)
  for (const p of problems) console.log(`  [${p.kind}] ${p.route}: ${p.detail}`)
  process.exitCode = 1
}
