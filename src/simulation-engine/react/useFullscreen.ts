import { useCallback, useEffect, useState, type RefObject } from 'react'

/**
 * Fullscreen for one element, with a CSS fallback.
 *
 * The Fullscreen API is blocked in some embedded contexts, so if the request
 * is rejected we fall back to an "immersive" mode — a fixed overlay that fills
 * the viewport. Either way the caller just gets `active`.
 */
export function useFullscreen(ref: RefObject<HTMLElement>) {
  const [active, setActive] = useState(false)
  const [usingFallback, setUsingFallback] = useState(false)

  useEffect(() => {
    const onChange = () => {
      const isNative = document.fullscreenElement === ref.current
      setActive((current) => (usingFallback ? current : isNative))
    }
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [ref, usingFallback])

  // Esc leaves the CSS fallback, matching what the real API does.
  useEffect(() => {
    if (!usingFallback || !active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(false)
        setUsingFallback(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [usingFallback, active])

  const toggle = useCallback(async () => {
    const element = ref.current
    if (!element) return

    if (active) {
      if (usingFallback) {
        setUsingFallback(false)
        setActive(false)
      } else if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => undefined)
        setActive(false)
      }
      return
    }

    try {
      if (!element.requestFullscreen) throw new Error('unsupported')
      await element.requestFullscreen()
      setUsingFallback(false)
      setActive(true)
    } catch {
      setUsingFallback(true)
      setActive(true)
    }
  }, [active, ref, usingFallback])

  return { active, usingFallback, toggle }
}
