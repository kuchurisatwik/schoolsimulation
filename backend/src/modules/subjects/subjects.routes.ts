import { Router } from 'express'
import { getSubject, getSubjectCounts, subjects } from '../catalog.js'
import type { ClassId, SubjectId } from '../catalog.js'

export const subjectsRouter = Router()

/** GET /api/subjects — the platform's subject definitions. */
subjectsRouter.get('/', (_req, res) => {
  res.json(subjects)
})

/**
 * GET /api/subjects/:subjectId?classId=class-8
 * Counts are class-scoped when a classId is supplied.
 */
subjectsRouter.get('/:subjectId', (req, res) => {
  const subject = getSubject(req.params.subjectId)
  if (!subject) return res.status(404).json({ error: 'Subject not found' })

  const classId = req.query.classId as ClassId | undefined
  return res.json({
    ...subject,
    counts: classId ? getSubjectCounts(classId, subject.id as SubjectId) : undefined,
  })
})
