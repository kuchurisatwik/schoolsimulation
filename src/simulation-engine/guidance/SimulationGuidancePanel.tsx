import { useState } from 'react'
import type { SimulationRuntime } from '../core/runtime'
import type { ControlDef, SimConceptGuide, SimPreset, SimState } from '../core/types'
import { ControlPanel } from '../controls/ControlPanel'
import { sound } from '../../services/audioService'

interface GuidancePanelProps<S extends SimState> {
  controls: Array<ControlDef<S>>
  presets: Array<SimPreset<S>>
  guide: SimConceptGuide
  state: S
  runtime: SimulationRuntime<S>
  onOpenMissions?: () => void
  accent?: string
}

export function SimulationGuidancePanel<S extends SimState>({
  controls,
  presets,
  guide,
  state,
  runtime,
  onOpenMissions,
  accent = 'var(--brand-500)',
}: GuidancePanelProps<S>) {
  const [activeTab, setActiveTab] = useState<'controls' | 'presets' | 'guide'>('controls')
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({})
  const [activePresetId, setActivePresetId] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const handleApplyPreset = (preset: SimPreset<S>) => {
    sound.playClick()
    setActivePresetId(preset.id)

    // Apply each state key from preset into runtime
    Object.entries(preset.state).forEach(([key, val]) => {
      runtime.setValue(key, val)
    })

    // If simulation has a clock and is idle, play it
    if (runtime.getSnapshot().status === 'idle') {
      runtime.play()
    }

    setToastMessage(`Loaded: ${preset.label}`)
    setTimeout(() => setToastMessage(null), 2500)
  }

  const toggleStep = (index: number) => {
    sound.playClick()
    setCompletedSteps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }))
  }

  const completedStepsCount = Object.values(completedSteps).filter(Boolean).length
  const totalSteps = guide.steps?.length ?? 0
  const progressPercent = totalSteps > 0 ? (completedStepsCount / totalSteps) * 100 : 0

  return (
    <div className="sim-guidance-panel" style={{ ['--guidance-accent' as string]: accent }}>
      {/* Tab Navigation */}
      <div className="sim-guidance-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'controls'}
          className={`sim-guidance-tab ${activeTab === 'controls' ? 'is-active' : ''}`}
          onClick={() => {
            sound.playClick()
            setActiveTab('controls')
          }}
        >
          Controls
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'presets'}
          className={`sim-guidance-tab ${activeTab === 'presets' ? 'is-active' : ''}`}
          onClick={() => {
            sound.playClick()
            setActiveTab('presets')
          }}
        >
          Presets
          {presets.length > 0 && <span className="sim-guidance-tab__count">{presets.length}</span>}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'guide'}
          className={`sim-guidance-tab ${activeTab === 'guide' ? 'is-active' : ''}`}
          onClick={() => {
            sound.playClick()
            setActiveTab('guide')
          }}
        >
          How to use
        </button>
      </div>

      {toastMessage && (
        <div className="sim-guidance-toast animate-slide-in" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      {/* Tab 1: Interactive Controls */}
      {activeTab === 'controls' && (
        <div className="sim-guidance-tab-content">
          <ControlPanel controls={controls} state={state} runtime={runtime} />
        </div>
      )}

      {/* Tab 2: 1-Click Preset Experiments */}
      {activeTab === 'presets' && (
        <div className="sim-guidance-tab-content sim-presets-tab">
          <div className="sim-presets-header">
            <h4>Curated Real-World Scenarios</h4>
            <p>Click any scenario to immediately configure all sliders and run the experiment:</p>
          </div>

          <div className="sim-presets-list">
            {presets.map((preset) => {
              const isSelected = activePresetId === preset.id
              return (
                <div
                  key={preset.id}
                  className={`sim-preset-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleApplyPreset(preset)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyPreset(preset)}
                >
                  <div className="sim-preset-card__top">
                    <span className="sim-preset-card__label">{preset.label}</span>
                    {preset.badge && <span className="sim-preset-card__badge">{preset.badge}</span>}
                  </div>
                  <p className="sim-preset-card__desc">{preset.description}</p>
                  <div className="sim-preset-card__actions">
                    <button
                      type="button"
                      className={`btn btn--xs ${isSelected ? 'btn--primary' : 'btn--secondary'}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleApplyPreset(preset)
                      }}
                    >
                      {isSelected ? '✓ Active Preset' : '▶ Load & Run'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Teacher's Step-by-Step Concept Guide */}
      {activeTab === 'guide' && (
        <div className="sim-guidance-tab-content sim-guide-tab">
          {/* This panel answers "what do I do?", not "what is the theory?" — the
              concept paragraph and the prose around the formula duplicated the
              Key Concepts tab below the simulation, so only the formula itself
              and the actionable steps remain. */}
          {guide.keyFormula && (
            <section className="sim-guide-section">
              <h4 className="sim-guide-heading">Formula</h4>
              <div className="sim-guide-formula-box">
                <code>{guide.keyFormula}</code>
              </div>
            </section>
          )}

          {/* What to Observe */}
          {guide.whatToObserve && guide.whatToObserve.length > 0 && (
            <section className="sim-guide-section">
              <h4 className="sim-guide-heading">What to look for</h4>
              <ul className="sim-guide-list">
                {guide.whatToObserve.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Step-by-Step Interactive Checklist */}
          {guide.steps && guide.steps.length > 0 && (
            <section className="sim-guide-section">
              <div className="sim-guide-heading-row">
                <h4 className="sim-guide-heading">Try this</h4>
                {totalSteps > 0 && (
                  <div className="sim-guide-progress-pill">
                    <span className="sim-guide-progress-text">{completedStepsCount} / {totalSteps} completed</span>
                    <div className="sim-guide-progress-mini">
                      <div 
                        className="sim-guide-progress-mini-fill" 
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
              {progressPercent === 100 && (
                <div className="sim-guide-success-banner">
                  All steps done.
                </div>
              )}
              <div className="sim-guide-checklist">
                {guide.steps.map((step, idx) => {
                  const done = Boolean(completedSteps[idx])
                  return (
                    <div
                      key={idx}
                      className={`sim-guide-step ${done ? 'is-done' : ''}`}
                      onClick={() => toggleStep(idx)}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => toggleStep(idx)}
                        className="sim-guide-checkbox"
                        aria-label={`Mark ${step.title} complete`}
                      />
                      <div className="sim-guide-step-body">
                        <strong className="sim-guide-step-title">{step.title}</strong>
                        <p className="sim-guide-step-action">👉 {step.action}</p>
                        <p className="sim-guide-step-outcome">Expected: {step.outcome}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {/* Common Misconceptions */}
          {guide.misconceptions && guide.misconceptions.length > 0 && (
            <section className="sim-guide-section">
              <h4 className="sim-guide-heading">⚠️ Common Exam Pitfalls</h4>
              <div className="sim-guide-misconceptions">
                {guide.misconceptions.map((item, idx) => (
                  <div key={idx} className="sim-misconception-card">
                    <div className="sim-misconception-card__wrong">
                      ❌ <strong>Common Trap:</strong> {item.misconception}
                    </div>
                    <div className="sim-misconception-card__right">
                      ✅ <strong>Scientific Fact:</strong> {item.truth}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Real-World Application */}
          {guide.realWorldConnection && (
            <section className="sim-guide-section">
              <h4 className="sim-guide-heading">🌍 Real-World Connection</h4>
              <p className="sim-guide-text">{guide.realWorldConnection}</p>
            </section>
          )}

          {/* Challenges button */}
          {onOpenMissions && (
            <div className="sim-guide-footer">
              <button type="button" className="btn btn--primary btn--block" onClick={onOpenMissions}>
                Open guided challenges
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
