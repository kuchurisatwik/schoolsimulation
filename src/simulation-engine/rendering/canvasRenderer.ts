import type { RenderContext, SceneDef, SceneNode, TextNode } from '../core/types'

const FONTS = {
  sans: "600 {size}px 'Inter', 'Segoe UI', system-ui, sans-serif",
  mono: "600 {size}px 'JetBrains Mono', ui-monospace, Consolas, monospace",
  math: "600 {size}px 'Cambria Math', Georgia, serif",
}

function fontFor(node: TextNode): string {
  const size = node.size ?? 12
  const template = FONTS[node.font ?? 'sans']
  const weight = node.weight ?? 600
  return template.replace('{size}', String(size)).replace(/^\d+|^600/, String(weight))
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function applyStroke(ctx: CanvasRenderingContext2D, node: SceneNode): void {
  ctx.lineWidth = node.strokeWidth ?? 2
  ctx.setLineDash(node.dash ?? [])
  if (node.stroke) {
    ctx.strokeStyle = node.stroke
    ctx.stroke()
  }
  ctx.setLineDash([])
}

function fillIf(ctx: CanvasRenderingContext2D, node: SceneNode): void {
  if (node.fill) {
    ctx.fillStyle = node.fill
    ctx.fill()
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  tipX: number,
  tipY: number,
  angle: number,
  size: number,
  color: string,
): void {
  ctx.beginPath()
  ctx.moveTo(tipX, tipY)
  ctx.lineTo(tipX - size * Math.cos(angle - Math.PI / 7), tipY - size * Math.sin(angle - Math.PI / 7))
  ctx.lineTo(tipX - size * Math.cos(angle + Math.PI / 7), tipY - size * Math.sin(angle + Math.PI / 7))
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
}

function drawNode(ctx: CanvasRenderingContext2D, node: SceneNode): void {
  ctx.save()
  if (node.glow) {
    ctx.shadowColor = node.glow.color
    ctx.shadowBlur = node.glow.blur
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0
  } else if (node.shadow) {
    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetY = 3
  }

  switch (node.type) {
    case 'rect': {
      const cx = node.anchor?.x ?? node.x + node.w / 2
      const cy = node.anchor?.y ?? node.y + node.h / 2
      if (node.rotate) {
        ctx.translate(cx, cy)
        ctx.rotate((node.rotate * Math.PI) / 180)
        ctx.translate(-cx, -cy)
      }
      roundRect(ctx, node.x, node.y, node.w, node.h, node.r ?? 0)
      fillIf(ctx, node)
      applyStroke(ctx, node)
      break
    }
    case 'circle': {
      ctx.beginPath()
      ctx.arc(node.x, node.y, Math.max(0, node.r), 0, Math.PI * 2)
      fillIf(ctx, node)
      applyStroke(ctx, node)
      break
    }
    case 'ellipse': {
      ctx.beginPath()
      ctx.ellipse(node.x, node.y, Math.max(0, node.rx), Math.max(0, node.ry), 0, 0, Math.PI * 2)
      fillIf(ctx, node)
      applyStroke(ctx, node)
      break
    }
    case 'line': {
      ctx.beginPath()
      ctx.lineCap = node.cap ?? 'round'
      ctx.moveTo(node.x1, node.y1)
      ctx.lineTo(node.x2, node.y2)
      applyStroke(ctx, node)
      break
    }
    case 'arrow': {
      const color = node.stroke ?? node.fill ?? '#000'
      const dx = node.x2 - node.x1
      const dy = node.y2 - node.y1
      const len = Math.hypot(dx, dy)
      const head = node.head ?? Math.min(12, Math.max(6, len * 0.22))
      const angle = Math.atan2(dy, dx)
      if (len > 0.5) {
        // Stop the shaft short so the head sits cleanly on the tip.
        const shaftEnd = Math.max(0, len - head * 0.7)
        ctx.beginPath()
        ctx.lineCap = 'round'
        ctx.moveTo(node.x1 + (node.double ? (head * 0.7 * dx) / len : 0), node.y1 + (node.double ? (head * 0.7 * dy) / len : 0))
        ctx.lineTo(node.x1 + (shaftEnd * dx) / len, node.y1 + (shaftEnd * dy) / len)
        ctx.lineWidth = node.strokeWidth ?? 3
        ctx.strokeStyle = color
        ctx.setLineDash(node.dash ?? [])
        ctx.stroke()
        ctx.setLineDash([])
        drawArrowHead(ctx, node.x2, node.y2, angle, head, color)
        if (node.double) drawArrowHead(ctx, node.x1, node.y1, angle + Math.PI, head, color)
      }
      if (node.label) {
        ctx.font = FONTS.mono.replace('{size}', '11').replace('600', '700')
        ctx.textAlign = 'center'
        ctx.textBaseline = 'bottom'
        ctx.fillStyle = node.labelColor ?? color
        const mx = (node.x1 + node.x2) / 2
        const my = (node.y1 + node.y2) / 2
        ctx.fillText(node.label, mx, my - 8)
      }
      break
    }
    case 'polygon': {
      if (node.points.length) {
        ctx.beginPath()
        ctx.moveTo(node.points[0].x, node.points[0].y)
        for (let i = 1; i < node.points.length; i++) ctx.lineTo(node.points[i].x, node.points[i].y)
        if (node.close !== false) ctx.closePath()
        fillIf(ctx, node)
        applyStroke(ctx, node)
      }
      break
    }
    case 'path': {
      const pts = node.points
      if (pts.length > 1) {
        ctx.beginPath()
        ctx.lineCap = node.cap ?? 'round'
        ctx.lineJoin = 'round'
        ctx.moveTo(pts[0].x, pts[0].y)
        if (node.smooth) {
          for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i].x + pts[i + 1].x) / 2
            const my = (pts[i].y + pts[i + 1].y) / 2
            ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my)
          }
          ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y)
        } else {
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
        }
        if (node.fill) {
          ctx.fillStyle = node.fill
          ctx.fill()
        }
        applyStroke(ctx, node)
      }
      break
    }
    case 'arc': {
      ctx.beginPath()
      const start = (node.start * Math.PI) / 180
      const end = (node.end * Math.PI) / 180
      if (node.sector) ctx.moveTo(node.x, node.y)
      ctx.arc(node.x, node.y, Math.max(0, node.r), start, end)
      if (node.sector) ctx.closePath()
      fillIf(ctx, node)
      applyStroke(ctx, node)
      break
    }
    case 'text': {
      ctx.font = fontFor(node)
      ctx.textAlign = node.align ?? 'left'
      ctx.textBaseline = node.baseline ?? 'alphabetic'
      if (node.rotate) {
        ctx.translate(node.x, node.y)
        ctx.rotate((node.rotate * Math.PI) / 180)
        ctx.translate(-node.x, -node.y)
      }
      if (node.plate) {
        const metrics = ctx.measureText(node.text)
        const size = node.size ?? 12
        const padX = 6
        const padY = 4
        const w = metrics.width + padX * 2
        const h = size + padY * 2
        let px = node.x - padX
        if ((node.align ?? 'left') === 'center') px = node.x - w / 2
        if (node.align === 'right') px = node.x - w + padX
        let py = node.y - h / 2
        if ((node.baseline ?? 'alphabetic') === 'alphabetic') py = node.y - size - padY + 2
        if (node.baseline === 'top') py = node.y - padY
        ctx.save()
        ctx.shadowColor = 'transparent'
        roundRect(ctx, px, py, w, h, 6)
        ctx.fillStyle = node.plate
        ctx.fill()
        ctx.restore()
      }
      ctx.fillStyle = node.fill ?? '#000'
      ctx.fillText(node.text, node.x, node.y)
      break
    }
    case 'group': {
      ctx.translate(node.dx ?? 0, node.dy ?? 0)
      if (node.rotate) ctx.rotate((node.rotate * Math.PI) / 180)
      for (const child of node.children) drawNode(ctx, child)
      break
    }
  }

  ctx.restore()
}

