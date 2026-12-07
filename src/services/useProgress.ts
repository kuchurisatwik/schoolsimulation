import { useSyncExternalStore } from 'react'
import { getSnapshot, subscribe, type ProgressSnapshot } from './progressService'

/** Re-renders the component whenever any progress value changes. */
export function useProgress(): ProgressSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
