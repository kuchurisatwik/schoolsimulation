import type { SimulationRuntime } from '../core/runtime'
import type { ControlDef, SimState } from '../core/types'
import { ActionButton, NumberInput, SelectControl, Slider, Toggle } from './inputs'

interface ControlPanelProps<S extends SimState> {
  controls: Array<ControlDef<S>>
  state: S
  runtime: SimulationRuntime<S>
}

/**
 * Renders a simulation's declared controls. Every widget writes straight into
 * the runtime, so a control change is immediately visible on the stage.
 */
export function ControlPanel<S extends SimState>({ controls, state, runtime }: ControlPanelProps<S>) {
  if (!controls.length) return null

  return (
    <div className="controls">
      <div className="controls__title">
        <SlidersIcon />
        What you can change
      </div>
      {controls.map((control) => {
        const disabled = control.disabled?.(state) ?? false

        switch (control.kind) {
          case 'slider': {
            const value = Number(state[control.key] ?? control.min)
            return (
              <Slider
                key={control.key}
                label={control.label}
                value={value}
                min={control.min}
                max={control.max}
                step={control.step}
                unit={control.unit}
                hint={control.hint}
                tooltip={control.tooltip}
                disabled={disabled}
                display={control.format?.(value, state)}
                onChange={(next) => runtime.setValue(control.key, next)}
              />
            )
          }
          case 'toggle':
            return (
              <Toggle
                key={control.key}
                label={control.label}
                value={Boolean(state[control.key])}
                hint={control.hint}
                tooltip={control.tooltip}
                disabled={disabled}
                onChange={(next) => runtime.setValue(control.key, next)}
              />
            )
          case 'select':
            return (
              <SelectControl
                key={control.key}
                label={control.label}
                value={String(state[control.key] ?? '')}
                options={control.options}
                variant={control.variant}
                hint={control.hint}
                tooltip={control.tooltip}
                disabled={disabled}
                onChange={(next) => runtime.setValue(control.key, next)}
              />
            )
          case 'number':
            return (
              <NumberInput
                key={control.key}
                label={control.label}
                value={Number(state[control.key] ?? control.min)}
                min={control.min}
                max={control.max}
                step={control.step}
                unit={control.unit}
                hint={control.hint}
                tooltip={control.tooltip}
                disabled={disabled}
                onChange={(next) => runtime.setValue(control.key, next)}
              />
            )
          case 'action':
            return (
              <ActionButton
                key={control.id}
                label={control.label}
                variant={control.variant}
                hint={control.hint}
                tooltip={control.tooltip}
                disabled={disabled}
                onClick={() => runtime.dispatch(control.id)}
              />
            )
          default:
            return null
        }
      })}
    </div>
  )
}

function SlidersIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4.5h12M2 11.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6" cy="4.5" r="2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10.5" cy="11.5" r="2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
