import type {
  ArcNode,
  ArrowNode,
  CircleNode,
  EllipseNode,
  GroupNode,
  LineNode,
  PathNode,
  PolygonNode,
  RectNode,
  SceneNode,
  TextNode,
} from '../core/types'

/**
 * Node factories. Simulations build their scene from these instead of
 * touching the canvas, which keeps `build()` a pure state → picture function.
 */

export const rect = (o: Omit<RectNode, 'type'>): RectNode => ({ type: 'rect', ...o })
export const circle = (o: Omit<CircleNode, 'type'>): CircleNode => ({ type: 'circle', ...o })
export const ellipse = (o: Omit<EllipseNode, 'type'>): EllipseNode => ({ type: 'ellipse', ...o })
export const line = (o: Omit<LineNode, 'type'>): LineNode => ({ type: 'line', ...o })
export const arrow = (o: Omit<ArrowNode, 'type'>): ArrowNode => ({ type: 'arrow', ...o })
export const text = (o: Omit<TextNode, 'type'>): TextNode => ({ type: 'text', ...o })
export const polygon = (o: Omit<PolygonNode, 'type'>): PolygonNode => ({ type: 'polygon', ...o })
export const path = (o: Omit<PathNode, 'type'>): PathNode => ({ type: 'path', ...o })
export const arc = (o: Omit<ArcNode, 'type'>): ArcNode => ({ type: 'arc', ...o })
export const group = (children: SceneNode[], o: Omit<GroupNode, 'type' | 'children'> = {}): GroupNode => ({
  type: 'group',
  children,
  ...o,
})

/* ------------------------------------------------------- composite pieces */

/** A ground line with hatching underneath. */
export function ground(y: number, x1: number, x2: number, color: string): SceneNode[] {
  const nodes: SceneNode[] = [line({ x1, y1: y, x2, y2: y, stroke: color, strokeWidth: 2 })]
  for (let x = x1; x < x2; x += 14) {
    nodes.push(line({ x1: x, y1: y, x2: x - 8, y2: y + 9, stroke: color, strokeWidth: 1.5, opacity: 0.45 }))
  }
  return nodes
}

/** A pair of labelled axes with tick marks, drawn in scene coordinates. */
export function axes(opts: {
  x: number
  y: number
  width: number
  height: number
  color: string
  xLabel?: string
  yLabel?: string
  ticks?: number
}): SceneNode[] {
  const { x, y, width, height, color, xLabel, yLabel, ticks = 5 } = opts
  const nodes: SceneNode[] = [
    line({ x1: x, y1: y, x2: x, y2: y + height, stroke: color, strokeWidth: 1.5 }),
    line({ x1: x, y1: y + height, x2: x + width, y2: y + height, stroke: color, strokeWidth: 1.5 }),
  ]
  for (let i = 1; i <= ticks; i++) {
    const tx = x + (width * i) / ticks
    const ty = y + height - (height * i) / ticks
    nodes.push(line({ x1: tx, y1: y + height, x2: tx, y2: y + height + 4, stroke: color, strokeWidth: 1, opacity: 0.7 }))
    nodes.push(line({ x1: x - 4, y1: ty, x2: x, y2: ty, stroke: color, strokeWidth: 1, opacity: 0.7 }))
  }
  if (xLabel) {
    nodes.push(text({ x: x + width, y: y + height + 18, text: xLabel, size: 11, fill: color, align: 'right' }))
  }
  if (yLabel) {
    nodes.push(text({ x: x + 4, y: y - 6, text: yLabel, size: 11, fill: color, align: 'left' }))
  }
  return nodes
}

/** A measuring ruler with numbered gradations. */
export function ruler(opts: {
  x: number
  y: number
  length: number
  /** Scene units per unit of the displayed scale. */
  pxPerUnit: number
  step: number
  color: string
  unit?: string
}): SceneNode[] {
  const { x, y, length, pxPerUnit, step, color, unit } = opts
  const nodes: SceneNode[] = [line({ x1: x, y1: y, x2: x + length, y2: y, stroke: color, strokeWidth: 1.5 })]
  const count = Math.floor(length / (pxPerUnit * step))
  for (let i = 0; i <= count; i++) {
    const tx = x + i * step * pxPerUnit
    nodes.push(line({ x1: tx, y1: y - 6, x2: tx, y2: y, stroke: color, strokeWidth: 1.5, opacity: 0.8 }))
    nodes.push(
      text({
        x: tx,
        y: y + 14,
        text: `${i * step}${i === count && unit ? ' ' + unit : ''}`,
        size: 10,
        fill: color,
        align: 'center',
        font: 'mono',
      }),
    )
  }
  return nodes
}

