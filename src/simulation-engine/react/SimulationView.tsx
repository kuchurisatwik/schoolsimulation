import { useEffect, useRef, useState } from 'react'
import type { SimulationRuntime } from '../core/runtime'
import type { AnySimulationDefinition, SimState } from '../core/types'
import { getSimulationGuidance } from '../guidance/guidanceData'
import { SimulationGuidancePanel } from '../guidance/SimulationGuidancePanel'
import { MissionDrawer } from '../missions/MissionDrawer'
import { DataLogger } from '../tools/DataLogger'
import { GraphPanel } from './GraphPanel'
import { Readouts } from './Readouts'
import { SimulationStage } from './SimulationStage'
import { TransportBar } from './TransportBar'
import { useFullscreen } from './useFullscreen'
import { useRenderContext } from './useRenderContext'
import { useSimulation } from './useSimulation'
import { sound } from '../../services/audioService'

interface SimulationViewProps {
  def: AnySimulationDefinition
  accent?: string
  /**
   * The page already names the topic, so it can suppress the simulation's own
   * title rather than showing two competing headings.
   */
  hideTitle?: boolean
  /** May return a teardown — e.g. a `runtime.subscribe` unsubscribe. */
  onRuntimeReady?: (runtime: SimulationRuntime<never>) => void | (() => void)
  onInteraction?: (key: string) => void
  onOpenCalculator?: () => void
}

export function SimulationView({
  def,
  accent = 'var(--brand-500)',
  hideTitle = false,
  onRuntimeReady,
  onInteraction,
  onOpenCalculator,
}: SimulationViewProps) {
  const { runtime, snapshot } = useSimulation(def)
  const renderContext = useRenderContext(accent)
  const containerRef = useRef<HTMLElement>(null)
  const fullscreen = useFullscreen(containerRef)
  const { state, status, time, speed, samples, interactions } = snapshot
  const hasClock = def.hasClock !== false

  const [missionsOpen, setMissionsOpen] = useState(false)
  const [dataLoggerOpen, setDataLoggerOpen] = useState(false)

  // Retrieve comprehensive guidance (presets, teacher guide, and dynamic explanation)
  const guidance = getSimulationGuidance(def.id, state as SimState)
  const presets = def.presets ?? guidance.presets
  const guide = def.guide ?? guidance.guide

  useEffect(() => {
    // The callback may hand back a teardown (a runtime.subscribe unsubscribe);
    // returning it here is what stops the listener leaking on topic change.
    return onRuntimeReady?.(runtime as unknown as SimulationRuntime<never>)
  }, [runtime, onRuntimeReady])

  useEffect(() => {
    if (!onInteraction) return
    return runtime.events.on('interaction', ({ key }) => onInteraction(key))
  }, [runtime, onInteraction])

  const hint = typeof def.hint === 'function' ? def.hint(state) : def.hint

  return (
    <section
      ref={containerRef}
      className={`sim${fullscreen.active ? ' sim--fullscreen' : ''}${
        fullscreen.active && fullscreen.usingFallback ? ' sim--immersive' : ''
      }`}
      style={{ ['--accent-color' as string]: accent }}
      aria-label={`${def.title} simulation`}
    >
      <header className="sim__header">
        {!hideTitle && (
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className="sim__title-row">
              <h2 className="sim__title">{def.title}</h2>
              <span className="sim__badge-subject">{def.subjectId.toUpperCase()}</span>
            </div>
            <p className="sim__subtitle">{def.summary}</p>
          </div>
        )}

        <div className="sim__tools-bar">
          <button
            type="button"
            className={`btn btn--sm ${missionsOpen ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => {
              sound.playClick()
              setMissionsOpen((v) => !v)
            }}
            title="Guided challenges for this lab"
          >
            Challenges
          </button>

          <button
            type="button"
            className={`btn btn--sm ${dataLoggerOpen ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => {
              sound.playClick()
              setDataLoggerOpen((v) => !v)
            }}
            title="Record readings and plot a best fit"
          >
            Data Logger
          </button>

          {onOpenCalculator && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={() => {
                sound.playClick()
                onOpenCalculator()
              }}
              title="Scientific calculator and constants"
            >
              Calculator
            </button>
          )}

          <span className={`sim__status${status === 'running' ? ' sim__status--running' : ''}`}>
            <span className="chip__dot" />
            {status === 'running' ? (hasClock ? 'Running' : 'Live') : status === 'paused' ? 'Paused' : 'Ready'}
          </span>

          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => {
              sound.playClick()
              void fullscreen.toggle()
            }}
            title={fullscreen.active ? 'Leave fullscreen (Esc)' : 'Fullscreen: simulation and controls only'}
          >
            {fullscreen.active ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            {fullscreen.active ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </header>

      {/* Guided Lab Missions Drawer */}
      <MissionDrawer
        simId={def.id}
        state={state as Record<string, unknown>}
        time={time}
        interactions={interactions}
        isOpen={missionsOpen}
        onClose={() => setMissionsOpen(false)}
      />

      {/* Experimental Data Logger & Curve Fitting */}
      <DataLogger
        variables={def.variables}
        state={state as Record<string, unknown>}
        time={time}
        isOpen={dataLoggerOpen}
        onClose={() => setDataLoggerOpen(false)}
        accent={accent}
      />

      <div className="sim__body">
        <div className="sim__main">
          <SimulationStage
            def={def}
            runtime={runtime}
            renderContext={renderContext}
            hint={hint}
            status={status}
            hasClock={hasClock}
          />
          <TransportBar
            runtime={runtime}
            status={status}
            time={time}
            speed={speed}
            hasClock={hasClock}
            interactions={interactions}
          />
          <Readouts readouts={def.readouts} state={state} />
        </div>

        <aside className="sim__side" aria-label="Simulation guidance & controls">
          <SimulationGuidancePanel
            controls={def.controls}
            presets={presets}
            guide={guide}
            state={state}
            runtime={runtime}
            onOpenMissions={() => setMissionsOpen(true)}
            accent={accent}
          />
        </aside>
      </div>

      {!fullscreen.active &&
        def.graphs?.map((graph) => (
          <GraphPanel key={graph.id} graph={graph} state={state} samples={samples} renderContext={renderContext} />
        ))}
    </section>
  )
}

function FullscreenIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 6V2.6h3.4M14 6V2.6h-3.4M2 10v3.4h3.4M14 10v3.4h-3.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ExitFullscreenIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5.6 2.6V6H2.2M10.4 2.6V6h3.4M5.6 13.4V10H2.2M10.4 13.4V10h3.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
