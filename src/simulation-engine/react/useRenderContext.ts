import { useEffect, useState } from 'react'
import type { RenderContext } from '../core/types'

function readVar(styles: CSSStyleDeclaration, name: string, fallback: string): string {
  const value = styles.getPropertyValue(name).trim()
  return value || fallback
}

/**
 * Resolves the current theme into concrete colours for the canvas.
 * Canvas cannot read CSS variables, so we sample them once per theme change.
 */
export function useRenderContext(accent: string): RenderContext {
  const [ctx, setCtx] = useState<RenderContext>(() => resolve(accent))

  useEffect(() => {
    const update = () => setCtx(resolve(accent))
    update()
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [accent])

  return ctx
}

function resolve(accent: string): RenderContext {
  const root = document.documentElement
  const styles = getComputedStyle(root)
  const dark = root.getAttribute('data-theme') === 'dark'

  // Subject accents are stored as var(--subj-*); resolve them to real colours.
  let resolvedAccent = accent
  const match = /^var\((--[a-z0-9-]+)\)$/i.exec(accent.trim())
  if (match) resolvedAccent = readVar(styles, match[1], dark ? '#818cf8' : '#4f46e5')

  return {
    dark,
    accent: resolvedAccent,
    ink: readVar(styles, '--text', dark ? '#eef1f9' : '#101426'),
    inkSoft: readVar(styles, '--text-soft', dark ? '#7d88a5' : '#808aa6'),
    surface: readVar(styles, '--surface', dark ? '#131828' : '#ffffff'),
    gridColor: readVar(styles, '--border', dark ? '#262e46' : '#e4e8f1'),
  }
}
