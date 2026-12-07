import { api } from './apiClient'
import { addXp, unlockAchievement } from './profileService'

export type TopicStatus = 'not-started' | 'in-progress' | 'explored' | 'completed'

export interface TopicProgress {
  topicId: string
  status: TopicStatus
  /** Control changes, drags and button presses inside the simulation. */
  interactions: number
  /** How many times the learning screen has been opened. */
  sessions: number
  timeSpentMs: number
  lastOpened: string
}

export interface ProgressSnapshot {
  topics: Record<string, TopicProgress>
  lastTopicId?: string
  updatedAt: string
}

const STORAGE_KEY = 'labmate.progress.v1'
const STUDENT_KEY = 'labmate.studentId'

const EXPLORED_INTERACTIONS = 8
const COMPLETE_INTERACTIONS = 24
const COMPLETE_TIME_MS = 3 * 60 * 1000

const emptySnapshot = (): ProgressSnapshot => ({ topics: {}, updatedAt: new Date().toISOString() })

function load(): ProgressSnapshot {
  if (typeof window === 'undefined') return emptySnapshot()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptySnapshot()
    const parsed = JSON.parse(raw) as ProgressSnapshot
    if (!parsed || typeof parsed !== 'object' || !parsed.topics) return emptySnapshot()
    return parsed
  } catch {
    return emptySnapshot()
  }
}

let snapshot: ProgressSnapshot = load()
const listeners = new Set<() => void>()

