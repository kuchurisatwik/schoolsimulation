import { useEffect, useRef } from 'react'
import { renderGraph } from '../rendering/graphRenderer'
import type { GraphDef, RenderContext, Sample, SimState } from '../core/types'

interface GraphPanelProps<S extends SimState> {
  graph: GraphDef<S>
  state: S
  samples: Sample[]
  renderContext: RenderContext
}

/** One chart plus its legend. Redraws whenever the throttled snapshot moves. */
export function GraphPanel<S extends SimState>({ graph, state, samples, renderContext }: GraphPanelProps<S>) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const draw = () => renderGraph(canvas, graph, state, samples, renderContext)
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [graph, state, samples, renderContext])

  return (
    <section className="graph-panel">
      <div className="graph-panel__head">
        <h3 className="graph-panel__title">{graph.title}</h3>
        {graph.series && graph.series.length > 0 && (
          <div className="graph-legend">
            {graph.series.map((series) => (
              <span key={series.key} className="graph-legend__item">
                <span className="graph-legend__swatch" style={{ background: series.color }} />
                {series.label}
              </span>
            ))}
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="graph-canvas" style={{ height: graph.height ?? 180 }} />
    </section>
  )
}
