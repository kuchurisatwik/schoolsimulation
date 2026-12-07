import { Router } from 'express'
import { getClass } from '../catalog.js'
import { usersService } from './users.service.js'

export const usersRouter = Router()

/** GET /api/users/:studentId */
usersRouter.get('/:studentId', async (req, res) => {
  const student = await usersService.get(req.params.studentId)
  if (!student) return res.status(404).json({ error: 'Student not found' })
  return res.json(student)
})

/** POST /api/users — register or update an anonymous student. */
usersRouter.post('/', async (req, res) => {
  const { id, displayName, classId } = req.body as { id?: string; displayName?: string; classId?: string }
  if (!id || typeof id !== 'string') return res.status(400).json({ error: 'id is required' })
  if (classId && !getClass(classId)) return res.status(400).json({ error: 'Unknown classId' })
  return res.json(await usersService.ensure(id, displayName, classId))
})
