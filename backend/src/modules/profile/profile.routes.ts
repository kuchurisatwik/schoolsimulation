import { Router } from 'express'
import { JsonStore } from '../../store/jsonStore.js'

export const profileRouter = Router()
export const notesRouter = Router()
export const classroomRouter = Router()

interface StoredProfile {
  id: string
  name: string
  avatar: string
  targetGrade: string
  xp: number
  level: number
  levelTitle: string
  streak: number
  lastActiveDate: string
  achievements: string[]
  bookmarks: string[]
  quizzesCompleted: number
  perfectQuizzes: number
  missionsCompleted: number
  reportsGenerated: number
  isTeacherMode: boolean
  updatedAt: string
}

const profileStore = new JsonStore<Record<string, StoredProfile>>('profiles.json', () => ({}))
const notesStore = new JsonStore<Record<string, Record<string, { text: string; updatedAt: string }>>>('notes.json', () => ({}))

profileRouter.get('/:studentId', async (req, res) => {
  const store = await profileStore.read()
  const profile = store[req.params.studentId]
  if (!profile) return res.status(404).json({ error: 'Profile not found' })
  res.json(profile)
})

profileRouter.post('/:studentId', async (req, res) => {
  const { studentId } = req.params
  const body = req.body as Partial<StoredProfile>
  const updated = await profileStore.update((curr) => {
    const existing = curr[studentId] ?? {
      id: studentId,
      name: 'Young Scientist',
      avatar: '🧪',
      targetGrade: 'class-9',
      xp: 0,
      level: 1,
      levelTitle: 'Novice Explorer',
      streak: 1,
      lastActiveDate: new Date().toISOString(),
      achievements: [],
      bookmarks: [],
      quizzesCompleted: 0,
      perfectQuizzes: 0,
      missionsCompleted: 0,
      reportsGenerated: 0,
      isTeacherMode: false,
      updatedAt: new Date().toISOString(),
    }

    curr[studentId] = {
      ...existing,
      ...body,
      id: studentId,
      updatedAt: new Date().toISOString(),
    }
    return curr
  })

  res.json(updated[studentId])
})

notesRouter.get('/:studentId', async (req, res) => {
  const store = await notesStore.read()
  res.json(store[req.params.studentId] ?? {})
})

notesRouter.post('/:studentId', async (req, res) => {
  const { studentId } = req.params
  const { topicId, text } = req.body as { topicId?: string; text?: string }
  if (!topicId) return res.status(400).json({ error: 'Missing topicId' })

  const updated = await notesStore.update((curr) => {
    if (!curr[studentId]) curr[studentId] = {}
    if (text && text.trim()) {
      curr[studentId][topicId] = { text, updatedAt: new Date().toISOString() }
    } else {
      delete curr[studentId][topicId]
    }
    return curr
  })

  res.json(updated[studentId])
})

classroomRouter.get('/analytics', async (_req, res) => {
  const profiles = await profileStore.read()
  const studentList = Object.values(profiles)
  const totalStudents = studentList.length
  const totalMissions = studentList.reduce((sum, s) => sum + (s.missionsCompleted || 0), 0)
  const totalQuizzes = studentList.reduce((sum, s) => sum + (s.quizzesCompleted || 0), 0)

  res.json({
    totalStudents,
    totalMissions,
    totalQuizzes,
    students: studentList,
    generatedAt: new Date().toISOString(),
  })
})
