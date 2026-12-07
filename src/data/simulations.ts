import { listSimulations } from '../simulation-engine/registry'
import type { SimulationSummary } from './types'

/**
 * Catalog view of the simulation library.
 *
 * The engine registry is the single source of truth for a simulation — this
 * file only projects the metadata the content layer needs (for search, counts
 * and cards), so nothing is duplicated.
 */
export const simulationCatalog: SimulationSummary[] = listSimulations().map((sim) => ({
  id: sim.id,
  title: sim.title,
  summary: sim.summary,
  subjectId: sim.subjectId,
  tags: sim.tags,
}))

export function getSimulationSummary(id: string | undefined): SimulationSummary | undefined {
  if (!id) return undefined
  return simulationCatalog.find((sim) => sim.id === id)
}
