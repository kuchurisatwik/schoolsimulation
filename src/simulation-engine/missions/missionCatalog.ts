export interface Mission {
  id: string
  simulationId: string
  title: string
  description: string
  hint: string
  xpReward: number
  /** Predicate evaluated against current simulation state, time, or interactions */
  isCompleted: (state: Record<string, unknown>, time: number, interactions: number) => boolean
}

export const SIMULATION_MISSIONS: Record<string, Mission[]> = {
  'ohms-law': [
    {
      id: 'ohm_1',
      simulationId: 'ohms-law',
      title: 'Target 0.50 A Current',
      description: 'Adjust supply voltage and resistor R₁ so that circuit current is exactly 0.50 A (±0.05 A).',
      hint: 'Use Ohm’s law: I = V / R. If V = 10V, set R₁ = 20Ω.',
      xpReward: 50,
      isCompleted: (state) => {
        const i = Number(state.current)
        return !isNaN(i) && Math.abs(i - 0.5) <= 0.05
      },
    },
    {
      id: 'ohm_2',
      simulationId: 'ohms-law',
      title: 'High Power Load (>15 W)',
      description: 'Generate over 15 Watts of circuit power without burning out the resistor.',
      hint: 'Power P = V × I = V² / R. Increase voltage while keeping R reasonable.',
      xpReward: 60,
      isCompleted: (state) => {
        const p = Number(state.power)
        const burnt = Boolean(state.burnt)
        return !burnt && !isNaN(p) && p >= 15
      },
    },
    {
      id: 'ohm_3',
      simulationId: 'ohms-law',
      title: 'Parallel Circuit Equivalent',
      description: 'Turn on the second resistor (R₂), switch wiring to Parallel, and make total resistance < 15 Ω.',
      hint: 'In parallel: 1/R_total = 1/R₁ + 1/R₂. Try R₁ = 20Ω and R₂ = 20Ω.',
      xpReward: 70,
      isCompleted: (state) => {
        const useSecond = Boolean(state.useSecond)
        const wiring = String(state.wiring)
        const totalR = Number(state.totalR)
        return useSecond && wiring === 'parallel' && !isNaN(totalR) && totalR < 15
      },
    },
  ],

  'newtons-second-law': [
    {
      id: 'newton_1',
      simulationId: 'newtons-second-law',
      title: 'Target Acceleration (5.0 m/s²)',
      description: 'Set Applied Force and Cart Mass so the acceleration reaches exactly 5.0 m/s² (±0.3 m/s²).',
      hint: 'a = F / m. For instance, Force = 20 N on a 4 kg mass.',
      xpReward: 50,
      isCompleted: (state) => {
        const a = Number(state.acceleration)
        return !isNaN(a) && Math.abs(a - 5.0) <= 0.3
      },
    },
    {
      id: 'newton_2',
      simulationId: 'newtons-second-law',
      title: 'Heavy Hauler (Mass ≥ 8 kg)',
      description: 'Set Mass to at least 8 kg and achieve an acceleration of at least 2.5 m/s².',
      hint: 'To accelerate a heavy mass quickly, you need a substantial forward force (F ≥ 20 N).',
      xpReward: 60,
      isCompleted: (state) => {
        const m = Number(state.mass)
        const a = Number(state.acceleration)
        return !isNaN(m) && !isNaN(a) && m >= 8 && a >= 2.5
      },
    },
    {
      id: 'newton_3',
      simulationId: 'newtons-second-law',
      title: 'Overcome Static Friction',
      description: 'Set surface friction to Medium or High, then apply sufficient force to set the cart in motion.',
      hint: 'The force must exceed the maximum static friction f_s = μ × m × g.',
      xpReward: 60,
      isCompleted: (state) => {
        const speed = Number(state.speed ?? state.velocity)
        const friction = Number(state.friction ?? state.mu)
        return !isNaN(speed) && speed > 1 && friction > 0.1
      },
    },
  ],

  'motion-measurement': [
    {
      id: 'motion_1',
      simulationId: 'motion-measurement',
      title: 'Speed Calculator (8.0 m/s)',
      description: 'Set distance and time to obtain a speed of 8.0 m/s (±0.5 m/s).',
      hint: 'Speed = Distance / Time. Try 40 m in 5 s or 80 m in 10 s.',
      xpReward: 50,
      isCompleted: (state) => {
        const s = Number(state.speed)
        return !isNaN(s) && Math.abs(s - 8.0) <= 0.5
      },
    },
    {
      id: 'motion_2',
      simulationId: 'motion-measurement',
      title: 'Long Distance Run (≥ 100 m)',
      description: 'Select a distance of 100 m or more and measure the travel duration.',
      hint: 'Adjust the track length or distance slider to its upper range.',
      xpReward: 50,
      isCompleted: (state) => {
        const d = Number(state.distance)
        return !isNaN(d) && d >= 100
      },
    },
  ],

  'ray-optics': [
    {
      id: 'optics_1',
      simulationId: 'ray-optics',
      title: 'Normal Incidence (0° Deviation)',
      description: 'Set the angle of incidence to 0° (perpendicular) and observe straight-through transmission.',
      hint: 'When light strikes a surface perpendicularly, the angle of refraction is also 0°.',
      xpReward: 50,
      isCompleted: (state) => {
        const angle = Number(state.angle ?? state.incidentAngle)
        return !isNaN(angle) && Math.abs(angle) <= 2
      },
    },
    {
      id: 'optics_2',
      simulationId: 'ray-optics',
      title: 'Critical Angle & Total Internal Reflection',
      description: 'Select Glass to Air medium and increase angle above 42° to trigger Total Internal Reflection.',
      hint: 'When traveling from denser to rarer medium beyond critical angle, all light reflects inside.',
      xpReward: 70,
      isCompleted: (state) => {
        const tir = Boolean(state.tir ?? state.totalInternalReflection)
        const angle = Number(state.angle ?? state.incidentAngle)
        return tir || (angle >= 43 && state.medium === 'glass')
      },
    },
  ],

  'ph-lab': [
    {
      id: 'ph_1',
      simulationId: 'ph-lab',
      title: 'Perfect Neutrality (pH 7.0)',
      description: 'Dilute or balance the solution until the pH indicator reads exactly 7.0 (±0.2).',
      hint: 'Pure water or equal acid-base neutralization creates pH 7.',
      xpReward: 50,
      isCompleted: (state) => {
        const ph = Number(state.ph)
        return !isNaN(ph) && Math.abs(ph - 7.0) <= 0.2
      },
    },
    {
      id: 'ph_2',
      simulationId: 'ph-lab',
      title: 'Strong Acidic Environment (pH ≤ 2.5)',
      description: 'Create a strongly acidic solution with pH below 2.5.',
      hint: 'Add concentrated battery acid or hydrochloric acid.',
      xpReward: 50,
      isCompleted: (state) => {
        const ph = Number(state.ph)
        return !isNaN(ph) && ph <= 2.5
      },
    },
  ],

  'photosynthesis': [
    {
      id: 'photo_1',
      simulationId: 'photosynthesis',
      title: 'Maximum Rate of Photosynthesis',
      description: 'Set Light Intensity ≥ 80% and CO₂ concentration ≥ 70% to maximize oxygen bubble production.',
      hint: 'Both light and carbon dioxide are key limiting factors for photosynthesis.',
      xpReward: 60,
      isCompleted: (state) => {
        const light = Number(state.lightIntensity ?? state.light)
        const co2 = Number(state.co2Concentration ?? state.co2)
        return light >= 80 && co2 >= 70
      },
    },
  ],

  'quadratic-explorer': [
    {
      id: 'quad_1',
      simulationId: 'quadratic-explorer',
      title: 'Two Real Distinct Roots',
      description: 'Set coefficients a, b, c so that the Discriminant D = b² - 4ac is greater than 20.',
      hint: 'Make b large or choose opposite signs for a and c (e.g. a=1, b=4, c=-5).',
      xpReward: 50,
      isCompleted: (state) => {
        const d = Number(state.discriminant ?? state.d)
        return !isNaN(d) && d >= 20
      },
    },
    {
      id: 'quad_2',
      simulationId: 'quadratic-explorer',
      title: 'Inverted Parabola (Maximum Vertex)',
      description: 'Set coefficient a to a negative value so the parabola opens downward.',
      hint: 'When a < 0, the curve reaches a highest point (maximum vertex).',
      xpReward: 50,
      isCompleted: (state) => {
        const a = Number(state.a)
        return !isNaN(a) && a < 0
      },
    },
  ],

  'sorting-visualizer': [
    {
      id: 'sort_1',
      simulationId: 'sorting-visualizer',
      title: 'Complete an Array Sort',
      description: 'Run the sorting algorithm until all elements are in sorted order.',
      hint: 'Pick an algorithm (e.g., QuickSort or BubbleSort) and click Play.',
      xpReward: 50,
      isCompleted: (state) => Boolean(state.sorted || state.isSorted || state.complete),
    },
  ],

  'search-visualizer': [
    {
      id: 'search_1',
      simulationId: 'search-visualizer',
      title: 'Binary Search Discovery',
      description: 'Perform a Binary Search and observe how the search space halves on every step.',
      hint: 'Select Binary Search and enter a target value.',
      xpReward: 50,
      isCompleted: (state) => Boolean(state.found || state.complete),
    },
  ],

  'states-of-matter': [
    {
      id: 'matter_1',
      simulationId: 'states-of-matter',
      title: 'Gas Phase Transition',
      description: 'Increase temperature or heat source until all molecules vaporise and enter the high-kinetic gas phase.',
      hint: 'Raise temperature above the boiling point (> 373 K or > 100°C).',
      xpReward: 50,
      isCompleted: (state) => {
        const temp = Number(state.temperature ?? state.temp)
        const phase = String(state.state ?? state.phase)
        return temp >= 373 || phase === 'gas'
      },
    },
    {
      id: 'matter_2',
      simulationId: 'states-of-matter',
      title: 'Solid Freezing Point',
      description: 'Cool down the system until molecules lock into a solid crystalline arrangement.',
      hint: 'Lower temperature below 273 K (0°C).',
      xpReward: 50,
      isCompleted: (state) => {
        const temp = Number(state.temperature ?? state.temp)
        const phase = String(state.state ?? state.phase)
        return (temp > 0 && temp <= 273) || phase === 'solid'
      },
    },
  ],

  'kinematics-graphs': [
    {
      id: 'kin_1',
      simulationId: 'kinematics-graphs',
      title: 'Uniform Acceleration Run',
      description: 'Set initial velocity u ≥ 5 m/s and constant acceleration a ≥ 2 m/s² and run for at least 5 seconds.',
      hint: 'Adjust u and a sliders, then start the motion graph.',
      xpReward: 50,
      isCompleted: (state, time) => {
        const u = Number(state.u ?? state.initialVelocity)
        const a = Number(state.a ?? state.acceleration)
        return u >= 4 && a >= 1.5 && time >= 4
      },
    },
    {
      id: 'kin_2',
      simulationId: 'kinematics-graphs',
      title: 'Braking to a Complete Stop',
      description: 'Set a positive initial velocity with negative acceleration (deceleration) to bring the velocity to zero.',
      hint: 'Try u = 10 m/s with a = -2 m/s².',
      xpReward: 60,
      isCompleted: (state) => {
        const a = Number(state.a ?? state.acceleration)
        const v = Number(state.v ?? state.velocity)
        return a < 0 && Math.abs(v) <= 0.5
      },
    },
  ],

  'pendulum-shm': [
    {
      id: 'pend_1',
      simulationId: 'pendulum-shm',
      title: 'Moon Gravity Oscillation',
      description: 'Switch the gravitational environment to the Moon (g ≈ 1.62 m/s²) and observe the lengthened oscillation period.',
      hint: 'Select the Moon environment preset.',
      xpReward: 50,
      isCompleted: (state) => {
        const g = Number(state.g ?? state.gravity)
        const planet = String(state.planet ?? state.environment)
        return (g > 1.4 && g < 1.8) || planet === 'moon'
      },
    },
    {
      id: 'pend_2',
      simulationId: 'pendulum-shm',
      title: 'Jupiter High-Gravity Period',
      description: 'Switch gravity to Jupiter (g ≈ 24.8 m/s²) to observe rapid small-period oscillation.',
      hint: 'Select the Jupiter environment preset.',
      xpReward: 50,
      isCompleted: (state) => {
        const g = Number(state.g ?? state.gravity)
        const planet = String(state.planet ?? state.environment)
        return g > 20 || planet === 'jupiter'
      },
    },
  ],

  'mole-lab': [
    {
      id: 'mole_1',
      simulationId: 'mole-lab',
      title: 'Stoichiometric Equivalence',
      description: 'Balance reactant quantities so that both reagents react with zero limiting residue.',
      hint: 'Set mole ratio exactly matching the stoichiometric coefficients (e.g. 2 mol A and 1 mol B for 2A + B → C).',
      xpReward: 60,
      isCompleted: (state) => Boolean(state.balanced || state.complete || state.limiting === 'none'),
    },
  ],

  'coulomb-field': [
    {
      id: 'coulomb_1',
      simulationId: 'coulomb-field',
      title: 'Electric Dipole Configuration',
      description: 'Place one positive charge (+q) and one negative charge (-q) to observe closed electric dipole field lines.',
      hint: 'Set Charge 1 positive and Charge 2 negative.',
      xpReward: 50,
      isCompleted: (state) => {
        const q1 = Number(state.q1 ?? state.charge1)
        const q2 = Number(state.q2 ?? state.charge2)
        return q1 > 0 && q2 < 0
      },
    },
    {
      id: 'coulomb_2',
      simulationId: 'coulomb-field',
      title: 'Like Charge Repulsion Peak',
      description: 'Set two positive charges of magnitude ≥ 5 µC and separate them to observe the neutral point in between.',
      hint: 'Set both q₁ and q₂ ≥ +5 µC.',
      xpReward: 50,
      isCompleted: (state) => {
        const q1 = Number(state.q1 ?? state.charge1)
        const q2 = Number(state.q2 ?? state.charge2)
        return q1 >= 4 && q2 >= 4
      },
    },
  ],

  'derivative-explorer': [
    {
      id: 'deriv_1',
      simulationId: 'derivative-explorer',
      title: 'Find a Stationary Turning Point',
      description: 'Drag the tangent probe to a local maximum or minimum where the slope dy/dx = 0 (±0.05).',
      hint: 'Locate the crest or trough of the curve where the tangent line is completely horizontal.',
      xpReward: 60,
      isCompleted: (state) => {
        const slope = Number(state.slope ?? state.derivative ?? state.dydx)
        return !isNaN(slope) && Math.abs(slope) <= 0.05
      },
    },
  ],

  'unit-circle': [
    {
      id: 'trig_1',
      simulationId: 'unit-circle',
      title: 'The 45° Symmetry Point',
      description: 'Rotate angle θ to 45° (π/4 rad) where sin θ = cos θ ≈ 0.707.',
      hint: 'Drag the cursor to exactly 45° (±2°).',
      xpReward: 50,
      isCompleted: (state) => {
        const angle = Number(state.angleDeg ?? state.angle ?? state.theta)
        return !isNaN(angle) && Math.abs((angle % 360) - 45) <= 3
      },
    },
    {
      id: 'trig_2',
      simulationId: 'unit-circle',
      title: 'Right Angle (90°)',
      description: 'Rotate angle θ to 90° (π/2 rad) where sin θ = 1 and cos θ = 0.',
      hint: 'Position the ray on the positive y-axis.',
      xpReward: 50,
      isCompleted: (state) => {
        const angle = Number(state.angleDeg ?? state.angle ?? state.theta)
        return !isNaN(angle) && Math.abs((angle % 360) - 90) <= 3
      },
    },
  ],

  'geometry-shapes': [
    {
      id: 'geo_1',
      simulationId: 'geometry-shapes',
      title: 'Right-Angled Triangle Verification',
      description: 'Construct or select a right-angled triangle and verify that a² + b² = c².',
      hint: 'Set one angle to 90° or select the Right Triangle preset.',
      xpReward: 50,
      isCompleted: (state) => {
        const isRight = Boolean(state.isRightAngle ?? state.rightAngle)
        const angle = Number(state.angleA ?? state.angle)
        return isRight || Math.abs(angle - 90) <= 2
      },
    },
  ],

  'lines-angles': [
    {
      id: 'lines_1',
      simulationId: 'lines-angles',
      title: 'Perpendicular Intersection',
      description: 'Adjust the intersecting lines until all four vertically opposite angles equal 90°.',
      hint: 'Make the intersection angle 90° (±2°).',
      xpReward: 50,
      isCompleted: (state) => {
        const angle = Number(state.angle ?? state.theta)
        return !isNaN(angle) && Math.abs(angle - 90) <= 2
      },
    },
  ],

  'reaction-lab': [
    {
      id: 'react_1',
      simulationId: 'reaction-lab',
      title: 'Catalytic Rate Boost',
      description: 'Add a catalyst to the reaction vessel and observe a significant increase in reaction rate.',
      hint: 'Toggle the Catalyst switch to Active.',
      xpReward: 50,
      isCompleted: (state) => Boolean(state.hasCatalyst ?? state.catalyst),
    },
    {
      id: 'react_2',
      simulationId: 'reaction-lab',
      title: 'High Thermal Activation (>340 K)',
      description: 'Raise the reaction temperature above 340 K to accelerate effective molecular collisions.',
      hint: 'Turn up the heat control slider.',
      xpReward: 50,
      isCompleted: (state) => {
        const temp = Number(state.temperature ?? state.temp)
        return temp >= 340
      },
    },
  ],

  'cell-explorer': [
    {
      id: 'cell_1',
      simulationId: 'cell-explorer',
      title: 'Plant Cell Wall Inspection',
      description: 'Switch cell type to Plant and inspect the chloroplast and cellulose cell wall.',
      hint: 'Select the Plant Cell mode.',
      xpReward: 50,
      isCompleted: (state) => {
        const type = String(state.cellType ?? state.type)
        return type === 'plant'
      },
    },
    {
      id: 'cell_2',
      simulationId: 'cell-explorer',
      title: 'Animal Cell Organelles',
      description: 'Switch to Animal Cell and identify the nucleus and mitochondria.',
      hint: 'Select the Animal Cell mode.',
      xpReward: 50,
      isCompleted: (state) => {
        const type = String(state.cellType ?? state.type)
        return type === 'animal'
      },
    },
  ],

  'probability-lab': [
    {
      id: 'prob_1',
      simulationId: 'probability-lab',
      title: 'Law of Large Numbers Convergence',
      description: 'Simulate over 100 trials to observe experimental frequency converging to theoretical probability.',
      hint: 'Run 100 or 1000 roll batch trials.',
      xpReward: 60,
      isCompleted: (state) => {
        const trials = Number(state.totalTrials ?? state.trials ?? state.count)
        return !isNaN(trials) && trials >= 100
      },
    },
  ],
}

/** Fallback missions for any simulation that doesn't have specialized missions */
export function getMissionsForSimulation(simId: string | undefined): Mission[] {
  if (!simId) return []
  if (SIMULATION_MISSIONS[simId]) {
    return SIMULATION_MISSIONS[simId]
  }

  return [
    {
      id: `${simId}_explore_1`,
      simulationId: simId,
      title: 'Active Exploration',
      description: 'Interact with at least 5 different slider or control settings.',
      hint: 'Try moving the sliders to both minimum and maximum values.',
      xpReward: 40,
      isCompleted: (_state, _time, interactions) => interactions >= 5,
    },
    {
      id: `${simId}_explore_2`,
      simulationId: simId,
      title: 'Continuous Observation',
      description: 'Run the simulation for over 10 seconds of simulated time.',
      hint: 'Press Play and watch the state evolve.',
      xpReward: 50,
      isCompleted: (_state, time) => time >= 10,
    },
  ]
}
