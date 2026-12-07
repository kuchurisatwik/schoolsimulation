import { useEffect, useRef } from 'react'
import type { SimulationRuntime } from '../core/runtime'
import { renderScene, toSceneCoords } from '../rendering/canvasRenderer'
import type { RenderContext, RunStatus, SimState, SimulationDefinition } from '../core/types'
import { sound } from '../../services/audioService'

interface StageProps<S extends SimState> {
  def: SimulationDefinition<S>
  runtime: SimulationRuntime<S>
  renderContext: RenderContext
  hint?: string
  status?: RunStatus
  hasClock?: boolean
}

/**
 * The drawing surface.
 *
 * It subscribes to the runtime directly rather than re-rendering through
 * React, so animation stays at full frame rate no matter how much text is on
 * the page. Pointer events are translated into scene coordinates and handed
 * to the simulation's optional `onPointer` handler.
 */
export function SimulationStage<S extends SimState>({
  def,
  runtime,
  renderContext,
  hint,
  status = 'idle',
  hasClock = true,
}: StageProps<S>) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contextRef = useRef(renderContext)
  contextRef.current = renderContext

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const draw = () => {
      const nodes = def.build(runtime.getState(), contextRef.current)
      renderScene(canvas, nodes, def.scene, contextRef.current)
    }

    draw()
    const unsubscribe = runtime.subscribe(draw)
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)

    return () => {
      unsubscribe()
      observer.disconnect()
    }
  }, [def, runtime])

  // Redraw when the theme changes, even if the simulation is paused.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const nodes = def.build(runtime.getState(), renderContext)
    renderScene(canvas, nodes, def.scene, renderContext)
  }, [def, runtime, renderContext])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !def.onPointer) return

    let dragging = false

    const send = (event: PointerEvent, phase: 'down' | 'move' | 'up') => {
      const point = toSceneCoords(canvas, event.clientX, event.clientY, def.scene)
      runtime.pointer({ ...point, phase, down: phase !== 'up' })
    }

    const onDown = (event: PointerEvent) => {
      dragging = true
      canvas.setPointerCapture(event.pointerId)
      send(event, 'down')
    }
    const onMove = (event: PointerEvent) => {
      if (!dragging) return
      event.preventDefault()
      send(event, 'move')
    }
    const onUp = (event: PointerEvent) => {
      if (!dragging) return
      dragging = false
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId)
      send(event, 'up')
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)

    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
    }
  }, [def, runtime])

  const handleStageClick = () => {
    if (hasClock && status === 'idle') {
      sound.playClick()
      runtime.play()
    }
  }

  return (
    <div className="sim__stage" onClick={handleStageClick}>
      <canvas
        ref={canvasRef}
        className="sim__canvas"
        style={{
          aspectRatio: `${def.scene.width} / ${def.scene.height}`,
          cursor: def.onPointer ? 'grab' : hasClock && status === 'idle' ? 'pointer' : 'default',
        }}
        role="img"
        aria-label={`${def.title} simulation stage`}
      />

      {/* Floating Ready Prompt Overlay */}
      {hasClock && status === 'idle' && (
        <div className="sim-stage-start-prompt">
          {/* The handler belongs on the button, not the wrapper: a bare div with
              an onClick is unreachable by keyboard and invisible to assistive
              tech, even though the click happened to bubble correctly. */}
          <button
            type="button"
            className="sim-stage-start-btn"
            onClick={(e) => {
              e.stopPropagation()
              sound.playClick()
              runtime.play()
            }}
          >
            <span className="sim-stage-start-icon">▶</span>
            <span>Run simulation</span>
          </button>
        </div>
      )}

      {hint ? (
        <p className="sim__hint">
          <HandIcon />
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function HandIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5.5 8V3.75a1 1 0 0 1 2 0V7m0 0V2.75a1 1 0 0 1 2 0V7m0 0V3.75a1 1 0 1 1 2 0V9.5c0 2.4-1.6 4-4 4s-4-1.6-4-4V7.5a1 1 0 0 1 2 0V8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
