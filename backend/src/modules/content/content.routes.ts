import { Router } from 'express'
import { getTopic } from '../catalog.js'

export const contentRouter = Router()

/**
 * GET /api/content/:topicId
 *
 * The full information-panel payload for a topic. Kept separate from
 * `/topics` because lists never need it — cards want a summary, the learning
 * screen wants everything.
 */
contentRouter.get('/:topicId', (req, res) => {
  const topic = getTopic(req.params.topicId)
  if (!topic) return res.status(404).json({ error: 'Topic content not found' })

  return res.json({
    topicId: topic.id,
    classId: topic.classId,
    subjectId: topic.subjectId,
    title: topic.title,
    overview: topic.overview,
    learningObjectives: topic.learningObjectives,
    keyConcepts: topic.keyConcepts,
    importantPoints: topic.importantPoints,
    formulas: topic.formulas,
    variables: topic.variables,
    examples: topic.examples,
    applications: topic.applications,
    commonMistakes: topic.commonMistakes,
    didYouKnow: topic.didYouKnow,
    keyTakeaway: topic.keyTakeaway,
  })
})
