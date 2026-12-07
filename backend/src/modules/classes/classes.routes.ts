import { Router } from 'express'
import { classes, getClass, getClassCounts, getSubjectsForClass } from '../catalog.js'
import type { ClassId } from '../catalog.js'

export const classesRouter = Router()

/** GET /api/classes — every class with its derived counts. */
classesRouter.get('/', (_req, res) => {
  res.json(
    classes.map((level) => ({
      ...level,
      counts: getClassCounts(level.id),
    })),
  )
})

/** GET /api/classes/:classId */
classesRouter.get('/:classId', (req, res) => {
  const level = getClass(req.params.classId)
  if (!level) return res.status(404).json({ error: 'Class not found' })
  return res.json({ ...level, counts: getClassCounts(level.id) })
})

/** GET /api/classes/:classId/subjects — only subjects that have content. */
classesRouter.get('/:classId/subjects', (req, res) => {
  const level = getClass(req.params.classId)
  if (!level) return res.status(404).json({ error: 'Class not found' })
  return res.json(getSubjectsForClass(req.params.classId as ClassId))
})
