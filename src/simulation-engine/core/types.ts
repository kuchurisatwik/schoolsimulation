/**
 * Simulation engine — public types.
 *
 * A simulation is *described*, not hand-built: you declare variables,
 * controls, readouts and graphs as data, and supply three small pure
 * functions — `derive` (recompute), `step` (advance time) and `build`
 * (turn state into drawable nodes). The engine owns everything else:
 * the clock, play/pause/reset, history recording, rendering and the UI.
 *
 * Scene coordinates are plain numbers in a virtual viewport of
 * `scene.width × scene.height`, with y increasing downwards (canvas
 * convention). The renderer scales that viewport to whatever size the
 * screen gives it, so simulations never deal with pixels or DPR.
 */

import type { SubjectId } from '../../data/types'

/* ------------------------------------------------------------------ state */

export type SimState = Record<string, unknown>

export type RunStatus = 'idle' | 'running' | 'paused'

/* -------------------------------------------------------------- variables */

export interface VariableDef {
  key: string
  label: string
  unit?: string
  /** input = student controls it, derived = computed, state = engine-owned. */
  role: 'input' | 'derived' | 'state'
  description?: string
}

/* ---------------------------------------------------------------- controls */

interface ControlBase {
  label: string
  /** Small helper line under the control. */
  hint?: string
  /** Longer explanation shown in a tooltip on the label. */
  tooltip?: string
}

export interface SliderControl<S> extends ControlBase {
  kind: 'slider'
  key: keyof S & string
  min: number
  max: number
  step: number
  unit?: string
  /** Override the value chip next to the label. */
  format?: (value: number, state: S) => string
  disabled?: (state: S) => boolean
}

export interface ToggleControl<S> extends ControlBase {
  kind: 'toggle'
  key: keyof S & string
  disabled?: (state: S) => boolean
}

export interface SelectOption {
  value: string
  label: string
  /** Optional colour dot, e.g. for choosing a material or chemical. */
  swatch?: string
}

export interface SelectControl<S> extends ControlBase {
  kind: 'select'
  key: keyof S & string
  options: SelectOption[]
  /** Render as a row of chips instead of a dropdown. */
  variant?: 'dropdown' | 'chips'
  disabled?: (state: S) => boolean
}

export interface NumberControl<S> extends ControlBase {
  kind: 'number'
  key: keyof S & string
  min: number
  max: number
  step: number
  unit?: string
  disabled?: (state: S) => boolean
}

export interface ActionControl<S> extends ControlBase {
  kind: 'action'
  /** Delivered to `onAction(state, id)`. */
  id: string
  variant?: 'primary' | 'secondary'
  icon?: string
  disabled?: (state: S) => boolean
}

export type ControlDef<S> =
  | SliderControl<S>
  | ToggleControl<S>
  | SelectControl<S>
  | NumberControl<S>
  | ActionControl<S>

/* ---------------------------------------------------------------- readouts */

export interface ReadoutDef<S> {
  key: string
  label: string
  unit?: string
  /** Decimal places; ignored when `value` returns a string. */
  digits?: number
  /** Highlighted as the headline result of the experiment. */
  primary?: boolean
  tooltip?: string
  /** Defaults to reading `state[key]`. */
  value?: (state: S) => number | string
  /** Small line under the number, e.g. "= 24 ÷ 3". */
  note?: (state: S) => string | undefined
}

/* ------------------------------------------------------------------ graphs */

export interface SeriesDef<S> {
  key: string
  label: string
  color: string
  /** For `function` graphs: compute the whole curve from current state. */
  points?: (state: S) => Array<{ x: number; y: number }>
}

export interface BarDef {
  label: string
  value: number
  color?: string
  /** Optional reference marker drawn as a dashed line on the bar. */
  target?: number
}