/** A coil spring drawn between two points. */
export function spring(x1: number, y: number, x2: number, coils: number, amp: number, color: string): PathNode {
  const points: Array<{ x: number; y: number }> = []
  const span = x2 - x1
  const steps = coils * 8
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    points.push({ x: x1 + span * t, y: y + Math.sin(t * coils * Math.PI * 2) * amp })
  }
  return path({ points, stroke: color, strokeWidth: 2 })
}

/** A labelled value plate — handy for on-stage measurements. */
export function badge(opts: {
  x: number
  y: number
  label: string
  color: string
  plate: string
  size?: number
  align?: CanvasTextAlign
}): TextNode {
  return text({
    x: opts.x,
    y: opts.y,
    text: opts.label,
    size: opts.size ?? 12,
    weight: 700,
    fill: opts.color,
    plate: opts.plate,
    align: opts.align ?? 'center',
    baseline: 'middle',
    font: 'mono',
  })
}

/** Live Mathematical / Physical Formula Callout HUD card */
export function formulaHUD(opts: {
  x: number
  y: number
  w?: number
  h?: number
  title?: string
  headline?: string
  formula?: string
  mathExpression?: string
  subtext?: string
  values?: Array<{ label: string; value: string | number; color?: string }>
  accent?: string
  ink?: string
  surface?: string
  ctx?: { accent: string; ink: string; inkSoft: string; surface: string; dark: boolean }
}): SceneNode[] {
  const w = opts.w ?? 250
  const title = opts.title ?? opts.headline ?? 'FORMULA & DERIVATION'
  const formula = opts.formula ?? opts.mathExpression ?? ''
  const accent = opts.accent ?? opts.ctx?.accent ?? '#38bdf8'
  const ink = opts.ink ?? opts.ctx?.ink ?? '#f8fafc'
  const inkSoft = opts.ctx?.inkSoft ?? '#94a3b8'
  const surface = opts.surface ?? opts.ctx?.surface ?? (opts.ctx?.dark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.95)')

  const valuesCount = opts.values?.length ?? 0
  const autoH = valuesCount > 0 ? 55 + valuesCount * 22 : opts.subtext ? 68 : 52
  const h = opts.h ?? autoH

  const nodes: SceneNode[] = [
    rect({
      x: opts.x,
      y: opts.y,
      w,
      h,
      r: 10,
      fill: surface,
      stroke: accent,
      strokeWidth: 1.5,
      shadow: true,
    }),
    text({
      x: opts.x + 12,
      y: opts.y + 16,
      text: title.toUpperCase(),
      size: 9.5,
      weight: 800,
      fill: accent,
      align: 'left',
      font: 'sans',
    }),
    text({
      x: opts.x + 12,
      y: opts.y + 36,
      text: formula,
      size: 11.5,
      weight: 700,
      fill: ink,
      align: 'left',
      font: 'mono',
    }),
  ]

  if (opts.values && opts.values.length > 0) {
    opts.values.forEach((v, idx) => {
      const vy = opts.y + 58 + idx * 22
      nodes.push(
        text({
          x: opts.x + 12,
          y: vy,
          text: v.label,
          size: 9.5,
          weight: 600,
          fill: inkSoft,
          align: 'left',
        }),
        text({
          x: opts.x + w - 12,
          y: vy,
          text: String(v.value),
          size: 10.5,
          weight: 700,
          fill: v.color ?? accent,
          align: 'right',
          font: 'mono',
        }),
      )
    })
  } else if (opts.subtext) {
    nodes.push(
      text({
        x: opts.x + 12,
        y: opts.y + 54,
        text: opts.subtext,
        size: 10,
        fill: accent,
        align: 'left',
        font: 'sans',
      }),
    )
  }

  return nodes
}

/** Rich vector arrow with floating formula/magnitude label */
export function forceVectorHUD(opts: {
  x: number
  y: number
  dx: number
  dy: number
  label: string
  valueStr?: string
  color: string
  strokeWidth?: number
}): SceneNode[] {
  const len = Math.hypot(opts.dx, opts.dy)
  if (len < 2) return []
  const nodes: SceneNode[] = [
    arrow({
      x1: opts.x,
      y1: opts.y,
      x2: opts.x + opts.dx,
      y2: opts.y + opts.dy,
      stroke: opts.color,
      strokeWidth: opts.strokeWidth ?? 3.5,
      head: Math.min(14, Math.max(8, len * 0.25)),
    }),
  ]
  const midX = opts.x + opts.dx * 0.55
  const midY = opts.y + opts.dy * 0.55 - 10
  nodes.push(
    text({
      x: midX,
      y: midY,
      text: opts.valueStr ? `${opts.label} = ${opts.valueStr}` : opts.label,
      size: 11,
      weight: 750,
      fill: opts.color,
      plate: 'rgba(15, 23, 42, 0.85)',
      align: 'center',
      font: 'mono',
    }),
  )
  return nodes
}

