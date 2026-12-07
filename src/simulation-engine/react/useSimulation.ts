import { useEffect, useMemo, useRef, useState } from 'react'
import { SimulationRuntime, type RuntimeSnapshot } from '../core/runtime'
import type { SimState, SimulationDefinition } from '../core/types'

/** React readouts refresh at ~16 Hz; the canvas still draws every frame. */
const UI_REFRESH_MS = 60

/**
 * Binds a simulation definition to React.
 *
 * The returned `snapshot` is deliberately throttled — text panels do not need
 * 60 updates a second. Anything that must be frame-accurate (the canvas)
 * subscribes to `runtime` directly instead.
 */
export function useSimulation<S extends SimState>(def: SimulationDefinition<S>) {
  const runtime = useMemo(() => new SimulationRuntime(def), [def])
  const [snapshot, setSnapshot] = useState<RuntimeSnapshot<S>>(() => runtime.getSnapshot())
  const lastPush = useRef(0)
  const pending = useRef<number | null>(null)

  useEffect(() => {
    setSnapshot(runtime.getSnapshot())
    // Scenes that are meant to look alive start themselves.
    if (def.autoRun) runtime.play()

    const push = (next: RuntimeSnapshot<S>) => {
      lastPush.current = performance.now()
      setSnapshot(next)
    }

    const unsubscribe = runtime.subscribe((next) => {
      const now = performance.now()
      if (now - lastPush.current >= UI_REFRESH_MS) {
        if (pending.current !== null) {
          clearTimeout(pending.current)
          pending.current = null
        }
        push(next)
      } else if (pending.current === null) {
        // Always deliver a trailing update so the final frame is never lost.
        pending.current = window.setTimeout(() => {
          pending.current = null
          push(runtime.getSnapshot())
        }, UI_REFRESH_MS)
      }
    })

    // Status changes must never be throttled — the play button has to respond.
    const offStatus = runtime.events.on('status', () => push(runtime.getSnapshot()))

    return () => {
      unsubscribe()
      offStatus()
      if (pending.current !== null) clearTimeout(pending.current)
      pending.current = null
      runtime.destroy()
    }
  }, [runtime, def.autoRun])

  return { runtime, snapshot }
}
