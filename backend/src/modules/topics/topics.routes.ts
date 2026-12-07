import { Router } from 'express'
import { getRelatedTopics, getTopic, topics } from '../catalog.js'
import type { Topic } from '../catalog.js'

export const topicsRouter = Router()

/** Card-sized projection — the list endpoints never ship the full content. */
function toSummary(topic: Topic) {
  return {
    id: topic.id,
    classId: topic.classId,
    subjectId: topic.subjectId,
    title: topic.title,
    description: topic.description,
    difficulty: topic.difficulty,
    estimatedTime: topic.estimatedTime,
    simulationId: topic.simulationId,
    conceptId: topic.conceptId,
    tags: topic.tags,
  }
}

/** GET /api/topics?classId=&subjectId=&q= */
topicsRouter.get('/', (req, res) => {
  const { classId, subjectId, q } = req.query as Record<string, string | undefined>
  const needle = q?.trim().toLowerCase()

  const list = topics.filter((topic) => {
    if (classId && topic.classId !== classId) return false
    if (subjectId && topic.subjectId !== subjectId) return false
    if (!needle) return true
    return (
      topic.title.toLowerCase().includes(needle) ||
      topic.description.toLowerCase().includes(needle) ||
      topic.tags.some((tag) => tag.includes(needle))
    )
  })

  res.json(list.map(toSummary))
})

/** GET /api/topics/:topicId — summary plus related topics in other classes. */
topicsRouter.get('/:topicId', (req, res) => {
  const topic = getTopic(req.params.topicId)
  if (!topic) return res.status(404).json({ error: 'Topic not found' })
  return res.json({
    ...toSummary(topic),
    related: getRelatedTopics(topic).map(toSummary),
  })
})
