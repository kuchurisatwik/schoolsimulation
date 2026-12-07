import type { GraphDef, RenderContext, Sample, SimState } from '../core/types'

interface Bounds {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

function niceNumber(value: number): string {
  const abs = Math.abs(value)
  if (abs === 0) return '0'
  if (abs >= 1000) return value.toFixed(0)
  if (abs >= 100) return value.toFixed(0)
  if (abs >= 10) return value.toFixed(1)
  if (abs >= 1) return value.toFixed(1)
  return value.toFixed(2)
}

function padBounds(b: Bounds): Bounds {
  const padY = (b.maxY - b.minY) * 0.12 || 1
  const padX = (b.maxX - b.minX) * 0.02 || 1
  return {
    minX: b.minX - padX * 0,
    maxX: b.maxX + padX,
    minY: b.minY - padY,
    maxY: b.maxY + padY,
  }
}

/**
 * Draws one graph. Supports three modes:
 *  - `history`  : recorded samples over time
 *  - `function` : curves computed live from the current state
 *  - `bars`     : categorical bars computed live from the current state
 */
export function renderGraph<S extends SimState>(
  canvas: HTMLCanvasElement,
  def: GraphDef<S>,
  state: S,
  samples: Sample[],
  rc: RenderContext,
): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth || 480
  const h = def.height ?? 180
  const pw = Math.round(w * dpr)
  const ph = Math.round(h * dpr)
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw
    canvas.height = ph
    canvas.style.height = `${h}px`
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const padLeft = 44
  const padRight = 12
  const padTop = 12
  const padBottom = 26
  const plotW = Math.max(10, w - padLeft - padRight)
  const plotH = Math.max(10, h - padTop - padBottom)

  const axisColor = rc.gridColor
  const labelColor = rc.inkSoft
  const labelFont = "500 10px 'Inter', system-ui, sans-serif"

  /* ------------------------------------------------------------- bars */
  if (def.mode === 'bars') {
    const bars = def.bars?.(state) ?? []
    const maxV = Math.max(1, ...bars.map((b) => Math.max(b.value, b.target ?? 0)))
    const slot = plotW / Math.max(1, bars.length)
    const barW = Math.min(slot * 0.68, 46)

    ctx.strokeStyle = axisColor
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(padLeft, padTop + plotH)
    ctx.lineTo(padLeft + plotW, padTop + plotH)
    ctx.stroke()

    bars.forEach((bar, i) => {
      const cx = padLeft + slot * (i + 0.5)
      const bh = (bar.value / maxV) * plotH
      ctx.fillStyle = bar.color ?? rc.accent
      const y = padTop + plotH - bh
      ctx.beginPath()
      const r = Math.min(4, barW / 2, bh)
      ctx.moveTo(cx - barW / 2, padTop + plotH)
      ctx.lineTo(cx - barW / 2, y + r)
      ctx.quadraticCurveTo(cx - barW / 2, y, cx - barW / 2 + r, y)
      ctx.lineTo(cx + barW / 2 - r, y)
      ctx.quadraticCurveTo(cx + barW / 2, y, cx + barW / 2, y + r)
      ctx.lineTo(cx + barW / 2, padTop + plotH)
      ctx.closePath()
      ctx.fill()

      if (bar.target !== undefined) {
        const ty = padTop + plotH - (bar.target / maxV) * plotH
        ctx.save()
        ctx.setLineDash([4, 3])
        ctx.strokeStyle = rc.inkSoft
        ctx.beginPath()
        ctx.moveTo(cx - barW / 2 - 4, ty)
        ctx.lineTo(cx + barW / 2 + 4, ty)
        ctx.stroke()
        ctx.restore()
      }

      ctx.fillStyle = labelColor
      ctx.font = labelFont
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      ctx.fillText(bar.label, cx, padTop + plotH + 6)
    })

    ctx.fillStyle = labelColor
    ctx.font = labelFont
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(niceNumber(maxV), padLeft - 6, padTop)
    ctx.fillText('0', padLeft - 6, padTop + plotH)
    return
  }

  /* ------------------------------------------------- gather series data */
  const xKey = def.xKey ?? 't'
  const curves: Array<{ color: string; points: Array<{ x: number; y: number }> }> = []

