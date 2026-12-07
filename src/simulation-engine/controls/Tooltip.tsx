import type { ReactNode } from 'react'

/**
 * Self-contained tooltip so the engine's control widgets carry no dependency
 * on the surrounding application's component library.
 */
export function Tooltip({ label, children }: { label?: string; children: ReactNode }) {
  if (!label) return <>{children}</>
  return (
    <span className="tip" tabIndex={0} aria-label={label}>
      {children}
      <span className="tip__bubble" role="tooltip">
        {label}
      </span>
    </span>
  )
}

export function InfoDot() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      <path d="M8 7v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="4.9" r="0.9" fill="currentColor" />
    </svg>
  )
}
