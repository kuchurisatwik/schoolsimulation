import { JsonStore } from '../../store/jsonStore.js'

export type TopicStatus = 'not-started' | 'in-progress' | 'explored' | 'completed'

export interface TopicProgress {
  topicId: string
  status: TopicStatus
  interactions: number
  sessions: number
  timeSpentMs: number
  lastOpened: string
}

export interface StudentProgress {
  studentId: string
  topics: Record<string, TopicProgress>
  updatedAt: string
}

interface ProgressFile {
  students: Record<string, StudentProgress>
}

const store = new JsonStore<ProgressFile>('progress.json', () => ({ students: {} }))

const VALID_STATUSES: TopicStatus[] = ['not-started', 'in-progress', 'explored', 'completed']

/** Trusting a client payload blindly is how a store gets corrupted. */
function sanitise(input: unknown): TopicProgress | null {
  if (!input || typeof input !== 'object') return null
  const entry = input as Partial<TopicProgress>
  if (typeof entry.topicId !== 'string' || !entry.topicId) return null
  return {
    topicId: entry.topicId,
    status: VALID_STATUSES.includes(entry.status as TopicStatus) ? (entry.status as TopicStatus) : 'in-progress',
    interactions: Math.max(0, Math.floor(Number(entry.interactions) || 0)),
    sessions: Math.max(0, Math.floor(Number(entry.sessions) || 0)),
    timeSpentMs: Math.max(0, Math.floor(Number(entry.timeSpentMs) || 0)),
    lastOpened: typeof entry.lastOpened === 'string' ? entry.lastOpened : new Date().toISOString(),
  }
}

export const progressService = {
  async get(studentId: string): Promise<StudentProgress> {
    const file = await store.read()
    return file.students[studentId] ?? { studentId, topics: {}, updatedAt: new Date().toISOString() }
  },

  async upsertTopic(studentId: string, payload: unknown): Promise<StudentProgress | null> {
    const entry = sanitise(payload)
    if (!entry) return null

    const file = await store.update((current) => {
      const student = current.students[studentId] ?? {
        studentId,
        topics: {},
        updatedAt: new Date().toISOString(),
      }
      return {
        students: {
          ...current.students,
          [studentId]: {
            ...student,
            topics: { ...student.topics, [entry.topicId]: entry },
            updatedAt: new Date().toISOString(),
          },
        },
      }
    })

    return file.students[studentId]
  },

  async clear(studentId: string): Promise<void> {
    await store.update((current) => {
      const students = { ...current.students }
      delete students[studentId]
      return { students }
    })
  },

  async summary(studentId: string) {
    const student = await this.get(studentId)
    const entries = Object.values(student.topics)
    return {
      studentId,
      started: entries.length,
      explored: entries.filter((e) => e.status === 'explored' || e.status === 'completed').length,
      completed: entries.filter((e) => e.status === 'completed').length,
      totalInteractions: entries.reduce((sum, e) => sum + e.interactions, 0),
      totalTimeMs: entries.reduce((sum, e) => sum + e.timeSpentMs, 0),
    }
  },
}
