/**
 * Renders every route with react-dom/server to catch component-level crashes
 * without a browser. Run with: npm run check:render
 *
 * The browser globals the app touches during render (localStorage, matchMedia,
 * getComputedStyle) are stubbed here — effects and canvas painting do not run
 * in a server render, so this checks structure, not pixels.
 */
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'

/* ---- minimal browser stubs, installed before the app is imported ---- */
const store = new Map<string, string>()
const g = globalThis as unknown as Record<string, unknown>

g.localStorage = {
  getItem: (key: string) => store.get(key) ?? null,
  setItem: (key: string, value: string) => void store.set(key, value),
  removeItem: (key: string) => void store.delete(key),
  clear: () => store.clear(),
}

g.getComputedStyle = () => ({ getPropertyValue: () => '' })

g.document = {
  documentElement: { getAttribute: () => null, setAttribute: () => {} },
  getElementById: () => null,
  visibilityState: 'visible',
}

g.window = {
  matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
  addEventListener: () => {},
  removeEventListener: () => {},
  scrollTo: () => {},
  devicePixelRatio: 1,
  setTimeout: (fn: () => void, ms: number) => setTimeout(fn, ms),
  clearTimeout: (id: number) => clearTimeout(id),
  setInterval: (fn: () => void, ms: number) => setInterval(fn, ms),
  clearInterval: (id: number) => clearInterval(id),
  localStorage: g.localStorage,
}

const { App } = await import('../src/App')
const { topics } = await import('../src/data/topics/index')

const routes = [
  '/',
  '/classes',
  '/subjects',
  '/subjects/physics',
  '/subjects/chemistry',
  '/subjects/biology',
  '/subjects/mathematics',
  '/subjects/computer-science',
  '/simulations',
  '/revision',
  '/progress',
  '/classes/class-6',
  '/classes/class-8',
  '/classes/class-12',
  '/classes/class-6/physics',
  '/classes/class-6/chemistry',
  '/classes/class-8/physics',
  '/classes/class-9/physics',
  '/classes/class-10/physics',
  '/classes/class-10/chemistry',
  '/classes/class-10/biology',
  '/classes/class-11/mathematics',
  '/classes/class-12/computer-science',
  '/does-not-exist',
  ...topics.map((t) => `/learn/${t.classId}/${t.subjectId}/${t.id}`),
]

let failures = 0

for (const route of routes) {
  try {
    const html = renderToString(
      createElement(MemoryRouter, { initialEntries: [route] }, createElement(App)),
    )
    if (html.length < 400) {
      failures++
      console.error(`  ✗ ${route} rendered only ${html.length} characters`)
    } else {
      console.log(`  ✓ ${route.padEnd(46)} ${html.length.toLocaleString()} chars`)
    }
  } catch (error) {
    failures++
    console.error(`  ✗ ${route} threw — ${(error as Error).message}`)
  }
}

console.log(failures === 0 ? `\nALL ${routes.length} ROUTES RENDERED` : `\n${failures} ROUTE(S) FAILED`)
process.exit(failures === 0 ? 0 : 1)
