/**
 * The backend reads the very same content modules the frontend renders.
 *
 * Importing them keeps a single source of truth: a topic is authored once, in
 * `src/data/topics/`, and both the bundled app and this API serve it. There is
 * no second copy to drift out of date.
 */
export {
  classes,
  subjects,
  topics,
  simulationCatalog,
  getClass,
  getSubject,
  getTopic,
  getTopics,
  getTopicsForClass,
  getSubjectsForClass,
  getRelatedTopics,
  getTopicsUsingSimulation,
  getClassCounts,
  getSubjectCounts,
  getPlatformCounts,
  getSimulationSummary,
} from '../../../src/data/index.js'

export type { ClassId, SubjectId, Topic } from '../../../src/data/types.js'
