import { useState } from 'react'
import { sound } from '../services/audioService'
import { topics } from '../data'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function ScientificToolsDrawer({ isOpen, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<'calc' | 'constants' | 'formulas'>('calc')
  const [calcDisplay, setCalcDisplay] = useState('0')
  const [calcFormula, setCalcFormula] = useState('')
  const [formulaSearch, setFormulaSearch] = useState('')

  if (!isOpen) return null

  const handleCalcButton = (val: string) => {
    sound.playTick()
    if (val === 'C') {
      setCalcDisplay('0')
      setCalcFormula('')
    } else if (val === '⌫') {
      if (calcDisplay.length <= 1) setCalcDisplay('0')
      else setCalcDisplay(calcDisplay.slice(0, -1))
    } else if (val === '=') {
      try {
        // Sanitize for safe scientific eval
        const sanitized = calcDisplay
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/π/g, 'Math.PI')
          .replace(/e/g, 'Math.E')
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/\^/g, '**')

        // Safe evaluation
        const result = Function(`"use strict"; return (${sanitized})`)()
        setCalcFormula(`${calcDisplay} =`)
        setCalcDisplay(String(Number(result.toFixed(8))))
        sound.playSuccess()
      } catch {
        setCalcFormula('Error')
        sound.playAlert()
      }
    } else if (['sin(', 'cos(', 'tan(', 'sqrt(', 'log('].includes(val)) {
      if (calcDisplay === '0') setCalcDisplay(val)
      else setCalcDisplay(calcDisplay + val)
    } else {
      if (calcDisplay === '0' && !isNaN(Number(val))) {
        setCalcDisplay(val)
      } else {
        setCalcDisplay(calcDisplay + val)
      }
    }
  }

  const PHYSICAL_CONSTANTS = [
    { name: 'Acceleration due to Gravity', symbol: 'g', value: '9.80665 m/s²', desc: 'Standard Earth surface gravity' },
    { name: 'Speed of Light in Vacuum', symbol: 'c', value: '2.9979 × 10⁸ m/s', desc: 'Universal physical constant' },
    { name: 'Universal Gravitational Constant', symbol: 'G', value: '6.6743 × 10⁻¹¹ N·m²/kg²', desc: 'Newtonian gravity constant' },
    { name: 'Planck Constant', symbol: 'h', value: '6.6261 × 10⁻³⁴ J·s', desc: 'Quantum scale action constant' },
    { name: 'Elementary Charge', symbol: 'e', value: '1.6022 × 10⁻¹⁹ C', desc: 'Charge of a proton / electron' },
    { name: 'Permittivity of Free Space', symbol: 'ε₀', value: '8.8542 × 10⁻¹² F/m', desc: 'Coulomb electric permittivity' },
    { name: 'Avogadro Constant', symbol: 'N_A', value: '6.0221 × 10²³ mol⁻¹', desc: 'Particles per mole' },
    { name: 'Boltzmann Constant', symbol: 'k_B', value: '1.3806 × 10⁻²³ J/K', desc: 'Gas and kinetic energy scale' },
    { name: 'Universal Gas Constant', symbol: 'R', value: '8.3145 J/(mol·K)', desc: 'Ideal gas law constant' },
  ]

  const allFormulas = topics.flatMap((t) =>
    t.formulas.map((f) => ({
      ...f,
      topicTitle: t.title,
      classId: t.classId,
      subjectId: t.subjectId,
    })),
  )

  const filteredFormulas = allFormulas.filter(
    (f) =>
      f.name.toLowerCase().includes(formulaSearch.toLowerCase()) ||
      f.expression.toLowerCase().includes(formulaSearch.toLowerCase()) ||
      f.topicTitle.toLowerCase().includes(formulaSearch.toLowerCase()),
  )

  return (
    <div className="tools-drawer-backdrop" role="dialog" aria-label="Scientific Tools">
      <div className="tools-drawer">
        <div className="tools-drawer__head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
            <div>
              <h3 className="tools-drawer__title">Scientific Reference Tools</h3>
              <p className="tools-drawer__sub">Built-in calculator, constants & NCERT formula database</p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm btn--icon"
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            aria-label="Close tools"
          >
            ✕
          </button>
        </div>

        <div className="tools-drawer__nav">
          <button
            type="button"
            className={`tools-tab${activeTab === 'calc' ? ' is-active' : ''}`}
            onClick={() => {
              sound.playClick()
              setActiveTab('calc')
            }}
          >
            Calculator
          </button>
          <button
            type="button"
            className={`tools-tab${activeTab === 'constants' ? ' is-active' : ''}`}
            onClick={() => {
              sound.playClick()
              setActiveTab('constants')
            }}
          >
            ⚛️ Physical Constants
          </button>
          <button
            type="button"
            className={`tools-tab${activeTab === 'formulas' ? ' is-active' : ''}`}
            onClick={() => {
              sound.playClick()
              setActiveTab('formulas')
            }}
          >
            📐 Formula Sheet ({allFormulas.length})
          </button>
        </div>

        <div className="tools-drawer__body">
          {activeTab === 'calc' && (
            <div className="calc-panel">
              <div className="calc-screen">
                <div className="calc-formula-display">{calcFormula}</div>
                <div className="calc-main-display">{calcDisplay}</div>
              </div>

              <div className="calc-keypad">
                {/* Row 1: Sci keys */}
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('sin(')}>
                  sin
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('cos(')}>
                  cos
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('tan(')}>
                  tan
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('sqrt(')}>
                  √
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('^')}>
                  xʸ
                </button>

                {/* Row 2 */}
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('π')}>
                  π
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('(')}>
                  (
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton(')')}>
                  )
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('C')}>
                  C
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('⌫')}>
                  ⌫
                </button>

                {/* Row 3 */}
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('7')}>
                  7
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('8')}>
                  8
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('9')}>
                  9
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('÷')}>
                  ÷
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('log(')}>
                  log
                </button>

                {/* Row 4 */}
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('4')}>
                  4
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('5')}>
                  5
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('6')}>
                  6
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('×')}>
                  ×
                </button>
                <button type="button" className="calc-btn calc-btn--fn" onClick={() => handleCalcButton('e')}>
                  e
                </button>

                {/* Row 5 */}
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('1')}>
                  1
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('2')}>
                  2
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('3')}>
                  3
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('-')}>
                  -
                </button>
                <button
                  type="button"
                  className="calc-btn calc-btn--primary"
                  style={{ gridRow: 'span 2' }}
                  onClick={() => handleCalcButton('=')}
                >
                  =
                </button>

                {/* Row 6 */}
                <button type="button" className="calc-btn" style={{ gridColumn: 'span 2' }} onClick={() => handleCalcButton('0')}>
                  0
                </button>
                <button type="button" className="calc-btn" onClick={() => handleCalcButton('.')}>
                  .
                </button>
                <button type="button" className="calc-btn calc-btn--op" onClick={() => handleCalcButton('+')}>
                  +
                </button>
              </div>
            </div>
          )}

          {activeTab === 'constants' && (
            <div className="constants-table-wrap">
              <table className="constants-table">
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Symbol</th>
                    <th>Standard SI Value</th>
                  </tr>
                </thead>
                <tbody>
                  {PHYSICAL_CONSTANTS.map((c) => (
                    <tr key={c.symbol}>
                      <td>
                        <strong>{c.name}</strong>
                        <div style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>{c.desc}</div>
                      </td>
                      <td className="mono" style={{ fontWeight: 700 }}>
                        {c.symbol}
                      </td>
                      <td className="mono">{c.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'formulas' && (
            <div className="formulas-panel">
              <input
                type="search"
                className="formula-search-input"
                placeholder="Search formulas by name or law..."
                value={formulaSearch}
                onChange={(e) => setFormulaSearch(e.target.value)}
              />

              <div className="formulas-scroll">
                {filteredFormulas.map((f, i) => (
                  <div key={i} className="formula-sheet-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 className="formula-sheet-title">{f.name}</h4>
                      <span className="chip chip--accent">{f.topicTitle}</span>
                    </div>
                    <code className="formula-sheet-expr">{f.expression}</code>
                    <p className="formula-sheet-desc">{f.description}</p>
                    {f.rearranged && f.rearranged.length > 0 && (
                      <div className="formula-sheet-rearranged">
                        <span>Rearranged:</span>
                        {f.rearranged.map((r, ri) => (
                          <code key={ri}>{r}</code>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
