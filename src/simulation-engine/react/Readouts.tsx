import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '../core/format'
import type { ReadoutDef, SimState } from '../core/types'
import { InfoDot, Tooltip } from '../controls/Tooltip'

interface ReadoutsProps<S extends SimState> {
  readouts: Array<ReadoutDef<S>>
  state: S
}

/** Live values. The primary readout is the answer the experiment produces. */
export function Readouts<S extends SimState>({ readouts, state }: ReadoutsProps<S>) {
  if (!readouts.length) return null
  return (
    <div className="readouts">
      {readouts.map((readout) => (
        <ReadoutTile key={readout.key} readout={readout} state={state} />
      ))}
    </div>
  )
}

function ReadoutTile<S extends SimState>({ readout, state }: { readout: ReadoutDef<S>; state: S }) {
  const raw = readout.value ? readout.value(state) : (state[readout.key] as number | string | undefined)
  const display = typeof raw === 'number' ? formatNumber(raw, readout.digits ?? 2) : String(raw ?? '—')
  const note = readout.note?.(state)

  // A brief flash whenever the number changes makes cause and effect obvious.
  const [flash, setFlash] = useState(false)
  const previous = useRef(display)
  useEffect(() => {
    if (previous.current === display) return
    previous.current = display
    setFlash(true)
    const timer = window.setTimeout(() => setFlash(false), 500)
    return () => window.clearTimeout(timer)
  }, [display])

  return (
    <div className={`readout${readout.primary ? ' readout--primary' : ''}${flash ? ' value-flash' : ''}`}>
      <div className="readout__label">
        {readout.label}
        {readout.tooltip && (
          <Tooltip label={readout.tooltip}>
            <span style={{ display: 'inline-flex' }}>
              <InfoDot />
            </span>
          </Tooltip>
        )}
      </div>
      <div className="readout__value">
        {display}
        {readout.unit ? <span className="readout__unit">{readout.unit}</span> : null}
      </div>
      {note ? <div className="readout__note">{note}</div> : null}
    </div>
  )
}
