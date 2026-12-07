import { Router } from 'express'
import { getSimulationSummary, getTopicsUsingSimulation, simulationCatalog } from '../catalog.js'

export const simulationsRouter = Router()

/**
 * GET /api/simulations
 *
 * Metadata only. A simulation's behaviour lives in the engine on the client —
 * this endpoint exists so the library, search and analytics can reason about
 * which labs exist and which topics use them.
 */
simulationsRouter.get('/', (req, res) => {
  const subjectId = req.query.subjectId as string | undefined
  const list = subjectId ? simulationCatalog.filter((sim) => sim.subjectId === subjectId) : simulationCatalog
  res.json(
    list.map((sim) => ({
      ...sim,
      usedByTopicIds: getTopicsUsingSimulation(sim.id).map((topic) => topic.id),
    })),
  )
})

/** GET /api/simulations/:simulationId */
simulationsRouter.get('/:simulationId', (req, res) => {
  const simulation = getSimulationSummary(req.params.simulationId)
  if (!simulation) return res.status(404).json({ error: 'Simulation not found' })
  return res.json({
    ...simulation,
    usedBy: getTopicsUsingSimulation(simulation.id).map((topic) => ({
      id: topic.id,
      title: topic.title,
      classId: topic.classId,
      subjectId: topic.subjectId,
    })),
  })
})
