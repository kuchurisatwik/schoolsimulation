import { api } from './apiClient'

const STORAGE_KEY = 'labmate.notes.v1'
const STUDENT_KEY = 'labmate.studentId'

export type NotesFile = Record<string, { text: string; updatedAt: string }>

function getStudentId(): string {
  if (typeof window === 'undefined') return 'student-guest'
  let id = localStorage.getItem(STUDENT_KEY)
  if (!id) {
    id = `student-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(STUDENT_KEY, id)
  }
  return id
}

function load(): NotesFile {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as NotesFile
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

let cache: NotesFile | null = null

function file(): NotesFile {
  if (!cache) cache = load()
  return cache
}

export function getNote(topicId: string): string {
  return file()[topicId]?.text ?? ''
}

export function getNoteUpdatedAt(topicId: string): string | undefined {
  return file()[topicId]?.updatedAt
}

export function saveNote(topicId: string, text: string): void {
  const next = { ...file() }
  if (text.trim()) {
    next[topicId] = { text, updatedAt: new Date().toISOString() }
  } else {
    delete next[topicId]
  }
  cache = next
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Out of storage
    }
  }

  // Backup to backend
  void api.post(`/notes/${getStudentId()}`, { topicId, text })
}

export function countNotes(): number {
  return Object.keys(file()).length
}

export function getAllNotes(): NotesFile {
  return { ...file() }
}
