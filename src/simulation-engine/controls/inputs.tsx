import { formatCompact } from '../core/format'
import { InfoDot, Tooltip } from './Tooltip'

/* -------------------------------------------------------------- slider */

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  hint?: string
  tooltip?: string
  disabled?: boolean
  display?: string
  onChange: (value: number) => void
}

export function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  hint,
  tooltip,
  disabled,
  display,
  onChange,
}: SliderProps) {
  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100
  return (
    <div className="control">
      <div className="control__head">
        <label className="control__label">
          {label}
          {tooltip && (
            <Tooltip label={tooltip}>
              <span className="soft" style={{ display: 'inline-flex' }}>
                <InfoDot />
              </span>
            </Tooltip>
          )}
        </label>
        <span className="control__value">
          {display ?? formatCompact(value)}
          {unit ? ` ${unit}` : ''}
        </span>
      </div>
      <input
        className="slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={label}
        style={{ ['--pct' as string]: `${pct}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="slider__scale">
        <span>{formatCompact(min)}</span>
        {hint ? <span className="control__hint">{hint}</span> : null}
        <span>{formatCompact(max)}</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- toggle */

interface ToggleProps {
  label: string
  value: boolean
  hint?: string
  tooltip?: string
  disabled?: boolean
  onChange: (value: boolean) => void
}

export function Toggle({ label, value, hint, tooltip, disabled, onChange }: ToggleProps) {
  return (
    <div className="control">
      <label className="toggle">
        <input
          type="checkbox"
          checked={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="toggle__track">
          <span className="toggle__thumb" />
        </span>
        <span className="control__label">
          {label}
          {tooltip && (
            <Tooltip label={tooltip}>
              <span className="soft" style={{ display: 'inline-flex' }}>
                <InfoDot />
              </span>
            </Tooltip>
          )}
        </span>
      </label>
      {hint ? <span className="control__hint">{hint}</span> : null}
    </div>
  )
}

/* -------------------------------------------------------------- select */

interface SelectProps {
  label: string
  value: string
  options: Array<{ value: string; label: string; swatch?: string }>
  variant?: 'dropdown' | 'chips'
  hint?: string
  tooltip?: string
  disabled?: boolean
  onChange: (value: string) => void
}

export function SelectControl({
  label,
  value,
  options,
  variant = 'dropdown',
  hint,
  tooltip,
  disabled,
  onChange,
}: SelectProps) {
  return (
    <div className="control">
      <div className="control__head">
        <span className="control__label">
          {label}
          {tooltip && (
            <Tooltip label={tooltip}>
              <span className="soft" style={{ display: 'inline-flex' }}>
                <InfoDot />
              </span>
            </Tooltip>
          )}
        </span>
      </div>
      {variant === 'chips' ? (
        <div className="option-group" role="radiogroup" aria-label={label}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={option.value === value}
              disabled={disabled}
              className={`option-chip${option.value === value ? ' is-active' : ''}`}
              onClick={() => onChange(option.value)}
            >
              {option.swatch && <span className="option-chip__swatch" style={{ background: option.swatch }} />}
              {option.label}
            </button>
          ))}
        </div>
      ) : (
        <select
          className="select"
          value={value}
          disabled={disabled}
          aria-label={label}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      {hint ? <span className="control__hint">{hint}</span> : null}
    </div>
  )
}

/* -------------------------------------------------------- number input */

interface NumberProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  hint?: string
  tooltip?: string
  disabled?: boolean
  onChange: (value: number) => void
}

export function NumberInput({ label, value, min, max, step, unit, hint, tooltip, disabled, onChange }: NumberProps) {
  return (
    <div className="control">
      <div className="control__head">
        <label className="control__label">
          {label}
          {tooltip && (
            <Tooltip label={tooltip}>
              <span className="soft" style={{ display: 'inline-flex' }}>
                <InfoDot />
              </span>
            </Tooltip>
          )}
        </label>
        {unit ? <span className="control__value">{unit}</span> : null}
      </div>
      <input
        className="number-input"
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        aria-label={label}
        onChange={(event) => {
          const next = Number(event.target.value)
          if (Number.isFinite(next)) onChange(Math.min(max, Math.max(min, next)))
        }}
      />
      {hint ? <span className="control__hint">{hint}</span> : null}
    </div>
  )
}

/* -------------------------------------------------------------- action */

interface ActionProps {
  label: string
  variant?: 'primary' | 'secondary'
  hint?: string
  tooltip?: string
  disabled?: boolean
  onClick: () => void
}

export function ActionButton({ label, variant = 'secondary', hint, tooltip, disabled, onClick }: ActionProps) {
  const button = (
    <button
      type="button"
      className={`btn btn--${variant} btn--block`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  )
  return (
    <div className="control control--action">
      {tooltip ? <Tooltip label={tooltip}>{button}</Tooltip> : button}
      {hint ? <span className="control__hint">{hint}</span> : null}
    </div>
  )
}
