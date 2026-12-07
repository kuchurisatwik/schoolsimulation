# LabMate — learn by doing

A simulation-first learning platform for **classes 6 to 12**. Every topic opens a working
virtual lab: the student changes a variable, the scene responds immediately, and a short
explanation sits beside it.

> Home → Class → Subject → Topic → **Simulation + Topic information**

---

## Running it

```bash
npm install          # frontend
npm run backend:install   # backend (optional — the app works without it)

npm run dev          # http://localhost:5173
npm run backend      # http://localhost:4000  (optional, in a second terminal)
```

The frontend is **offline-first**. All content is bundled and progress is stored in
`localStorage`, so the app is fully usable with the backend switched off. When the backend
is running, Vite proxies `/api` to it and progress is mirrored there in the background.

### Checks

```bash
npm run typecheck      # tsc over the whole frontend
npm run smoke          # drives all 21 simulations headlessly and checks the physics
npm run check:render   # server-renders all 34 routes to catch component crashes
npm run catalogue      # prints every topic with its NCERT book, chapter and PDF link
npm run verify         # all three
npm run build          # production build
```

`npm run smoke` is the interesting one — it steps every simulation through its controls,
sliders (at both extremes), selects, toggles, actions, pointer drags and graphs, then
asserts real physics: `F = 20 N, m = 4 kg → a = 5 m/s²`, doubling the mass halves it,
friction holds a stationary block, `12 V / 24 Ω → 0.5 A`, `24 Ω ∥ 24 Ω → 12 Ω`.

---

## What is in it

| | |
|---|---|
| Classes | 6, 7, 8, 9, 10, 11, 12 |
| Subjects | **Science** and Mathematics for classes 6–10; Physics, Chemistry, Biology, Mathematics and Computer Science from class 11 — exactly how NCERT organises them |
| Topics | 22 NCERT chapters, each with full class-appropriate content, worked examples and practice questions |
| Simulations | 21, all interactive |

Every topic has a working simulation. `newtons-second-law` is deliberately **shared** by
Class 9 *How Forces Affect Motion* and Class 11 *Laws of Motion* — the same experiment,
two different explanations. That is the class-aware content model working.

---

## Where the content comes from

Source: **<https://ncert.nic.in/textbook.php>**

Read directly from that page (its class → subject → book dropdowns carry the book codes
and `0-N` chapter ranges), so these are NCERT's own numbers:

| Class | Science | Mathematics |
|---|---|---|
| 6 | Curiosity `fecu1` · 12 ch | Ganita Prakash `fegp1` · 10 ch |
| 7 | Curiosity `gecu1` · 12 ch | Ganita Prakash `gegp1` · 8 ch |
| 8 | Curiosity `hecu1` · 13 ch | Ganita Prakash `hegp1`/`hegp2` |
| 9 | **Exploration** `iesc1` · 13 ch | **Ganita Manjari** `iemh1` · 8 ch |
| 10 | Science `jesc1` · 13 ch | Mathematics `jemh1` · 14 ch |
| 11 | Physics `keph1`+`keph2` · Chemistry `kech1`+`kech2` · Biology `kebo1` | Mathematics `kemh1` · 14 ch |
| 12 | Physics `leph1`+`leph2` · Chemistry `lech1`+`lech2` · Biology `lebo1` | Maths `lemh1`+`lemh2` · CS `lecs1` · 13 ch |

Two facts from the source shape the whole app:

1. **Classes 6–10 have one combined Science book.** Physics, Chemistry and Biology only
   become separate subjects from class 11. Each Science topic still carries a
   `stream` (physics / chemistry / biology) so it keeps its colour and can be searched
   for by strand.
2. **Classes 6–9 have moved to the NCF-2023 books** — Curiosity, Exploration, Ganita
   Prakash and Ganita Manjari. Chapters have moved between classes accordingly: physical
   and chemical change is now Class 7, the particulate nature of matter Class 8, the cell
   Class 9, and sorting and searching are Class 12 Computer Science chapters.

**What was verified, and how.** Book titles, codes and chapter counts came straight out of
the NCERT page. Chapter *titles* are not published as text anywhere on the site — the
contents pages are scans or use subset-encoded fonts — so they were taken from each book's
contents page and cross-checked against NCERT's own chapter count. Every one of the 22
chapter PDF links in `data/ncert.ts` was then requested against ncert.nic.in and returned
a valid response.

`npm run catalogue` prints the whole mapping — class, subject, NCERT book, chapter number
and the official PDF URL for each topic.

---

## Architecture

