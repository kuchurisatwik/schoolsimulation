import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { KIND_LABELS, search, type SearchResult } from '../services/searchService'
import { AtomIcon, BeakerIcon, BookIcon, SearchIcon } from './icons'

const SUGGESTIONS = ['force', 'electricity', 'angles', 'heat', 'probability', 'motion']

interface Props {
  open: boolean
  onClose: () => void
}

/** Global search: subjects, topics and simulations in one list. */
export function SearchDialog({ open, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => search(query), [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      // Focus after paint so the caret is definitely in the field.
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setActive((current) => Math.min(current + 1, results.length - 1))
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        setActive((current) => Math.max(current - 1, 0))
      }
      if (event.key === 'Enter' && results[active]) {
        event.preventDefault()
        navigate(results[active].href)
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, active, navigate, onClose])

  if (!open) return null

  const go = (result: SearchResult) => {
    navigate(result.href)
    onClose()
  }

  return (
    <div className="search-overlay" onClick={onClose} role="presentation">
      <div
        className="search-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
      >
        <div className="search-modal__input-row">
          <span className="soft">
            <SearchIcon size={20} />
          </span>
          <input
            ref={inputRef}
            className="search-modal__input"
            placeholder="Search topics, subjects and simulations…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="search-results">
          {query.trim().length < 2 ? (
            <div className="search-empty">
              <p className="muted" style={{ marginBottom: 'var(--s-4)' }}>
                Try one of these
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                {SUGGESTIONS.map((suggestion) => (
                  <button key={suggestion} type="button" className="option-chip" onClick={() => setQuery(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">
              <p className="muted">Nothing matched “{query}”.</p>
              <p className="soft" style={{ fontSize: 'var(--t-sm)' }}>
                Try a concept name such as “force”, “angles” or “current”.
              </p>
            </div>
          ) : (
            results.map((result, index) => (
              <button
                key={`${result.kind}-${result.id}`}
                type="button"
                className={`search-result${index === active ? ' is-active' : ''}`}
                style={{
                  ['--accent-color' as string]: result.accent,
                  ['--accent-color-2' as string]: result.accent2,
                }}
                onMouseEnter={() => setActive(index)}
                onClick={() => go(result)}
              >
                <span className="search-result__icon">
                  {result.kind === 'simulation' ? (
                    <BeakerIcon size={16} />
                  ) : result.kind === 'topic' ? (
                    <BookIcon size={16} />
                  ) : (
                    <AtomIcon size={16} />
                  )}
                </span>
                <span style={{ minWidth: 0 }}>
                  <span className="search-result__title">{result.title}</span>
                  <span className="search-result__path" style={{ display: 'block' }}>
                    {result.path}
                  </span>
                </span>
                <span className="search-result__kind">{KIND_LABELS[result.kind]}</span>
              </button>
            ))
          )}
        </div>

        <div className="search-modal__footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>↵</kbd> to open
          </span>
          <span>
            <kbd>Esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  )
}