  if (def.mode === 'history') {
    for (const series of def.series ?? []) {
      const points = samples
        .map((s) => ({ x: s[xKey] ?? 0, y: s[series.key] }))
        .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y)) as Array<{ x: number; y: number }>
      curves.push({ color: series.color, points })
    }
  } else {
    for (const series of def.series ?? []) {
      const points = (series.points?.(state) ?? []).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
      curves.push({ color: series.color, points })
    }
  }

  let bounds: Bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity }
  for (const curve of curves) {
    for (const p of curve.points) {
      bounds.minX = Math.min(bounds.minX, p.x)
      bounds.maxX = Math.max(bounds.maxX, p.x)
      bounds.minY = Math.min(bounds.minY, p.y)
      bounds.maxY = Math.max(bounds.maxY, p.y)
    }
  }
  if (!Number.isFinite(bounds.minX)) bounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 }
  bounds = padBounds(bounds)
  if (def.xRange) {
    bounds.minX = def.xRange[0]
    bounds.maxX = def.xRange[1]
  }
  if (def.yRange) {
    bounds.minY = def.yRange[0]
    bounds.maxY = def.yRange[1]
  }
  if (bounds.maxX - bounds.minX < 1e-9) bounds.maxX = bounds.minX + 1
  if (bounds.maxY - bounds.minY < 1e-9) bounds.maxY = bounds.minY + 1

  const sx = (x: number) => padLeft + ((x - bounds.minX) / (bounds.maxX - bounds.minX)) * plotW
  const sy = (y: number) => padTop + plotH - ((y - bounds.minY) / (bounds.maxY - bounds.minY)) * plotH

  /* ------------------------------------------------------------ chrome */
  ctx.strokeStyle = axisColor
  ctx.lineWidth = 1
  ctx.font = labelFont
  ctx.fillStyle = labelColor

  const yTicks = 4
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let i = 0; i <= yTicks; i++) {
    const value = bounds.minY + ((bounds.maxY - bounds.minY) * i) / yTicks
    const y = sy(value)
    ctx.globalAlpha = 0.5
    ctx.beginPath()
    ctx.moveTo(padLeft, y)
    ctx.lineTo(padLeft + plotW, y)
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.fillText(niceNumber(value), padLeft - 6, y)
  }

  const xTicks = 4
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (let i = 0; i <= xTicks; i++) {
    const value = bounds.minX + ((bounds.maxX - bounds.minX) * i) / xTicks
    ctx.fillText(niceNumber(value), sx(value), padTop + plotH + 6)
  }

  // Zero line, when it falls inside the plot.
  if (bounds.minY < 0 && bounds.maxY > 0) {
    ctx.save()
    ctx.strokeStyle = rc.inkSoft
    ctx.globalAlpha = 0.6
    ctx.beginPath()
    ctx.moveTo(padLeft, sy(0))
    ctx.lineTo(padLeft + plotW, sy(0))
    ctx.stroke()
    ctx.restore()
  }

  /* ------------------------------------------------------------ curves */
  ctx.save()
  ctx.beginPath()
  ctx.rect(padLeft, padTop, plotW, plotH)
  ctx.clip()
  for (const curve of curves) {
    if (curve.points.length < 2) {
      if (curve.points.length === 1) {
        ctx.fillStyle = curve.color
        ctx.beginPath()
        ctx.arc(sx(curve.points[0].x), sy(curve.points[0].y), 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
      continue
    }
    ctx.beginPath()
    ctx.lineWidth = 2
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.strokeStyle = curve.color
    ctx.moveTo(sx(curve.points[0].x), sy(curve.points[0].y))
    for (let i = 1; i < curve.points.length; i++) {
      ctx.lineTo(sx(curve.points[i].x), sy(curve.points[i].y))
    }
    ctx.stroke()

    // Head marker on the live end of a recorded trace.
    if (def.mode === 'history') {
      const last = curve.points[curve.points.length - 1]
      ctx.fillStyle = curve.color
      ctx.beginPath()
      ctx.arc(sx(last.x), sy(last.y), 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  ctx.restore()

  ctx.strokeStyle = axisColor
  ctx.beginPath()
  ctx.moveTo(padLeft, padTop)
  ctx.lineTo(padLeft, padTop + plotH)
  ctx.lineTo(padLeft + plotW, padTop + plotH)
  ctx.stroke()

  ctx.fillStyle = labelColor
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText(def.xLabel, padLeft + plotW, h - 2)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText(def.yLabel, 4, 2)
}
