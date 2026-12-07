import { useMemo, useState } from 'react'
import { sound } from '../../services/audioService'
import { unlockAchievement } from '../../services/profileService'
import type { VariableDef } from '../core/types'

export interface DataPoint {
  id: string
  timestamp: number
  values: Record<string, number>
}

interface Props {
  variables: VariableDef[]
  state: Record<string, unknown>
  time: number
  isOpen: boolean
  onClose: () => void
  accent?: string
}

export function DataLogger({ variables, state, time, isOpen, onClose, accent = 'var(--brand-500)' }: Props) {
  const numericVars = useMemo(
    () => variables.filter((v) => typeof state[v.key] === 'number' && !isNaN(Number(state[v.key]))),
    [variables, state],
  )

  const [points, setPoints] = useState<DataPoint[]>([])
  const [xKey, setXKey] = useState<string>(() => numericVars[0]?.key ?? '')
  const [yKey, setYKey] = useState<string>(() => numericVars[1]?.key ?? numericVars[0]?.key ?? '')

  const handleRecordPoint = () => {
    sound.playClick()
    const values: Record<string, number> = {}
    variables.forEach((v) => {
      const val = Number(state[v.key])
      if (!isNaN(val)) values[v.key] = val
    })

    const newPoint: DataPoint = {
      id: `dp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: time,
      values,
    }

    const nextPoints = [...points, newPoint]
    setPoints(nextPoints)

    if (nextPoints.length >= 5) {
      unlockAchievement('first_data_log')
    }
  }

  const handleClear = () => {
    sound.playAlert()
    if (window.confirm('Clear all logged data points?')) {
      setPoints([])
    }
  }

  const handleDelete = (id: string) => {
    sound.playClick()
    setPoints((prev) => prev.filter((p) => p.id !== id))
  }

  const handleExportCsv = () => {
    sound.playSuccess()
    if (points.length === 0) return
    const headers = ['Time (s)', ...numericVars.map((v) => `${v.label} (${v.unit ?? ''})`)]
    const rows = points.map((p) => [p.timestamp.toFixed(2), ...numericVars.map((v) => (p.values[v.key] ?? '').toString())])
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `lab_experiment_data_${Date.now()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Linear regression calculation: y = mx + c
  const regression = useMemo(() => {
    if (points.length < 2 || !xKey || !yKey || xKey === yKey) return null
    const validPairs = points
      .map((p) => ({ x: p.values[xKey], y: p.values[yKey] }))
      .filter((p) => typeof p.x === 'number' && typeof p.y === 'number' && !isNaN(p.x) && !isNaN(p.y))

    const n = validPairs.length
    if (n < 2) return null

    const sumX = validPairs.reduce((s, p) => s + p.x, 0)
    const sumY = validPairs.reduce((s, p) => s + p.y, 0)
    const sumXY = validPairs.reduce((s, p) => s + p.x * p.y, 0)
    const sumX2 = validPairs.reduce((s, p) => s + p.x * p.x, 0)
    const sumY2 = validPairs.reduce((s, p) => s + p.y * p.y, 0)

    const denom = n * sumX2 - sumX * sumX
    if (Math.abs(denom) < 1e-9) return null

    const slope = (n * sumXY - sumX * sumY) / denom
    const intercept = (sumY - slope * sumX) / n

    // R^2 correlation
    const numR = n * sumXY - sumX * sumY
    const denR = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY))
    const r2 = denR !== 0 ? Math.pow(numR / denR, 2) : 1

    return { slope, intercept, r2, pairs: validPairs }
  }, [points, xKey, yKey])

  // Every hook above runs on each render. Bailing out earlier changed the hook
  // count between the closed and open states, which made React throw
  // "Rendered more hooks than during the previous render" and blew up the panel
  // the moment a student opened it.
  if (!isOpen) return null

  return (
    <div className="data-logger" role="dialog" aria-label="Experimental Data Logger">
      <div className="data-logger__head">
        <div>
          <h3 className="data-logger__title">Data logger</h3>
          <p className="data-logger__sub">Capture observation tables, calculate slopes ($y = mx + c$), and export data.</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
          <button type="button" className="btn btn--primary btn--sm" onClick={handleRecordPoint}>
            ➕ Record Point ({points.length})
          </button>
          <button type="button" className="btn btn--ghost btn--sm btn--icon" onClick={onClose} aria-label="Close Data Logger">
            ✕
          </button>
        </div>
      </div>

      <div className="data-logger__body">
        <div className="data-logger__table-wrap">
          {points.length === 0 ? (
            <div className="data-logger__empty">
              <p style={{ fontWeight: 600 }}>No data points recorded yet.</p>
              <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)', marginTop: 4 }}>
                Adjust variables in the simulation and click <strong>Record Point</strong> to capture measurements.
              </p>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>t (s)</th>
                  {numericVars.map((v) => (
                    <th key={v.key}>
                      {v.label} {v.unit ? `(${v.unit})` : ''}
                    </th>
                  ))}
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {points.map((p, idx) => (
                  <tr key={p.id}>
                    <td>{idx + 1}</td>
                    <td className="mono">{p.timestamp.toFixed(1)}</td>
                    {numericVars.map((v) => (
                      <td key={v.key} className="mono">
                        {p.values[v.key] !== undefined ? Number(p.values[v.key]).toFixed(2) : '-'}
                      </td>
                    ))}
                    <td>
                      <button
                        type="button"
                        className="btn-link-danger"
                        onClick={() => handleDelete(p.id)}
                        aria-label="Delete point"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {points.length >= 2 && (
          <div className="data-logger__analysis">
            <div className="data-logger__controls-row">
              <label>
                <span>X Axis:</span>
                <select value={xKey} onChange={(e) => setXKey(e.target.value)}>
                  {numericVars.map((v) => (
                    <option key={v.key} value={v.key}>
                      {v.label} ({v.unit})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Y Axis:</span>
                <select value={yKey} onChange={(e) => setYKey(e.target.value)}>
                  {numericVars.map((v) => (
                    <option key={v.key} value={v.key}>
                      {v.label} ({v.unit})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {regression && (
              <div className="regression-box">
                <div className="regression-eq">
                  <strong>Best-Fit Line:</strong>{' '}
                  <span className="mono" style={{ color: 'var(--brand-600)' }}>
                    y = {regression.slope.toFixed(3)}x {regression.intercept >= 0 ? '+' : '-'}{' '}
                    {Math.abs(regression.intercept).toFixed(3)}
                  </span>
                </div>
                <div className="regression-stats">
                  <span>
                    Slope ($m$): <strong>{regression.slope.toFixed(4)}</strong>
                  </span>
                  <span>
                    Intercept ($c$): <strong>{regression.intercept.toFixed(4)}</strong>
                  </span>
                  <span>
                    $R^2$ Correlation: <strong>{regression.r2.toFixed(4)}</strong>
                  </span>
                </div>

                {/* Mini SVG Scatter Plot */}
                <ScatterPlot pairs={regression.pairs} slope={regression.slope} intercept={regression.intercept} accent={accent} />
              </div>
            )}
          </div>
        )}
      </div>

      {points.length > 0 && (
        <div className="data-logger__footer">
          <button type="button" className="btn btn--secondary btn--sm" onClick={handleExportCsv}>
            📥 Export CSV
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={handleClear}>
            🗑️ Clear Data
          </button>
        </div>
      )}
    </div>
  )
}

function ScatterPlot({
  pairs,
  slope,
  intercept,
  accent,
}: {
  pairs: Array<{ x: number; y: number }>
  slope: number
  intercept: number
  accent: string
}) {
  const xs = pairs.map((p) => p.x)
  const ys = pairs.map((p) => p.y)
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)

  const rangeX = maxX - minX || 1
  const rangeY = maxY - minY || 1

  const width = 360
  const height = 140
  const pad = 24

  const toSvgX = (x: number) => pad + ((x - minX) / rangeX) * (width - 2 * pad)
  const toSvgY = (y: number) => height - pad - ((y - minY) / rangeY) * (height - 2 * pad)

  const lineX1 = minX
  const lineY1 = slope * minX + intercept
  const lineX2 = maxX
  const lineY2 = slope * maxX + intercept

  return (
    <svg className="scatter-svg" viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      {/* Grid line */}
      <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="var(--border-strong)" strokeWidth="1" />
      <line x1={pad} y1={pad} x2={pad} y2={height - pad} stroke="var(--border-strong)" strokeWidth="1" />

      {/* Regression Line */}
      <line
        x1={toSvgX(lineX1)}
        y1={toSvgY(lineY1)}
        x2={toSvgX(lineX2)}
        y2={toSvgY(lineY2)}
        stroke={accent}
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      {/* Scatter points */}
      {pairs.map((p, i) => (
        <circle key={i} cx={toSvgX(p.x)} cy={toSvgY(p.y)} r="4" fill="var(--brand-600)" stroke="#fff" strokeWidth="1.5" />
      ))}
    </svg>
  )
}
