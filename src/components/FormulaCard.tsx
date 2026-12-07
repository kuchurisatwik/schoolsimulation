import type { Formula } from '../data/types'

/** A formula, given the visual weight it deserves. */
export function FormulaCard({ formula }: { formula: Formula }) {
  return (
    <div className="formula-card">
      <div className="formula-card__name">{formula.name}</div>
      <div className="formula-card__expr">{formula.expression}</div>
      <p className="formula-card__desc">{formula.description}</p>
      {formula.rearranged && formula.rearranged.length > 0 && (
        <div className="formula-card__rearranged">
          {formula.rearranged.map((form) => (
            <span key={form} className="formula-pill">
              {form}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