/**
 * Paint a whole scene. The caller sizes the canvas; this sets up the
 * scene-unit transform, clears, draws the optional grid, then the nodes.
 */
/**
 * Fits the scene inside the canvas box, preserving the scene's aspect ratio
 * and centring any leftover space. Fullscreen mode caps the height, so the
 * box is not always the scene's shape.
 */
function fitTransform(canvas: HTMLCanvasElement, scene: SceneDef) {
  const cssWidth = canvas.clientWidth || scene.width
  const cssHeight = canvas.clientHeight || (cssWidth * scene.height) / scene.width
  const scale = Math.min(cssWidth / scene.width, cssHeight / scene.height)
  return {
    cssWidth,
    cssHeight,
    scale,
    offsetX: (cssWidth - scene.width * scale) / 2,
    offsetY: (cssHeight - scene.height * scale) / 2,
  }
}

export function renderScene(
  canvas: HTMLCanvasElement,
  nodes: SceneNode[],
  scene: SceneDef,
  renderCtx: RenderContext,
): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const { cssWidth, cssHeight, scale, offsetX, offsetY } = fitTransform(canvas, scene)
  const pixelWidth = Math.round(cssWidth * dpr)
  const pixelHeight = Math.round(cssHeight * dpr)

  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth
    canvas.height = pixelHeight
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, cssWidth, cssHeight)
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, offsetX * dpr, offsetY * dpr)

  if (scene.background) {
    ctx.fillStyle = scene.background
    ctx.fillRect(0, 0, scene.width, scene.height)
  }

  if (scene.grid) {
    ctx.save()
    ctx.strokeStyle = renderCtx.gridColor
    ctx.lineWidth = 1
    ctx.globalAlpha = 0.5
    ctx.beginPath()
    for (let x = 0; x <= scene.width; x += scene.grid) {
      ctx.moveTo(x, 0)
      ctx.lineTo(x, scene.height)
    }
    for (let y = 0; y <= scene.height; y += scene.grid) {
      ctx.moveTo(0, y)
      ctx.lineTo(scene.width, y)
    }
    ctx.stroke()
    ctx.restore()
  }

  for (const node of nodes) drawNode(ctx, node)
}

/** Convert a DOM pointer event into scene coordinates, undoing the fit transform. */
export function toSceneCoords(canvas: HTMLCanvasElement, clientX: number, clientY: number, scene: SceneDef) {
  const rect = canvas.getBoundingClientRect()
  const scale = Math.min(rect.width / scene.width, rect.height / scene.height) || 1
  const offsetX = (rect.width - scene.width * scale) / 2
  const offsetY = (rect.height - scene.height * scale) / 2
  return {
    x: (clientX - rect.left - offsetX) / scale,
    y: (clientY - rect.top - offsetY) / scale,
  }
}