export interface GraphDef<S> {
  id: string
  title: string
  xLabel: string
  yLabel: string
  /**
   * `history`  — plots recorded samples over time (needs `sample`)
   * `function` — plots curves computed live from state
   * `bars`     — categorical bars computed live from state
   */
  mode: 'history' | 'function' | 'bars'
  series?: Array<SeriesDef<S>>
  /** history mode: which sample field is the x axis. Defaults to `t`. */
  xKey?: string
  /** Fixed axis ranges; omit for auto-scaling. */
  xRange?: [number, number]
  yRange?: [number, number]
  /** bars mode. */
  bars?: (state: S) => BarDef[]
  height?: number
}

/** One recorded moment of the simulation, used by `history` graphs. */
export interface Sample {
  t: number
  [key: string]: number
}

/* ------------------------------------------------------------ scene nodes */

interface NodeBase {
  fill?: string
  stroke?: string
  strokeWidth?: number
  opacity?: number
  /** Dash pattern in scene units. */
  dash?: number[]
  /** Rotation in degrees about the node's own anchor. */
  rotate?: number
  shadow?: boolean
  /** Glowing halo effect for lasers, bulbs, flames, charges, and active elements. */
  glow?: { color: string; blur: number }
}

export interface RectNode extends NodeBase {
  type: 'rect'
  x: number
  y: number
  w: number
  h: number
  /** Corner radius. */
  r?: number
  /** Rotation anchor; defaults to the rect centre. */
  anchor?: { x: number; y: number }
}

export interface CircleNode extends NodeBase {
  type: 'circle'
  x: number
  y: number
  r: number
}

export interface EllipseNode extends NodeBase {
  type: 'ellipse'
  x: number
  y: number
  rx: number
  ry: number
}

export interface LineNode extends NodeBase {
  type: 'line'
  x1: number
  y1: number
  x2: number
  y2: number
  cap?: CanvasLineCap
}

export interface ArrowNode extends NodeBase {
  type: 'arrow'
  x1: number
  y1: number
  x2: number
  y2: number
  /** Arrow head size in scene units. */
  head?: number
  label?: string
  labelColor?: string
  /** Draw a second head at the start (double-headed). */
  double?: boolean
}

export interface TextNode extends NodeBase {
  type: 'text'
  x: number
  y: number
  text: string
  size?: number
  weight?: number | string
  align?: CanvasTextAlign
  baseline?: CanvasTextBaseline
  font?: 'sans' | 'mono' | 'math'
  /** Draw a rounded plate behind the text for legibility. */
  plate?: string
}

export interface PolygonNode extends NodeBase {
  type: 'polygon'
  points: Array<{ x: number; y: number }>
  close?: boolean
}

export interface PathNode extends NodeBase {
  type: 'path'
  points: Array<{ x: number; y: number }>
  /** Smooth the polyline with quadratic joins. */
  smooth?: boolean
  cap?: CanvasLineCap
}

export interface ArcNode extends NodeBase {
  type: 'arc'
  x: number
  y: number
  r: number
  /** Degrees, measured clockwise from the positive x-axis (canvas y-down). */
  start: number
  end: number
  /** Close the wedge back to the centre. */
  sector?: boolean
}

export interface GroupNode extends NodeBase {
  type: 'group'
  children: SceneNode[]
  /** Translate every child. */
  dx?: number
  dy?: number
}

export type SceneNode =
  | RectNode
  | CircleNode
  | EllipseNode
  | LineNode
  | ArrowNode
  | TextNode
  | PolygonNode
  | PathNode
  | ArcNode
  | GroupNode

/* ------------------------------------------------------------------ scene */

export interface SceneDef {
  width: number
  height: number
  /** Background fill; omit to use the themed stage colour. */
  background?: string
  /** Grid spacing in scene units; omit for no grid. */
  grid?: number
}

/** Theme information handed to `build`, so scenes work in light and dark. */
export interface RenderContext {
  dark: boolean
  /** Subject accent, already resolved to a concrete colour. */
  accent: string
  /** Neutral ink colour that reads on the current background. */
  ink: string
  inkSoft: string
  /** Surface colour used for plates and panels. */
  surface: string
  gridColor: string
}

