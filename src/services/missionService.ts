import { recordMissionCompletion } from './profileService'

const COMPLETED_MISSIONS_KEY = 'labmate.missions.v1'

function loadCompleted(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(COMPLETED_MISSIONS_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

let completed: string[] = loadCompleted()
const listeners = new Set<(completedIds: string[]) => void>()

export function isMissionCompleted(missionId: string): boolean {
  return completed.includes(missionId)
}

export function completeMission(missionId: string): boolean {
  if (completed.includes(missionId)) return false

  completed = [...completed, missionId]
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(COMPLETED_MISSIONS_KEY, JSON.stringify(completed))
    } catch {
      // Storage full
    }
  }

  recordMissionCompletion()
  for (const listener of listeners) listener(completed)
  return true
}

export function subscribeMissions(listener: (completedIds: string[]) => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getCompletedMissionsCount(): number {
  return completed.length
}
