import type { AnySimulationDefinition } from './core/types'

import { cellExplorer } from './simulations/cell-explorer'
import { changeLab } from './simulations/change-lab'
import { coulombField } from './simulations/coulomb-field'
import { derivativeExplorer } from './simulations/derivative-explorer'
import { geometryShapes } from './simulations/geometry-shapes'
import { heatTransfer } from './simulations/heat-transfer'
import { kinematicsGraphs } from './simulations/kinematics-graphs'
import { linesAngles } from './simulations/lines-angles'
import { moleLab } from './simulations/mole-lab'
import { motionMeasurement } from './simulations/motion-measurement'
import { newtonsSecondLaw } from './simulations/newtons-second-law'
import { ohmsLaw } from './simulations/ohms-law'
import { pendulumShm } from './simulations/pendulum-shm'
import { phLab } from './simulations/ph-lab'
import { photosynthesis } from './simulations/photosynthesis'
import { pressureSim } from './simulations/pressure'
import { probabilityLab } from './simulations/probability-lab'
import { quadraticExplorer } from './simulations/quadratic-explorer'
import { rayOptics } from './simulations/ray-optics'
import { reactionLab } from './simulations/reaction-lab'
import { searchVisualizer } from './simulations/search-visualizer'
import { sortingVisualizer } from './simulations/sorting-visualizer'
import { statesOfMatter } from './simulations/states-of-matter'
import { unitCircle } from './simulations/unit-circle'

/**
 * The simulation library.
 *
 * Adding a simulation is: write one file in `simulations/`, import it here,
 * and point a topic's `simulationId` at it. No page, route or component needs
 * to change.
 */
const definitions: AnySimulationDefinition[] = [
  newtonsSecondLaw,
  motionMeasurement,
  pendulumShm,
  kinematicsGraphs,
  pressureSim,
  heatTransfer,
  ohmsLaw,
  rayOptics,
  coulombField,
  changeLab,
  statesOfMatter,
  reactionLab,
  phLab,
  moleLab,
  photosynthesis,
  cellExplorer,
  geometryShapes,
  linesAngles,
  unitCircle,
  quadraticExplorer,
  derivativeExplorer,
  probabilityLab,
  sortingVisualizer,
  searchVisualizer,
]

const byId = new Map(definitions.map((def) => [def.id, def]))

export function getSimulation(id: string | undefined): AnySimulationDefinition | undefined {
  if (!id) return undefined
  return byId.get(id)
}

export function listSimulations(): AnySimulationDefinition[] {
  return definitions
}

export function hasSimulation(id: string | undefined): boolean {
  return Boolean(id && byId.has(id))
}
