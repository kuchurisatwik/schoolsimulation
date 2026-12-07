/** Number formatting shared by readouts, control chips and on-stage labels. */

export function formatNumber(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  const abs = Math.abs(value)
  if (abs !== 0 && (abs >= 1e6 || abs < 1e-4)) {
    return value.toExponential(Math.min(digits, 3)).replace('e', ' × 10^')
  }
  return value.toFixed(digits)
}

/** Trims trailing zeros: 4.50 → "4.5", 4.00 → "4". */
export function formatCompact(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  const fixed = formatNumber(value, digits)
  if (!fixed.includes('.')) return fixed
  return fixed.replace(/\.?0+$/, '')
}

export function formatSeconds(seconds: number): string {
  if (seconds < 60) return `${seconds.toFixed(1)} s`
  const m = Math.floor(seconds / 60)
  const s = Math.round(seconds % 60)
  return `${m}m ${s}s`
}