Three things are kept strictly apart:

```
Educational content            Simulation logic              UI
src/data/                      src/simulation-engine/        src/pages, src/components
  what a student reads           how the experiment behaves    how it is presented
```

A topic references a simulation **by id only**. Nothing in `data/` imports a component;
nothing in `simulation-engine/simulations/` knows a topic exists.

```
src/
├── pages/                 Home · ClassSelection · SubjectSelection · TopicSelection ·
│                          Learning · SimulationLibrary · ProgressOverview · NotFound
├── components/            ClassCard · SubjectCard · TopicCard · TopicInfo · FormulaCard ·
│                          ProgressIndicator · Breadcrumb · SearchDialog · AppLayout ·
│                          NcertBadge · LabNotes · icons
├── simulation-engine/
│   ├── core/              types · runtime (clock, state, history) · emitter · format
│   ├── objects/           scene-node factories (rect, arrow, ruler, spring, …)
│   ├── controls/          ControlPanel + slider / toggle / select / number / action
│   ├── physics/           kinematics, integrator, clamp/lerp, seeded random
│   ├── rendering/         canvasRenderer · graphRenderer
│   ├── react/             useSimulation · SimulationStage · Readouts · GraphPanel ·
│   │                      TransportBar · SimulationView
│   ├── simulations/       one file per simulation (21)
│   └── registry.ts        id → definition
├── data/
│   ├── classes.ts  subjects.ts  simulations.ts  types.ts  index.ts
│   ├── ncert.ts           NCERT books, codes, chapter titles, official URLs
│   └── topics/            class6 … class12
├── services/              progressService · searchService · apiClient · useProgress
└── utils/

backend/src/
├── app.ts  server.ts
├── modules/
│   ├── catalog.ts         re-exports src/data — one source of truth, no duplication
│   ├── classes/  subjects/  topics/  content/  simulations/   (read-only)
│   └── users/  progress/                                      (read-write)
└── store/jsonStore.ts
```

### The simulation engine

A simulation is **described**, not hand-built. You declare variables, controls, readouts
and graphs as data, then supply three small pure functions:

```
createState()          fresh starting state (also used by Reset)
derive(state)          recompute derived values — runs after every change
step(state, dt)        advance simulated time by dt seconds
build(state, ctx)      turn state into drawable scene nodes
```

The engine owns everything else: the clock, play / pause / step / reset, speed control,
history recording for graphs, canvas rendering, pointer→scene coordinate mapping, the
control widgets, the readout tiles and the theme.

```
SimulationDefinition
  ├── scene         width, height, grid
  ├── variables     what exists and what it means
  ├── controls      slider | toggle | select | number | action
  ├── readouts      live values, one marked `primary`
  ├── graphs        history | function | bars
  ├── rules         derive() · step() · onAction() · onControlChange() · onPointer()
  └── build()       → SceneNode[]   (rect, circle, line, arrow, text, polygon, path, arc, group)
```

Scene coordinates are plain numbers in a virtual viewport; the renderer scales that to any
screen size and device pixel ratio, so a simulation never deals with pixels. `build()`
receives a `RenderContext` with resolved theme colours, so every scene works in light and
dark mode.

Performance: the canvas subscribes to the runtime **directly** and paints every frame,
while React readouts refresh at a throttled ~16 Hz. Animation never depends on React
re-rendering.

---

## Adding new content

**A new topic** — append one object to the right file in `src/data/topics/`. The class
page, subject page, search index, simulation library and all counts pick it up
automatically. Nothing else changes.

**A new simulation** — three steps:

1. Write `src/simulation-engine/simulations/my-sim.ts` exporting a `SimulationDefinition`.
2. Import it in `src/simulation-engine/registry.ts` and add it to the array.
3. Point a topic's `simulationId` at it.

No page, route, component or backend change is required. A minimal example:

```ts
export const springLab: SimulationDefinition<State> = {
  id: 'spring-lab',
  title: 'Hooke\'s Law',
  summary: 'Stretch the spring and watch the force grow.',
  subjectId: 'physics',
  tags: ['spring', 'force', 'extension'],
  scene: { width: 700, height: 360 },
  variables: [{ key: 'k', label: 'Spring constant', unit: 'N/m', role: 'input' }],
  controls: [{ kind: 'slider', key: 'k', label: 'Spring constant', min: 1, max: 50, step: 1 }],
  readouts: [{ key: 'force', label: 'Force', unit: 'N', primary: true }],
  createState: () => ({ k: 10, x: 0.2, force: 2 }),
  derive: (s) => ({ force: s.k * s.x }),
  build: (s, ctx) => [spring(80, 180, 80 + s.x * 400, 8, 14, ctx.accent)],
}
```

