import { Router } from 'express'
import { getTopic } from '../catalog.js'
import { progressService } from './progress.service.js'

export const progressRouter = Router()

/** GET /api/progress/:studentId */
progressRouter.get('/:studentId', async (req, res) => {
  res.json(await progressService.get(req.params.studentId))
})

/** GET /api/progress/:studentId/summary */
progressRouter.get('/:studentId/summary', async (req, res) => {
  res.json(await progressService.summary(req.params.studentId))
})

/** POST /api/progress/:studentId — upsert one topic's progress. */
progressRouter.post('/:studentId', async (req, res) => {
  const body = req.body as { topicId?: string }
  if (body?.topicId && !getTopic(body.topicId)) {
    return res.status(400).json({ error: 'Unknown topicId' })
  }
  const updated = await progressService.upsertTopic(req.params.studentId, req.body)
  if (!updated) return res.status(400).json({ error: 'Invalid progress payload' })
  return res.json(updated)
})

/** DELETE /api/progress/:studentId */
progressRouter.delete('/:studentId', async (req, res) => {
  await progressService.clear(req.params.studentId)
  res.status(204).end()
})