/* ------------------------------------------------------- pointer handling */

export interface PointerInfo {
  /** Position in scene coordinates. */
  x: number
  y: number
  phase: 'down' | 'move' | 'up'
  /** True while the pointer is pressed. */
  down: boolean
}

export interface SimPreset<S = SimState> {
  id: string
  label: string
  description: string
  badge?: string
  state: Partial<S>
}

export interface SimConceptGuide {
  concept: string
  whatToObserve: string[]
  keyFormula?: string
  formulaExplanation?: string
  steps: Array<{ title: string; action: string; outcome: string }>
  misconceptions?: Array<{ misconception: string; truth: string }>
  realWorldConnection?: string
}

export interface SimExplanation {
  headline: string
  detail: string
  mathHighlight?: string
}

/* ------------------------------------------------------------- definition */

export interface SimulationDefinition<S extends SimState> {
  id: string
  title: string
  summary: string
  subjectId: SubjectId
  tags: string[]

  scene: SceneDef
  /** Fixed aspect stage height as a fraction of width; defaults from scene. */
  variables: VariableDef[]
  controls: Array<ControlDef<S>>
  readouts: Array<ReadoutDef<S>>
  graphs?: Array<GraphDef<S>>

  /** Curated 1-click presets for immediate concept discovery. */
  presets?: Array<SimPreset<S>>

  /** Comprehensive student guide & NCERT walkthrough. */
  guide?: SimConceptGuide

  /** Live dynamic explanation generated from current state. */
  explain?: (state: S) => SimExplanation

  /** Fresh starting state. Called again on reset. */
  createState: () => S

  /**
   * Recompute derived values. Runs after every control change, after every
   * step, and once at start-up. Must be pure.
   */
  derive?: (state: S) => Partial<S> | void

  /**
   * Advance the simulation by `dt` seconds. Return a patch, or mutate arrays
   * inside the state in place and return nothing.
   */
  step?: (state: S, dt: number) => Partial<S> | void

  /** Handle an `action` control press. */
  onAction?: (state: S, actionId: string) => Partial<S> | void

  /** React to a control change, e.g. to clear results when inputs change. */
  onControlChange?: (state: S, key: string, value: unknown) => Partial<S> | void

  /** Optional direct manipulation on the stage (drag a charge, a point…). */
  onPointer?: (state: S, pointer: PointerInfo) => Partial<S> | void

  /** Build the drawable scene for the current state. */
  build: (state: S, ctx: RenderContext) => SceneNode[]

  /** Record a data point for `history` graphs. Omit to record nothing. */
  sample?: (state: S, t: number) => Sample | undefined

  /** True when the experiment has reached a natural end (stops the clock). */
  isComplete?: (state: S) => boolean

  /** One-line prompt shown over the stage, e.g. "Drag the slider…". */
  hint?: string | ((state: S) => string)

  /** Whether the transport bar (play / pause / step) is meaningful here. */
  hasClock?: boolean

  /**
   * Start the clock as soon as the simulation appears and keep it running.
   *
   * For scenes that should always look alive — cytoplasm streaming inside a
   * cell, a shape morphing as you add sides, a candle flame flickering — even
   * though the student is not "running an experiment" with a start button.
   */
  autoRun?: boolean

  /** Seconds of simulated time per real second at 1× speed. Defaults to 1. */
  timeScale?: number

  /** Maximum recorded samples before the oldest are dropped. */
  maxSamples?: number
}

/**
 * Registry-friendly, state-erased definition.
 *
 * `any` is deliberate: a `SimulationDefinition<PressureState>` cannot be
 * assigned to `SimulationDefinition<SimState>` because its callbacks are
 * contravariant in the state type. Erasing here keeps the registry
 * heterogeneous while each simulation stays fully typed internally.
 */
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export type AnySimulationDefinition = SimulationDefinition<any>