**A new subject or class** — add a row to `src/data/subjects.ts` or `src/data/classes.ts`
and give it topics. Which subjects appear for a class is derived from the topics that
exist; it is never hard-coded.

---

## Content model

Each topic carries everything the information panel needs, and nothing about how it looks:

```
id · classId · subjectId · title · description · difficulty · estimatedTime · tags
conceptId          links the same idea across classes ("force" spans Class 8, 9 and 11)
ncertChapters      chapter number(s) in the NCERT book for this class + subject
stream             physics / chemistry / biology, for a class 6-10 Science chapter
simulationId       the only link into the engine
learningObjectives · overview · keyConcepts · importantPoints · formulas · variables
examples · practiceQuestions · applications · commonMistakes · didYouKnow · keyTakeaway
```

Every topic carries **3 worked examples** (fully solved, step by step) and **4 practice
questions** with an optional hint and a hidden answer, so a student can attempt the same
topic repeatedly. Several practice questions send them back into the simulation to check
their reasoning.

`conceptId` powers the "the same idea in another class" links, so a Class 9 student can
see how the identical concept is treated in Class 11.

---

## The learning screen

```
┌──────────────────────────────────────────────┬──────────────────┐
│  simulation stage          │  what you can   │   topic          │
│  (canvas, 65%)             │  change         │   information    │
│  ─────────────────────────  │  (live controls)│   (independently │
│  transport · live values   │                 │    scrollable)   │
├────────────────────────────┴─────────────────┤   Understand ·   │
│  Notes from this lab                          │   Examples ·     │
│  worth writing down  │  my notes (saved)      │   Practice · Apply│
└───────────────────────────────────────────────┴──────────────────┘
```

- **Controls sit beside the stage**, not under it, so the student can watch what they are
  changing and what it changes at the same time. The split is driven by a container query
  on the simulation card, so it collapses to stacked when the card itself is narrow —
  independent of the page layout.
- **Fullscreen** (button in the simulation header) strips everything else away: just the
  stage, the transport, the live values and the controls, which move underneath. The
  canvas fills the screen and the scene is letterboxed to keep its proportions. `Esc`
  exits. If the browser blocks the Fullscreen API, it falls back to a full-viewport
  overlay so the feature still works.
- **Lab notes** under the simulation: on the left, the lines worth copying into a notebook
  (formula, key facts, takeaway) with a *Copy key points* button; on the right, a notes box
  saved per topic on the device.

---

## Progress

Four states — **Not started → In progress → Explored → Completed**.

Recorded per topic: interactions with the simulation, number of sessions, time spent and
last opened. Explored is reached after 8 meaningful interactions; Completed comes from the
explicit *Mark complete* button, or automatically after 24 interactions and 3 minutes.
Rapid slider dragging is debounced, so one act of experimenting counts once.

---

## Backend API

Read-only content endpoints plus two that write. Content is imported from `src/data`, so
the API and the bundled app can never disagree.

```
GET    /api/health
GET    /api/classes                     GET /api/classes/:id      GET /api/classes/:id/subjects
GET    /api/subjects                    GET /api/subjects/:id?classId=
GET    /api/topics?classId=&subjectId=&q=                         GET /api/topics/:id
GET    /api/content/:topicId            full information-panel payload
GET    /api/simulations?subjectId=      GET /api/simulations/:id
GET    /api/progress/:studentId         GET /api/progress/:studentId/summary
POST   /api/progress/:studentId         DELETE /api/progress/:studentId
GET    /api/users/:studentId            POST /api/users
```

Students are anonymous: the client generates a random id and keeps it locally. No login,
no email, no personal data.

---

## Design notes

- **No fake UI.** Every button does something or is clearly marked as not yet available.
  The simulations are real: canvas + physics, never a video or a looping animation.
- Light and dark themes, both first-class; the canvas re-samples theme colours on switch.
- Responsive: side-by-side (65 / 35) on desktop, adjusted proportions on tablet, stacked
  simulation-first on mobile, with larger slider thumbs on touch screens.
- Keyboard: `Ctrl/Cmd + K` or `/` opens search; `↑ ↓ ↵ Esc` drive it.
- Accessibility: skip link, breadcrumbs, ARIA on progress bars, tabs, sliders and the
  search dialog, visible focus rings, and `prefers-reduced-motion` respected.
#   s c h o o l s i m u l a t i o n  
 