export function getStudentId(): string {
  if (typeof window === 'undefined') return 'student-guest'
  let id = localStorage.getItem(STUDENT_KEY)
  if (!id) {
    id = `student-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(STUDENT_KEY, id)
  }
  return id
}

function persist(next: ProgressSnapshot, changedTopicId?: string): void {
  snapshot = { ...next, updatedAt: new Date().toISOString() }
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
    } catch {
      // Storage can be full
    }
  }
  for (const listener of Array.from(listeners)) listener()

  if (changedTopicId) {
    const entry = snapshot.topics[changedTopicId]
    if (entry) void api.post(`/progress/${getStudentId()}`, entry)
  }
}

// Initial bi-directional progress fetch from backend
if (typeof window !== 'undefined') {
  void api.get<Record<string, TopicProgress>>(`/progress/${getStudentId()}`).then((remote) => {
    if (remote && typeof remote === 'object' && Object.keys(remote).length > 0) {
      let merged = false
      const current = { ...snapshot.topics }
      for (const [id, remoteEntry] of Object.entries(remote)) {
        if (!current[id] || (remoteEntry.interactions > current[id].interactions)) {
          current[id] = remoteEntry
          merged = true
        }
      }
      if (merged) {
        persist({ ...snapshot, topics: current })
      }
    }
  })
}

function statusFor(entry: TopicProgress): TopicStatus {
  if (entry.status === 'completed') return 'completed'
  if (entry.interactions >= COMPLETE_INTERACTIONS && entry.timeSpentMs >= COMPLETE_TIME_MS) return 'completed'
  if (entry.interactions >= EXPLORED_INTERACTIONS) return 'explored'
  return 'in-progress'
}

function upsert(topicId: string, mutate: (entry: TopicProgress) => TopicProgress): void {
  const existing: TopicProgress = snapshot.topics[topicId] ?? {
    topicId,
    status: 'not-started',
    interactions: 0,
    sessions: 0,
    timeSpentMs: 0,
    lastOpened: new Date().toISOString(),
  }
  const oldStatus = existing.status
  const updated = mutate({ ...existing })
  updated.status = statusFor(updated)

  // Trigger achievements & XP rewards on milestones
  if (oldStatus !== 'completed' && updated.status === 'completed') {
    addXp(80, 'Topic Completed')
  } else if (oldStatus === 'not-started' && updated.status === 'in-progress') {
    addXp(15, 'Topic Started')
    unlockAchievement('first_step')
  }

  persist({ ...snapshot, topics: { ...snapshot.topics, [topicId]: updated } }, topicId)
}

/* ------------------------------------------------------------------ reads */

export function getSnapshot(): ProgressSnapshot {
  return snapshot
}

export function getTopicProgress(topicId: string): TopicProgress | undefined {
  return snapshot.topics[topicId]
}

export function getStatus(topicId: string): TopicStatus {
  return snapshot.topics[topicId]?.status ?? 'not-started'
}

export function getCompletionRatio(topicId: string): number {
  const entry = snapshot.topics[topicId]
  if (!entry) return 0
  if (entry.status === 'completed') return 1
  const byInteraction = Math.min(entry.interactions / COMPLETE_INTERACTIONS, 1)
  const byTime = Math.min(entry.timeSpentMs / COMPLETE_TIME_MS, 1)
  return Math.max(0.08, (byInteraction * 0.7 + byTime * 0.3) * 0.95)
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/* ----------------------------------------------------------------- writes */

export function openTopic(topicId: string): void {
  upsert(topicId, (entry) => ({
    ...entry,
    sessions: entry.sessions + 1,
    lastOpened: new Date().toISOString(),
    status: entry.status === 'not-started' ? 'in-progress' : entry.status,
  }))
  persist({ ...snapshot, lastTopicId: topicId })

  const openedCount = Object.keys(snapshot.topics).length
  if (openedCount >= 5) unlockAchievement('explorer_5')
  if (openedCount >= 15) unlockAchievement('explorer_15')
}

export function recordInteraction(topicId: string, count = 1): void {
  upsert(topicId, (entry) => ({ ...entry, interactions: entry.interactions + count }))
  unlockAchievement('first_experiment')

  const totalInteractions = Object.values(snapshot.topics).reduce((sum, e) => sum + e.interactions, 0)
  if (totalInteractions >= 50) unlockAchievement('experiments_50')
  if (totalInteractions >= 150) unlockAchievement('experiments_150')
}

export function addTimeSpent(topicId: string, ms: number): void {
  if (ms <= 0) return
  upsert(topicId, (entry) => ({ ...entry, timeSpentMs: entry.timeSpentMs + ms }))

  const totalTime = Object.values(snapshot.topics).reduce((sum, e) => sum + e.timeSpentMs, 0)
  if (totalTime >= 30 * 60 * 1000) unlockAchievement('time_scholar')
}

export function markCompleted(topicId: string): void {
  upsert(topicId, (entry) => ({ ...entry, status: 'completed' }))
}

export function reopenTopic(topicId: string): void {
  upsert(topicId, (entry) => ({ ...entry, status: entry.interactions >= EXPLORED_INTERACTIONS ? 'explored' : 'in-progress' }))
}

export function resetTopic(topicId: string): void {
  const topics = { ...snapshot.topics }
  delete topics[topicId]
  persist({ ...snapshot, topics })
}

export function resetAll(): void {
  persist({ topics: {}, updatedAt: new Date().toISOString() })
}

/* --------------------------------------------------------------- summary */

export interface ProgressSummary {
  started: number
  explored: number
  completed: number
  totalInteractions: number
  totalTimeMs: number
}

export function getSummary(): ProgressSummary {
  const entries = Object.values(snapshot.topics)
  return {
    started: entries.length,
    explored: entries.filter((e) => e.status === 'explored' || e.status === 'completed').length,
    completed: entries.filter((e) => e.status === 'completed').length,
    totalInteractions: entries.reduce((sum, e) => sum + e.interactions, 0),
    totalTimeMs: entries.reduce((sum, e) => sum + e.timeSpentMs, 0),
  }
}

export function getRecentTopics(limit = 6): TopicProgress[] {
  return Object.values(snapshot.topics)
    .sort((a, b) => new Date(b.lastOpened).getTime() - new Date(a.lastOpened).getTime())
    .slice(0, limit)
}

export const STATUS_LABELS: Record<TopicStatus, string> = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  explored: 'Explored',
  completed: 'Completed',
}
