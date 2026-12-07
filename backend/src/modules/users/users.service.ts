import { JsonStore } from '../../store/jsonStore.js'

/**
 * Students, kept deliberately anonymous.
 *
 * The app needs no login: the client generates a random id, stores it locally,
 * and this module records nothing beyond a display name and the class the
 * student picked. No email, no personal details.
 */
export interface Student {
  id: string
  displayName: string
  classId?: string
  createdAt: string
}

interface UsersFile {
  students: Record<string, Student>
}

const store = new JsonStore<UsersFile>('users.json', () => ({ students: {} }))

export const usersService = {
  async get(id: string): Promise<Student | undefined> {
    return (await store.read()).students[id]
  },

  /** Returns the existing student or registers a new anonymous one. */
  async ensure(id: string, displayName?: string, classId?: string): Promise<Student> {
    const file = await store.read()
    const existing = file.students[id]
    if (existing) {
      if (!displayName && !classId) return existing
      const merged: Student = {
        ...existing,
        displayName: displayName ?? existing.displayName,
        classId: classId ?? existing.classId,
      }
      await store.update((current) => ({ students: { ...current.students, [id]: merged } }))
      return merged
    }

    const student: Student = {
      id,
      displayName: displayName ?? 'Student',
      classId,
      createdAt: new Date().toISOString(),
    }
    await store.update((current) => ({ students: { ...current.students, [id]: student } }))
    return student
  },
}
