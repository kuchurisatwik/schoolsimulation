import type { Topic } from '../types'

export const class11Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 11 - PHYSICS (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c11-phy-units-and-measurements',
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Units, Dimensions and Error Analysis',
    description: 'Master SI base units, dimensional analysis, principle of homogeneity, significant figures, systematic/random errors, and fractional propagation.',
    estimatedTime: 22,
    conceptId: 'motion',
    ncertChapters: [2],
    tags: ['units', 'dimensions', 'dimensional analysis', 'homogeneity', 'errors', 'percentage error', 'significant figures', 'vernier', 'screw gauge'],
    simulationId: 'motion-measurement',
    learningObjectives: [
      'Identify the 7 SI fundamental base units and supplementary radian/steradian units',
      'Derive dimensional formulas for mechanical and electrical physical quantities [Mᵃ Lᵇ Tᶜ]',
      'Apply the Principle of Dimensional Homogeneity to check equation correctness and derive physical relations',
      'Calculate absolute, relative, and percentage errors, and propagate errors in addition, multiplication, and powers: ΔZ/Z = a(ΔA/A) + b(ΔB/B)',
    ],
    overview:
      'Physics is an exact quantitative science grounded in measurement. Fundamental quantities (Length [L], Mass [M], Time [T], Electric Current [A], Thermodynamic Temperature [K], Luminous Intensity [cd], Amount of Substance [mol]) combine into derived dimensional formulas. Dimensional homogeneity checks physical validity, while error analysis calculates experimental measurement uncertainty.',
    keyConcepts: [
      { term: 'Fundamental Units', detail: 'The seven independent base physical units defined by the International System of Units (SI).' },
      { term: 'Dimensional Formula', detail: 'An expression showing which fundamental quantities and what powers enter into a derived quantity (e.g., Force = [M L T⁻²]).' },
      { term: 'Principle of Homogeneity', detail: 'A physical equation is dimensionally valid only if the dimensions of each additive term on both sides are identical.' },
      { term: 'Significant Figures', detail: 'The meaningful digits in a measured quantity known reliably plus one estimated uncertain digit.' },
      { term: 'Percentage Error', detail: 'Relative error expressed as a percentage: % Error = (Δa_mean / a_mean) × 100%.' },
    ],
    importantPoints: [
      'Dimensionless constants (like pure numbers, π, sin θ, log x) cannot be determined via dimensional analysis.',
      'When two quantities multiply (Z = A · B), their fractional relative errors add: ΔZ / Z = (ΔA / A) + (ΔB / B).',
      'When a quantity is raised to a power (Z = Aⁿ), fractional error is multiplied by the exponent: ΔZ / Z = n · (ΔA / A).',
      'Least count is the smallest value that can be measured directly with an instrument (Vernier caliper: 0.1 mm; Screw gauge: 0.01 mm).',
    ],
    formulas: [
      {
        name: 'Error Propagation for Powers',
        expression: 'If Z = (Aᵖ · Bᑫ) ÷ Cʳ,  then  ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)',
        description: 'Fractional error combination formula.',
      },
      {
        name: 'Dimensional Homogeneity',
        expression: '[LHS Dimensions] = [RHS Dimensions]',
        description: 'Condition for dimensional consistency.',
      },
    ],
    variables: [
      { symbol: '[M], [L], [T]', name: 'Base Dimensions', unit: 'dimensions', description: 'Mass, Length, Time fundamental dimensions.' },
      { symbol: 'ΔA / A', name: 'Relative Error', unit: 'fraction', description: 'Uncertainty ratio.' },
    ],
    examples: [
      {
        title: 'Error Propagation in Density Calculation',
        scenario: 'The mass of a cube is measured with an error of 1.5% and edge length with an error of 1.0%. Find the percentage error in calculated density.',
        steps: ['Density ρ = Mass / Volume = m / L³ = m · L⁻³', '% Error in density = (% Error in m) + 3 × (% Error in L)', '= 1.5% + 3(1.0%) = 1.5% + 3.0% = 4.5%'],
        answer: 'Percentage error in density = 4.5%',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the dimensional formula of Universal Gravitational Constant G from Newton’s formula F = G(m₁m₂)/r².',
        hint: 'Rearrange G = F·r² / (m₁m₂) and substitute dimensions of Force [M L T⁻²], distance [L], and mass [M].',
        answer: '[M⁻¹ L³ T⁻²]  ([M L T⁻²] · [L²] / [M²] = [M⁻¹ L³ T⁻²])',
      },
    ],
    applications: [
      { icon: '🛰️', title: 'Aerospace Structural Tolerances', description: 'Error budgets ensure multi-component rocket engine parts fit within sub-micrometre tolerances without failure.' },
      { icon: '⚛️', title: 'Fundamental Physical Constants', description: 'Precision metrology institutes define the kilogram via Planck’s constant (h = 6.62607015 × 10⁻³⁴ J·s).' },
    ],
    commonMistakes: [
      { wrong: 'Subtracting fractional errors when dividing quantities: ΔZ/Z = ΔA/A − ΔB/B.', right: 'Errors in experimental measurements ALWAYS ADD, they never subtract: ΔZ/Z = ΔA/A + ΔB/B!' },
    ],
    didYouKnow: 'The metre was redefined in 1983 as the exact distance travelled by light in a vacuum during a time interval of 1 / 299,792,458 of a second!',
    keyTakeaway: 'Dimensions characterize physical quantities; dimensional homogeneity verifies formulas, and error propagation computes experimental uncertainty.',
  },
  {
    id: 'c11-phy-motion-straight-line-kinematics',
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Motion in a Straight Line: Calculus & Kinematics',
    description: 'Master instantaneous velocity (v = dx/dt), instantaneous acceleration (a = dv/dt), calculus derivations of kinematic equations, and relative velocity in 1D.',
    estimatedTime: 22,
    conceptId: 'motion',
    ncertChapters: [3],
    tags: ['kinematics', 'instantaneous velocity', 'calculus', 'derivatives', 'integrals', 'acceleration', 'relative velocity', 'stopping distance', 'reaction time'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Define instantaneous velocity v = lim(Δt→0) Δx/Δt = dx/dt and instantaneous acceleration a = dv/dt = d²x/dt²',
      'Derive the 3 kinematic equations of motion using integral calculus: v = u + at, s = ut + ½at², v² = u² + 2as',
      'Calculate Stopping Distance (d_s = u² / 2a) and total braking distance accounting for driver reaction time',
      'Calculate Relative Velocity in 1D: v_AB = v_A − v_B for objects moving in the same or opposite directions',
    ],
    overview:
      'Kinematics describes motion without considering the forces causing it. While average velocity describes displacement over large intervals, instantaneous velocity is the time derivative of position (dx/dt), representing the slope of the position-time curve. Calculus integration of constant acceleration yields the kinematic equations of motion.',
    keyConcepts: [
      { term: 'Instantaneous Velocity', detail: 'The velocity of a particle at an exact instant of time: v = dx / dt.' },
      { term: 'Instantaneous Acceleration', detail: 'The acceleration of a particle at an exact instant: a = dv / dt = v(dv / dx) = d²x / dt².' },
      { term: 'Relative Velocity (v_AB)', detail: 'The velocity of object A with respect to observer B: v_AB = v_A − v_B.' },
      { term: 'Stopping Distance', detail: 'The distance covered by a moving vehicle from the moment brakes are applied until it stops: d_s = u² / 2a.' },
      { term: 'Reaction Time', detail: 'The time lag between a driver perceiving a hazard and physically applying the vehicle brakes (~0.2–0.7 s).' },
    ],
    importantPoints: [
      'In a position-time (x-t) graph, tangent slope gives instantaneous velocity; inflection points show velocity extrema.',
      'In a velocity-time (v-t) graph, tangent slope gives acceleration and area under the curve gives displacement.',
      'In an acceleration-time (a-t) graph, area under the curve represents change in velocity (Δv).',
      'If two cars move toward each other with speeds v₁ and v₂, their relative closing speed is v₁ + v₂.',
    ],
    formulas: [
      {
        name: 'Calculus Kinematic Definitions',
        expression: 'v = dx ÷ dt  and  a = dv ÷ dt = v(dv ÷ dx)',
        description: 'Differential definitions of velocity and acceleration.',
      },
      {
        name: 'Relative Velocity in 1D',
        expression: 'v_AB = v_A − v_B',
        description: 'Velocity of A relative to B.',
      },
      {
        name: 'Stopping Distance',
        expression: 'd_stopping = u² ÷ (2a)',
        description: 'Braking distance with deceleration a.',
      },
    ],
    variables: [
      { symbol: 'x(t)', name: 'Position Function', unit: 'metres (m)', description: 'Position as a function of time.' },
      { symbol: 'v(t)', name: 'Instantaneous Velocity', unit: 'm/s', description: 'dx/dt.' },
      { symbol: 'a(t)', name: 'Instantaneous Acceleration', unit: 'm/s²', description: 'dv/dt.' },
    ],
    examples: [
      {
        title: 'Finding Velocity and Acceleration from Position Function',
        scenario: 'The position of a particle is given by x(t) = 3t² − 5t + 8 (where x is in metres and t in seconds). Find velocity and acceleration at t = 2 s.',
        steps: ['Velocity v(t) = dx/dt = d/dt(3t² − 5t + 8) = 6t − 5', 'At t = 2 s: v(2) = 6(2) − 5 = 12 − 5 = 7 m/s', 'Acceleration a(t) = dv/dt = d/dt(6t − 5) = 6 m/s² (constant)'],
        answer: 'Velocity = 7 m/s; Acceleration = 6 m/s²',
      },
    ],
    practiceQuestions: [
      {
        question: 'Two trains of length 100 m each are moving on parallel tracks in opposite directions with speeds of 54 km/h (15 m/s) and 36 km/h (10 m/s). How long will they take to completely pass each other?',
        hint: 'Total relative distance = 100 + 100 = 200 m; Relative speed = 15 + 10 = 25 m/s. Time = Distance / Speed.',
        answer: '8 seconds  (200 m / 25 m/s = 8 s)',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Autonomous Emergency Braking (AEB)', description: 'LiDAR sensors compute instantaneous vehicle approach rates (dx/dt) and apply automatic braking within reaction thresholds.' },
      { icon: '🚄', title: 'High-Speed Maglev Train Controls', description: 'Computerized speed governors integrate acceleration profiles to ensure smooth passenger comfort jerk profiles (da/dt).' },
    ],
    commonMistakes: [
      { wrong: 'Using v = u + at when acceleration is a function of time like a(t) = 3t.', right: 'When acceleration is variable, you MUST use calculus integration: v = ∫ a(t) dt, NOT algebraic kinematics!' },
    ],
    didYouKnow: 'Sir Isaac Newton developed fluxions (differential calculus) in 1665 specifically to calculate instantaneous velocities and planetary orbits!',
    keyTakeaway: 'Calculus derivatives define instantaneous velocity (dx/dt) and acceleration (dv/dt), enabling exact kinematics analysis.',
  },
  {
    id: 'c11-phy-laws-of-motion',
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Laws of Motion: Friction & Banking of Roads',
    description: 'Master free body diagrams (FBD), impulse, static/kinetic friction (f_s ≤ μ_s N), centripetal force, and optimal banking angle of curved roads.',
    estimatedTime: 22,
    conceptId: 'forces',
    ncertChapters: [5],
    tags: ['laws of motion', 'free body diagram', 'impulse', 'friction coefficient', 'limiting friction', 'centripetal force', 'banking of roads', 'circular motion'],
    simulationId: 'newtons-second-law',
    learningObjectives: [
      'Construct accurate Free Body Diagrams (FBD) resolving gravitational, normal, applied, and frictional force vectors',
      'Define Impulse (J = ∫ F dt = Δp) and calculate impulsive impact forces',
      'Apply the laws of friction: Limiting static friction f_s(max) = μ_s·N and kinetic friction f_k = μ_k·N',
      'Derive maximum safe speed on unbanked rough roads (v_max = √(μ_s·r·g))',
      'Derive the optimal banking angle for curved roads and tracks: tan(θ) = v² / (r·g)',
    ],
    overview:
      'Newtonian dynamics explains the causes of motion through vector force balance. Free Body Diagrams isolate bodies to apply ΣF = ma along orthogonal coordinate axes. Friction provides necessary traction for locomotion, and banked curved roads use horizontal normal force components to provide centripetal acceleration without relying solely on tire friction.',
    keyConcepts: [
      { term: 'Free Body Diagram (FBD)', detail: 'A diagrammatic representation of an isolated body showing all external force vectors acting upon it.' },
      { term: 'Impulse (J)', detail: 'The product of a large force and the brief time interval for which it acts: J = F_avg · Δt = Change in Momentum (Δp).' },
      { term: 'Limiting Friction', detail: 'The maximum static frictional resistance just before sliding begins: f_s(max) = μ_s · N (where N is normal reaction).' },
      { term: 'Centripetal Force', detail: 'The inward radial force required to maintain circular motion: F_c = m·v² / r.' },
      { term: 'Banking of Roads', detail: 'Tilting the outer edge of a curved road above the inner edge at angle θ to provide centripetal force via normal reaction.' },
    ],
    importantPoints: [
      'Normal reaction N is perpendicular to the contact surface (on an incline of angle θ, N = mg cos θ).',
      'Coefficient of static friction μ_s is always strictly greater than coefficient of kinetic friction μ_k (μ_s > μ_k).',
      'Angle of Repose (α) is the angle of inclination of a plane at which an object placed on it just begins to slide down: tan(α) = μ_s.',
      'On a properly banked road at design speed v₀, vehicles negotiate curves without needing any frictional tire grip: tan(θ) = v₀² / rg.',
    ],
    formulas: [
      {
        name: 'Limiting Static Friction',
        expression: 'f_s(max) = μ_s × N',
        description: 'Maximum static friction force.',
      },
      {
        name: 'Optimal Banking Angle',
        expression: 'tan(θ) = v² ÷ (r × g)',
        description: 'Road banking angle for zero lateral tire friction.',
        rearranged: ['v_optimal = √(r × g × tan θ)'],
      },
      {
        name: 'Max Speed on Unbanked Road',
        expression: 'v_max = √(μ_s × r × g)',
        description: 'Maximum cornering speed prevented from skidding by friction.',
      },
    ],
    variables: [
      { symbol: 'μ_s, μ_k', name: 'Friction Coefficients', unit: 'dimensionless', description: 'Static and kinetic roughness parameters.' },
      { symbol: 'N', name: 'Normal Reaction', unit: 'Newton (N)', description: 'Perpendicular contact force.' },
      { symbol: 'θ', name: 'Banking Angle', unit: 'degrees (°)', description: 'Inclination angle of roadway.' },
      { symbol: 'r', name: 'Radius of Curve', unit: 'metres (m)', description: 'Curvature radius.' },
    ],
    examples: [
      {
        title: 'Calculating Optimal Highway Banking Angle',
        scenario: 'A highway curve has a radius of 250 m designed for traffic moving at 90 km/h (25 m/s). What should be the banking angle (g = 9.8 m/s²)?',
        steps: ['v = 25 m/s, r = 250 m, g = 9.8 m/s²', 'tan(θ) = v² / (r·g) = (25)² / (250 × 9.8) = 625 / 2450 = 0.2551', 'θ = arctan(0.2551) ≈ 14.31°'],
        answer: 'Banking angle θ = 14.31°',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the maximum speed at which a car can turn a flat horizontal circular bend of radius 20 m without skidding if coefficient of friction is μ_s = 0.5? (g = 9.8 m/s²)',
        hint: 'Use v_max = √(μ_s·r·g).',
        answer: '9.9 m/s (~35.6 km/h)  (√(0.5 × 20 × 9.8) = √98 ≈ 9.9 m/s)',
      },
    ],
    applications: [
      { icon: '🏎️', title: 'NASCAR Velodrome Banked Tracks', description: 'Steeply banked 33° turns allow race cars to corner at over 320 km/h without skidding outward.' },
      { icon: '✈️', title: 'Aircraft Banking Turns', description: 'Airplanes roll wings at angle θ so the horizontal lift component (L sin θ) provides centripetal turning force.' },
    ],
    commonMistakes: [
      { wrong: 'Normal force N is always equal to mg everywhere in every situation.', right: 'N equals mg ONLY on flat horizontal surfaces; on an inclined plane N = mg cos θ, and in an accelerating elevator N = m(g ± a)!' },
    ],
    didYouKnow: 'Formula 1 cars generate so much aerodynamic downward thrust (downforce) at high speeds that a car could theoretically drive upside down on the ceiling of a tunnel without falling!',
    keyTakeaway: 'Free Body Diagrams resolve dynamic forces; friction limits maximum traction and banked curves utilize normal force components.',
  },
  {
    id: 'c11-phy-work-energy-power',
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Work, Energy and Power: Collisions & Potentials',
    description: 'Master scalar work (W = F·d), Work-Energy Theorem, conservative vs non-conservative forces, potential energy functions, spring potential energy (½kx²), and elastic collisions in 1D.',
    estimatedTime: 22,
    conceptId: 'heat',
    ncertChapters: [6],
    tags: ['work energy theorem', 'conservative forces', 'spring potential energy', 'hookes law', 'elastic collision', 'inelastic collision', 'coefficient of restitution', 'power'],
    simulationId: 'motion-measurement',
    learningObjectives: [
      'State and prove the Work-Energy Theorem for variable forces: W_net = ΔK = ½mv² − ½mu²',
      'Distinguish conservative forces (path-independent, work in closed loop = 0) from non-conservative forces (friction, drag)',
      'Derive potential energy of a stretched spring: U_spring = ½kx² from Hooke’s Law (F = −kx)',
      'Analyze 1D Elastic Collisions (conserving both momentum and kinetic energy) and Inelastic Collisions',
    ],
    overview:
      'The Work-Energy Theorem unifies kinematics and dynamics by stating that the net work done by all forces on a particle equals the change in its kinetic energy. Conservative forces (gravity, electrostatic, spring) store recoverable potential energy U(x) such that F = −dU/dx. Collisions conserve total linear momentum, with elastic collisions also conserving kinetic energy.',
    keyConcepts: [
      { term: 'Work-Energy Theorem', detail: 'The net work done by all external forces acting on a body equals the change in its kinetic energy: W_net = ΔK.' },
      { term: 'Conservative Force', detail: 'A force where work done is independent of the path taken and depends only on initial and final positions (e.g., gravity, spring force).' },
      { term: 'Potential Energy Function', detail: 'For conservative forces: F(x) = −dU(x) / dx (negative gradient of potential energy).' },
      { term: 'Elastic Collision', detail: 'A collision where BOTH total linear momentum AND total kinetic energy are completely conserved (coefficient of restitution e = 1).' },
      { term: 'Perfectly Inelastic Collision', detail: 'A collision where colliding bodies stick together and move with common velocity, maximizing kinetic energy dissipation (e = 0).' },
    ],
    importantPoints: [
      'Hooke’s Law: Restoring spring force F = −kx; Potential energy stored U = ∫ kx dx = ½kx².',
      'In a 1D elastic collision of two equal masses (m₁ = m₂), the bodies completely exchange their velocities upon collision!',
      'Power is the scalar product of force and instantaneous velocity: P = F · v.',
      'Stable equilibrium occurs at potential energy minima where dU/dx = 0 and d²U/dx² > 0.',
    ],
    formulas: [
      {
        name: 'Work-Energy Theorem',
        expression: 'W_net = ∫ F dx = ½mv_f² − ½mv_i²',
        description: 'Net work equals change in kinetic energy.',
      },
      {
        name: 'Elastic Spring Potential Energy',
        expression: 'U = ½ × k × x²',
        description: 'Energy stored in spring with stiffness k compressed by distance x.',
      },
      {
        name: '1D Elastic Collision Velocities (m₁ and m₂)',
        expression: 'v₁ = [(m₁−m₂)/(m₁+m₂)]u₁ + [2m₂/(m₁+m₂)]u₂',
        description: 'Post-collision velocity for mass 1.',
      },
    ],
    variables: [
      { symbol: 'k', name: 'Spring Constant', unit: 'N/m', description: 'Stiffness of spring.' },
      { symbol: 'x', name: 'Spring Displacement', unit: 'm', description: 'Compression or extension from natural length.' },
      { symbol: 'e', name: 'Coefficient of Restitution', unit: '0 to 1', description: 'e = 1 (elastic), e = 0 (inelastic).' },
    ],
    examples: [
      {
        title: 'Spring Compression by a Moving Mass',
        scenario: 'A 2 kg block sliding at 4 m/s on a frictionless floor collides with and compresses a horizontal spring of stiffness k = 800 N/m. Find maximum compression x.',
        steps: ['All initial kinetic energy converts to spring potential energy at maximum compression', '½ m v² = ½ k x²', '2 × (4)² = 800 × x² ⇒ 2 × 16 = 800 x² ⇒ 32 = 800 x²', 'x² = 32 / 800 = 0.04 ⇒ x = √0.04 = 0.20 m = 20 cm'],
        answer: 'Maximum spring compression = 20 cm',
      },
    ],
    practiceQuestions: [
      {
        question: 'Two identical billiard balls A and B (mass m each) undergo a head-on elastic collision. Ball A was moving at 5 m/s and Ball B was at rest. What are their velocities after collision?',
        hint: 'Equal masses in 1D elastic collision completely exchange velocities.',
        answer: 'Ball A stops (v_A = 0 m/s); Ball B moves forward at 5 m/s (v_B = 5 m/s).',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Vehicle Crumple Zones', description: 'Engineered front crumple zones deform during crashes to absorb kinetic energy and reduce deceleration impact forces on passengers.' },
      { icon: '🏹', title: 'Archery Bow Mechanics', description: 'Elastic strain energy stored in the drawn bow limbs (½kx²) transfers into kinetic flight velocity of the released arrow.' },
    ],
    commonMistakes: [
      { wrong: 'In an inelastic collision, total momentum is not conserved.', right: 'Total linear momentum is ALWAYS CONSERVED in all collisions; only KINETIC ENERGY is lost (converted to heat/sound) in inelastic collisions!' },
    ],
    didYouKnow: 'Newton’s Cradle demonstrates the simultaneous conservation of momentum and mechanical kinetic energy across steel spheres with near-perfect elastic restitution!',
    keyTakeaway: 'Work-Energy Theorem links work to kinetic energy; conservative forces store potential energy and collisions conserve momentum.',
  },
  {
    id: 'c11-phy-oscillations-shm',
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Oscillations and Simple Harmonic Motion (SHM)',
    description: 'Master Simple Harmonic Motion differential equation (d²x/dt² + ω²x = 0), displacement x(t) = A cos(ωt + φ), velocity, acceleration, energy, and the Simple Pendulum.',
    estimatedTime: 22,
    conceptId: 'waves',
    ncertChapters: [14],
    tags: ['oscillations', 'shm', 'simple harmonic motion', 'angular frequency', 'amplitude', 'phase', 'simple pendulum', 'spring oscillator', 'energy conservation in shm'],
    simulationId: 'pendulum-shm',
    learningObjectives: [
      'Define Simple Harmonic Motion (SHM) where restoring acceleration is directly proportional to displacement: a = −ω²x',
      'Formulate displacement x(t) = A·sin(ωt + φ), velocity v(t) = ω√(A² − x²), and acceleration a(t) = −ω²x',
      'Derive Total Mechanical Energy in SHM: E = ½mω²A² (constant sum of KE and PE)',
      'Derive the time period of a Simple Pendulum (T = 2π√(L/g)) and a mass-spring system (T = 2π√(m/k))',
    ],
    overview:
      'Simple Harmonic Motion (SHM) is a special type of periodic oscillatory motion where the restoring force is directly proportional to the displacement from the equilibrium position and directed toward the equilibrium center (F = −kx). The projection of uniform circular motion along a diameter executes pure SHM.',
    keyConcepts: [
      { term: 'Simple Harmonic Motion (SHM)', detail: 'Periodic oscillation governed by differential equation d²x/dt² + ω²x = 0.' },
      { term: 'Angular Frequency (ω)', detail: 'The rate of change of phase: ω = 2πf = 2π / T (Unit: rad/s).' },
      { term: 'Amplitude (A)', detail: 'The maximum displacement from the central equilibrium mean position.' },
      { term: 'Phase (ωt + φ)', detail: 'The instantaneous status of position and direction of motion of the oscillating particle at time t.' },
      { term: 'Simple Pendulum Period', detail: 'T = 2π√(L/g), independent of the mass of the bob and small angular amplitude (< 10°).' },
    ],
    importantPoints: [
      'At mean equilibrium position (x = 0): Velocity is maximum (v_max = ωA), acceleration is zero, and all energy is purely kinetic.',
      'At extreme positions (x = ±A): Velocity is zero, acceleration is maximum (a_max = ω²A), and all energy is purely potential.',
      'Total mechanical energy E_total = ½kA² = ½mω²A² remains constant at all times during undamped SHM.',
      'A seconds pendulum has a time period of exactly 2 seconds (1 s tick, 1 s tock) with length L ≈ 0.994 m on Earth.',
    ],
    formulas: [
      {
        name: 'SHM Kinematic Equations',
        expression: 'x(t) = A·cos(ωt + φ)  |  v = ±ω√(A² − x²)  |  a = −ω²x',
        description: 'Position, velocity, and acceleration in SHM.',
      },
      {
        name: 'Simple Pendulum Time Period',
        expression: 'T = 2π × √(L ÷ g)',
        description: 'Period for small angular oscillations.',
        rearranged: ['L = (g × T²) ÷ (4π²)', 'g = (4π² × L) ÷ T²'],
      },
      {
        name: 'Total SHM Energy',
        expression: 'E_total = ½ × m × ω² × A²',
        description: 'Total mechanical energy conserved.',
      },
    ],
    variables: [
      { symbol: 'ω', name: 'Angular Frequency', unit: 'rad/s', description: 'ω = √(k/m) or √(g/L).' },
      { symbol: 'A', name: 'Amplitude', unit: 'metres (m)', description: 'Peak displacement.' },
      { symbol: 'T', name: 'Time Period', unit: 'seconds (s)', description: 'Duration of one full oscillation cycle.' },
    ],
    examples: [
      {
        title: 'Calculating Pendulum Length for T = 2.0 s',
        scenario: 'Find the length of a seconds pendulum whose time period is exactly 2.0 s (take g = 9.8 m/s²).',
        steps: ['Formula: T = 2π√(L/g) ⇒ T² = 4π²(L/g)', 'Rearrange: L = (g × T²) / (4π²)', 'L = (9.8 × 2.0²) / (4 × 3.1416²) = (9.8 × 4) / (4 × 9.8696) = 9.8 / 9.8696 ≈ 0.993 m = 99.3 cm'],
        answer: 'Length L = 99.3 cm',
      },
    ],
    practiceQuestions: [
      {
        question: 'A particle executes SHM with an amplitude of 0.05 m and frequency 10 Hz. Find its maximum velocity and maximum acceleration.',
        hint: 'Use ω = 2πf; v_max = ωA; a_max = ω²A.',
        answer: 'v_max = 3.14 m/s (π m/s); a_max = 197.4 m/s² (20π² m/s²).',
      },
    ],
    applications: [
      { icon: '🏙️', title: 'Tuned Mass Dampers in Skyscrapers', description: 'Taipei 101 uses a 660-tonne suspended pendulum damper oscillating in opposite phase to stabilize against typhoon wind buffeting.' },
      { icon: '⌚', title: 'Mechanical Watch Balance Springs', description: 'Hairspring oscillators maintain constant timekeeping oscillation frequency in luxury wristwatches.' },
    ],
    commonMistakes: [
      { wrong: 'Increasing the amplitude of a pendulum swing will double its time period.', right: 'For small oscillations, the time period is ISOCHRONOUS and completely independent of amplitude!' },
    ],
    didYouKnow: 'Foucault’s Pendulum demonstrated the daily 24-hour rotation of planet Earth in 1851 at the Panthéon in Paris by watching its plane of oscillation slowly precess clockwise!',
    keyTakeaway: 'SHM is restoring oscillation (a = −ω²x); total energy ½mω²A² is conserved between kinetic and potential forms.',
  },

  /* ========================================================================= */
  /* CLASS 11 - CHEMISTRY (5 Topics)                                           */
  /* ========================================================================= */
  {
    id: 'c11-chem-some-basic-concepts-chemistry',
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'Some Basic Concepts of Chemistry: Stoichiometry & Molarity',
    description: 'Master empirical/molecular formulas, mole conversions, stoichiometry, limiting reagent calculations, molarity (M), molality (m), and mole fraction (χ).',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [1],
    tags: ['mole concept', 'stoichiometry', 'limiting reagent', 'empirical formula', 'molecular formula', 'molarity', 'molality', 'mole fraction', 'percentage composition'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Determine Empirical and Molecular Formulas from elemental percentage mass composition',
      'Calculate quantitative stoichiometric yields and identify the Limiting Reagent in chemical reactions',
      'Define and calculate solution concentration units: Molarity (M = mol/L), Molality (m = mol/kg solvent), and Mole Fraction (χ)',
      'Apply dilution formula: M₁V₁ = M₂V₂ and calculate parts per million (ppm)',
    ],
    overview:
      'Stoichiometry is the quantitative calculation of reactants and products in chemical reactions based on the conservation of mass and the mole concept. In solution chemistry, concentrations are expressed as temperature-dependent Molarity (moles of solute per litre of solution) or temperature-independent Molality and Mole Fraction.',
    keyConcepts: [
      { term: 'Empirical Formula', detail: 'The simplest whole-number ratio of atoms of each element present in a compound.' },
      { term: 'Molecular Formula', detail: 'The exact chemical formula showing the actual number of atoms of each element: Molecular Formula = n × (Empirical Formula).' },
      { term: 'Limiting Reagent', detail: 'The reactant that is completely consumed first in a reaction, limiting the maximum amount of product formed.' },
      { term: 'Molarity (M)', detail: 'Number of moles of solute dissolved per litre (1000 mL) of solution (Unit: mol/L or M, temperature-dependent).' },
      { term: 'Molality (m)', detail: 'Number of moles of solute dissolved per kilogram (1000 g) of solvent (Unit: mol/kg or m, temperature-independent).' },
    ],
    importantPoints: [
      'Molality and mole fraction do not change with temperature because mass is temperature-independent; Molarity decreases as temperature rises due to solution thermal expansion.',
      'To find the limiting reagent: divide the moles of each reactant by its stoichiometric coefficient; the smallest quotient is the limiting reagent.',
      'Molar mass = 2 × Vapor Density (for gaseous substances).',
    ],
    formulas: [
      {
        name: 'Molarity & Molality Formulae',
        expression: 'M = (n_solute ÷ V_solution in L)  and  m = (n_solute ÷ Mass_solvent in kg)',
        description: 'Solution concentration definitions.',
      },
      {
        name: 'Mole Fraction (χ_A)',
        expression: 'χ_A = n_A ÷ (n_A + n_B)  where  χ_A + χ_B = 1',
        description: 'Fraction of total moles.',
      },
      {
        name: 'Solution Dilution Equation',
        expression: 'M₁ × V₁ = M₂ × V₂',
        description: 'Conservation of moles during solvent dilution.',
      },
    ],
    variables: [
      { symbol: 'M', name: 'Molarity', unit: 'mol/L', description: 'Moles per litre solution.' },
      { symbol: 'm', name: 'Molality', unit: 'mol/kg', description: 'Moles per kg solvent.' },
      { symbol: 'χ', name: 'Mole Fraction', unit: 'dimensionless', description: 'Ratio of moles.' },
    ],
    examples: [
      {
        title: 'Limiting Reagent in Haber Ammonia Synthesis',
        scenario: '50.0 kg of N₂(g) and 10.0 kg of H₂(g) are mixed to produce NH₃(g). Identify the limiting reagent and calculate the mass of NH₃ formed.',
        steps: ['N₂ + 3H₂ → 2NH₃', 'Moles of N₂ = 50,000 g / 28 g/mol = 1785.7 mol; Ratio = 1785.7 / 1 = 1785.7', 'Moles of H₂ = 10,000 g / 2 g/mol = 5000 mol; Ratio = 5000 / 3 = 1666.7', 'Since 1666.7 < 1785.7, H₂ is the Limiting Reagent!', 'Moles of NH₃ formed = (2/3) × 5000 = 3333.3 mol', 'Mass of NH₃ = 3333.3 mol × 17 g/mol = 56,666 g = 56.67 kg'],
        answer: 'H₂ is the Limiting Reagent; 56.67 kg of NH₃ is produced.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Calculate the molarity of NaOH in the solution prepared by dissolving 4 g of NaOH in enough water to form 250 mL of solution. (Molar mass of NaOH = 40 g/mol)',
        hint: 'Find moles n = 4 / 40 = 0.1 mol; Volume V = 250 mL = 0.25 L; M = n / V.',
        answer: '0.4 M  (0.1 mol / 0.25 L = 0.4 mol/L)',
      },
    ],
    applications: [
      { icon: '🏭', title: 'Chemical Industrial Process Scaling', description: 'Chemical plant chemical engineers use stoichiometric ratios to eliminate unreacted feedstock waste in million-dollar batch reactors.' },
      { icon: '💉', title: 'Intravenous Drug Molarity Formulation', description: 'Sterile IV bags require precise molar calculations to maintain blood serum isotonicity.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming the reactant with fewer starting grams is always the limiting reagent.', right: 'You must ALWAYS calculate the MOLES and divide by the stoichiometric coefficient to find the true limiting reagent!' },
    ],
    didYouKnow: 'The mole was adopted as an official base SI unit in 1971 at the 14th General Conference on Weights and Measures, defining 1 mole by fixing the numerical value of the Avogadro constant!',
    keyTakeaway: 'Stoichiometry governs reaction mass balance; limiting reagents cap maximum product yield, and molarity/molality measure solution concentrations.',
  },
  {
    id: 'c11-chem-structure-of-atom',
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'Structure of Atom: Bohr, Quantum Mechanics & Orbitals',
    description: 'Master Bohr’s hydrogen model (Rydberg formula), de Broglie dual nature (λ = h/p), Heisenberg Uncertainty Principle, quantum numbers (n, l, m, s), and Aufbau/Hund’s rules.',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [2],
    tags: ['atom', 'bohr model', 'rydberg formula', 'de broglie', 'heisenberg uncertainty', 'schrodinger', 'quantum numbers', 'orbitals', 'aufbau principle', 'pauli exclusion', 'hunds rule'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Apply Bohr’s model of the hydrogen atom: energy levels E_n = −13.6/n² eV and Rydberg spectral transitions (Lyman, Balmer, Paschen)',
      'Explain de Broglie wavelength for matter waves: λ = h / mv and electron dual wave-particle nature',
      'State Heisenberg’s Uncertainty Principle: Δx · Δp ≥ h / 4π and explain why precise electron trajectories do not exist',
      'Define the 4 Quantum Numbers: Principal (n), Azimuthal (l), Magnetic (m_l), and Spin (m_s)',
      'Write ground-state electronic configurations using Aufbau Principle, Pauli’s Exclusion Principle, and Hund’s Rule of Maximum Multiplicity',
    ],
    overview:
      'Quantum mechanics revolutionized atomic theory. While Niels Bohr quantized electron orbital radii in hydrogen, modern wave mechanics (de Broglie, Heisenberg, Schrödinger) views electrons as 3D wavefunctions ψ(x,y,z) whose probability density |ψ|² defines atomic orbitals (s, p, d, f) specified by four quantum numbers.',
    keyConcepts: [
      { term: 'Rydberg Equation', detail: 'Calculates spectral emission wavelengths: 1/λ = R_H · [1/n₁² − 1/n₂²] where R_H = 1.097 × 10⁷ m⁻¹.' },
      { term: 'de Broglie Wavelength', detail: 'Matter behaves as waves with wavelength λ = h / p = h / (m·v).' },
      { term: 'Heisenberg Uncertainty Principle', detail: 'It is impossible to simultaneously measure the exact position and exact momentum of a microscopic particle: Δx · Δp ≥ h / (4π).' },
      { term: 'Atomic Orbital', detail: 'A 3D region of space around the nucleus where the probability of finding an electron is maximum (> 90%).' },
      { term: 'Aufbau Principle', detail: 'In the ground state of an atom, electrons occupy lowest available energy orbitals first following the (n + l) rule.' },
    ],
    importantPoints: [
      'Balmer series transitions (ending at n₁ = 2) lie in the visible light spectrum; Lyman series (n₁ = 1) is ultraviolet.',
      'Pauli Exclusion Principle: No two electrons in the same atom can have the exact same set of all four quantum numbers (max 2 electrons per orbital with opposite spins).',
      'Hund’s Rule: Electron pairing in degenerate orbitals (p_x, p_y, p_z) does not occur until each subshell contains one electron with parallel spin.',
      'Exceptional stable configurations with half-filled and fully-filled d-subshells: Chromium (Cr: [Ar] 3d⁵ 4s¹) and Copper (Cu: [Ar] 3d¹⁰ 4s¹).',
    ],
    formulas: [
      {
        name: 'de Broglie Wavelength',
        expression: 'λ = h ÷ (m × v) = h ÷ p',
        description: 'Matter wave equation (h = 6.626 × 10⁻³⁴ J·s).',
      },
      {
        name: 'Heisenberg Uncertainty',
        expression: 'Δx × Δp ≥ h ÷ (4π)',
        description: 'Fundamental limit on simultaneous measurement precision.',
      },
      {
        name: 'Hydrogen Energy Levels',
        expression: 'E_n = −13.6 ÷ n² eV = −2.18 × 10⁻¹⁸ ÷ n² Joules',
        description: 'Quantized energy of hydrogen electron shell n.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Principal Quantum Number', unit: '1, 2, 3...', description: 'Main energy shell and orbital size.' },
      { symbol: 'l', name: 'Azimuthal Quantum Number', unit: '0 to (n−1)', description: 'Subshell shape: l=0 (s), l=1 (p), l=2 (d), l=3 (f).' },
      { symbol: 'm_l', name: 'Magnetic Quantum Number', unit: '−l to +l', description: 'Spatial orientation of orbital.' },
      { symbol: 'm_s', name: 'Spin Quantum Number', unit: '+½, −½', description: 'Intrinsic electron spin orientation.' },
    ],
    examples: [
      {
        title: 'Calculating de Broglie Wavelength of an Electron',
        scenario: 'Calculate the de Broglie wavelength of an electron moving with a velocity of 2.0 × 10⁶ m/s (mass of electron = 9.11 × 10⁻³¹ kg).',
        steps: ['h = 6.626 × 10⁻³⁴ J·s; m = 9.11 × 10⁻³¹ kg; v = 2.0 × 10⁶ m/s', 'λ = h / (m·v) = (6.626 × 10⁻³⁴) / (9.11 × 10⁻³¹ × 2.0 × 10⁶)', '= 6.626 × 10⁻³⁴ / (1.822 × 10⁻²⁴) = 3.637 × 10⁻¹⁰ m = 0.364 nm = 3.64 Å'],
        answer: 'Wavelength λ = 0.364 nm (comparable to X-ray wavelengths)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Write the complete ground-state electronic configuration of Chromium (Cr, Z = 24) and explain why it violates standard Aufbau filling.',
        hint: 'Consider the extra stability of half-filled 3d subshells.',
        answer: '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹; one 4s electron shifts to 3d because exactly half-filled d⁵ subshell provides maximum exchange energy stability.',
      },
    ],
    applications: [
      { icon: '🔬', title: 'Transmission Electron Microscopy (TEM)', description: 'Exploits picometre de Broglie wavelengths of high-speed electrons to image individual atomic columns at 50 picometre resolution.' },
      { icon: '💻', title: 'Quantum Dot Displays (QLED)', description: 'Quantum confinement in nanometre semiconductor crystals tunes emission bandgap wavelengths for ultra-pure display colors.' },
    ],
    commonMistakes: [
      { wrong: 'Electrons orbit the nucleus in fixed planar circular planetary tracks like planets around the Sun.', right: 'Quantum mechanics proved electrons do NOT follow defined orbits; they exist as 3D probability density clouds (orbitals) governed by |ψ|²!' },
    ],
    didYouKnow: 'Erwin Schrödinger derived his famous quantum wave equation in 1925 while on a holiday in the Swiss Alps, earning the 1933 Nobel Prize in Physics!',
    keyTakeaway: 'Quantum mechanics defines atomic structure through wave-particle duality, uncertainty, and 4 quantum numbers governing orbital filling.',
  },
  {
    id: 'c11-chem-classification-elements-periodicity',
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'Classification of Elements & Periodic Trends',
    description: 'Explore periodic table blocks (s, p, d, f), effective nuclear charge (Z_eff), ionization enthalpy (IE), electron gain enthalpy (EGE), and electronegativity (Pauling scale).',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [3],
    tags: ['periodic table', 'periodic trends', 'effective nuclear charge', 'shielding effect', 'ionization enthalpy', 'electron gain enthalpy', 'electronegativity', 'pauling scale', 'anomalous properties'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Classify elements into s-block, p-block, d-block (transition metals), and f-block (lanthanoids/actinoids)',
      'Explain Effective Nuclear Charge (Z_eff = Z − σ) and the Screening / Shielding Effect of inner electrons',
      'Analyze trends and anomalies in First and Second Ionization Enthalpies (IE₁ of N > O; IE₁ of Be > B due to subshell stability)',
      'Compare Electron Gain Enthalpy (Δ_egH of Cl is more negative than F due to inter-electronic repulsion) and Electronegativity across the periodic table',
    ],
    overview:
      'The modern long form of the periodic table reflects underlying electronic configurations across s, p, d, and f blocks. Periodic properties, atomic radii, ionization enthalpy, electron gain enthalpy, and electronegativity, vary systematically across periods and groups driven by effective nuclear charge (Z_eff) and screening effects.',
    keyConcepts: [
      { term: 'Effective Nuclear Charge (Z_eff)', detail: 'The net positive nuclear charge experienced by valence electrons after accounting for inner-shell electron shielding: Z_eff = Z − σ.' },
      { term: 'Ionization Enthalpy (Δ_iH)', detail: 'The minimum energy required to remove the most loosely bound electron from an isolated gaseous atom in its ground state: X(g) + Δ_iH → X⁺(g) + e⁻.' },
      { term: 'Electron Gain Enthalpy (Δ_egH)', detail: 'The enthalpy change when an isolated gaseous atom accepts an electron to form a univalent anion: X(g) + e⁻ → X⁻(g).' },
      { term: 'Electronegativity (EN)', detail: 'The qualitative tendency of an atom in a chemical compound to attract shared pairs of bonding electrons toward itself (Pauling scale: F = 4.0).' },
    ],
    importantPoints: [
      'Ionization Enthalpy: Increases across a period (higher Z_eff, smaller size); decreases down a group (outer electron further from nucleus).',
      'Anomaly: IE₁ of Nitrogen (1s² 2s² 2p³) is greater than Oxygen (1s² 2s² 2p⁴) because Nitrogen has a stable half-filled 2p³ subshell.',
      'Anomaly: Electron gain enthalpy of Chlorine (−349 kJ/mol) is more negative than Fluorine (−328 kJ/mol) because Fluorine’s compact 2p subshell suffers high inter-electronic repulsion.',
      'Second period elements (Li, Be, B) show anomalous properties due to tiny size, high charge/radius ratio, and absence of vacant d-orbitals.',
    ],
    formulas: [
      {
        name: 'Effective Nuclear Charge',
        expression: 'Z_eff = Z − σ',
        description: 'Z = Atomic number; σ = Slater screening constant.',
      },
      {
        name: 'Periodic Trend Summary',
        expression: 'Across Period: Size ↓, IE ↑, EN ↑, Metallic Character ↓  |  Down Group: Size ↑, IE ↓, EN ↓, Metallic Character ↑',
        description: 'Universal periodic trends.',
      },
    ],
    variables: [
      { symbol: 'Δ_iH', name: 'Ionization Enthalpy', unit: 'kJ/mol', description: 'Energy to remove electron.' },
      { symbol: 'Δ_egH', name: 'Electron Gain Enthalpy', unit: 'kJ/mol', description: 'Enthalpy on electron addition.' },
    ],
    examples: [
      {
        title: 'Why First Ionization Enthalpy of Beryllium > Boron',
        scenario: 'Explain why Be (Z = 4) has a higher first ionization enthalpy than B (Z = 5) despite having lower nuclear charge.',
        steps: ['Electronic configurations: Be = 1s² 2s²; B = 1s² 2s² 2p¹', 'In Beryllium, the electron to be removed is from a completely filled, penetrative 2s subshell', 'In Boron, the electron is removed from a higher energy, less shielded 2p subshell', 'Fully filled 2s² orbital in Be provides extra stability, requiring more energy to ionize'],
        answer: 'Be has a stable fully-filled 2s² orbital which requires more ionization energy than removing B’s 2p¹ electron.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Arrange the following isoelectronic species in increasing order of ionic radii: N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺.',
        hint: 'All have 10 electrons; higher positive nuclear charge pulls electron cloud tighter.',
        answer: 'Al³⁺ < Mg²⁺ < Na⁺ < F⁻ < O²⁻ < N³⁻',
      },
    ],
    applications: [
      { icon: '🔋', title: 'Alkali Metal Battery Chemistry', description: 'Low ionization enthalpy of Lithium and Sodium allows rapid electron donation in electrochemical galvanic cells.' },
      { icon: '💎', title: 'Superhard Abrasive Materials', description: 'High electronegativity and small covalent radii of Carbon, Boron, and Nitrogen form ultra-hard covalent diamond/cubic-BN lattices.' },
    ],
    commonMistakes: [
      { wrong: 'Fluorine has the highest (most negative) electron gain enthalpy of all elements.', right: 'CHLORINE has the most negative electron gain enthalpy (−349 kJ/mol); Fluorine is slightly lower (−328 kJ/mol) due to intense 2p inter-electronic repulsions!' },
    ],
    didYouKnow: 'Linus Pauling introduced the concept of Electronegativity in 1932 based on bond energies and was awarded the Nobel Prize in Chemistry in 1954!',
    keyTakeaway: 'Effective nuclear charge and screening determine periodic trends in atomic radius, ionization enthalpy, electron gain enthalpy, and electronegativity.',
  },
  {
    id: 'c11-chem-chemical-bonding-molecular-structure',
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'Chemical Bonding and Molecular Structure',
    description: 'Master Lewis structures, VSEPR theory (geometries & lone pairs), Valence Bond Theory (σ and π bonds), Hybridisation (sp, sp², sp³, sp³d), and Molecular Orbital Theory (MOT).',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [4],
    tags: ['chemical bonding', 'lewis structure', 'vsepr theory', 'hybridisation', 'sigma bond', 'pi bond', 'mot', 'bond order', 'paramagnetism', 'hydrogen bonding'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Draw Lewis electron-dot structures and calculate formal charges on atoms',
      'Predict 3D molecular geometries and bond angles using VSEPR Theory (e.g., linear, trigonal planar, tetrahedral, bent, pyramidal)',
      'Explain Valence Bond Theory: directional orbital overlap forming strong axial σ-bonds and lateral π-bonds',
      'Determine orbital hybridisation states (sp, sp², sp³, sp³d, sp³d²) for carbon, water, ammonia, PCl₅, and SF₆',
      'Construct Molecular Orbital Energy Diagrams (MOT) for homonuclear diatomics (N₂, O₂) and calculate Bond Order and Paramagnetism',
    ],
    overview:
      'Chemical bonding stabilizes atoms by lowering potential energy through electron sharing or transfer. VSEPR theory predicts 3D molecular geometry from electron pair repulsions. Hybridisation explains equivalent bonding orbitals (sp, sp², sp³), while Molecular Orbital Theory (MOT) describes electrons occupying delocalized bonding and antibonding molecular orbitals.',
    keyConcepts: [
      { term: 'VSEPR Theory', detail: 'Valence Shell Electron Pair Repulsion theory: electron pairs around a central atom repel each other to adopt geometries that maximize distance (Lone Pair-Lone Pair > Lone Pair-Bond Pair > Bond Pair-Bond Pair).' },
      { term: 'Sigma (σ) vs Pi (π) Bond', detail: 'σ-bond is formed by head-on axial overlap of orbitals (strong); π-bond is formed by lateral parallel sideways overlap (weaker).' },
      { term: 'Hybridisation', detail: 'The concept of intermixing atomic orbitals of slightly different energies to produce equivalent hybrid orbitals with identical shape and energy.' },
      { term: 'Bond Order (MOT)', detail: 'Bond Order = ½ (N_b − N_a) where N_b is bonding electrons and N_a is antibonding electrons (higher bond order = shorter, stronger bond).' },
      { term: 'Hydrogen Bonding', detail: 'An attractive dipole-dipole force between a hydrogen atom covalently bonded to a highly electronegative atom (N, O, F) and a neighboring electronegative lone pair.' },
    ],
    importantPoints: [
      'Molecules with unpaired electrons in molecular orbitals are paramagnetic (attracted into magnetic fields, e.g., O₂ with 2 unpaired π* electrons); all paired electrons = diamagnetic (e.g., N₂).',
      'PCl₅ has sp³d hybridisation with a trigonal bipyramidal geometry where axial bonds are longer and weaker than equatorial bonds.',
      'SF₆ has sp³d² hybridisation forming a regular octahedral geometry with 90° bond angles.',
      'Water (H₂O) has sp³ hybridisation with 2 bonding pairs and 2 lone pairs, resulting in a bent V-shape with reduced bond angle of 104.5° (repelled from 109.5° by lone pairs).',
    ],
    formulas: [
      {
        name: 'Molecular Orbital Bond Order',
        expression: 'Bond Order = ½ × (N_bonding − N_antibonding)',
        description: 'Bond Order = 1 (single), 2 (double), 3 (triple bond).',
      },
      {
        name: 'Steric Number for Hybridisation',
        expression: 'Steric Number = (Number of σ-bonds) + (Number of Lone Pairs)',
        description: 'SN=2 (sp), SN=3 (sp²), SN=4 (sp³), SN=5 (sp³d), SN=6 (sp³d²).',
      },
    ],
    variables: [
      { symbol: 'N_b', name: 'Bonding Electrons', unit: 'count', description: 'Electrons in bonding MOs (σ, π).' },
      { symbol: 'N_a', name: 'Antibonding Electrons', unit: 'count', description: 'Electrons in antibonding MOs (σ*, π*).' },
    ],
    examples: [
      {
        title: 'Molecular Orbital Treatment of Oxygen (O₂)',
        scenario: 'Explain why liquid Oxygen (O₂) is paramagnetic using Molecular Orbital Theory.',
        steps: ['Total valence electrons in O₂ = 16 electrons (8 per atom)', 'MO Configuration: σ1s² σ*1s² σ2s² σ*2s² σ2p_z² (π2p_x² = π2p_y²) (π*2p_x¹ = π*2p_y¹)', 'N_b = 10, N_a = 6; Bond Order = ½(10 − 6) = 2 (Stable double bond O=O)', 'The two degenerate antibonding orbitals (π*2p_x and π*2p_y) contain ONE UNPAIRED ELECTRON each (Hund’s rule)', 'Unpaired electrons make O₂ strongly paramagnetic!'],
        answer: 'O₂ has 2 unpaired electrons in π* antibonding orbitals, causing paramagnetism.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Predict the hybridisation state, number of lone pairs, and molecular geometry of Xenon Tetrafluoride (XeF₄).',
        hint: 'Xe has 8 valence electrons; 4 form σ-bonds with F, leaving 4 non-bonding electrons (2 lone pairs). Steric Number = 4 + 2 = 6.',
        answer: 'sp³d² hybridisation, 2 lone pairs, Square Planar molecular geometry.',
      },
    ],
    applications: [
      { icon: '🧬', title: 'DNA Double Helix Base Pairing', description: 'Specific hydrogen bonds between adenine-thymine (2 H-bonds) and guanine-cytosine (3 H-bonds) hold DNA strands together.' },
      { icon: '💊', title: 'Drug-Receptor Molecular Docking', description: 'Pharmaceutical drugs are designed with complimentary 3D hybridisation shapes to bind target protein active sites.' },
    ],
    commonMistakes: [
      { wrong: 'Lewis theory explains why O₂ is paramagnetic.', right: 'Lewis structure shows all electrons paired (O=O) and incorrectly predicts diamagnetism; ONLY Molecular Orbital Theory (MOT) correctly explains the paramagnetism of O₂!' },
    ],
    didYouKnow: 'Liquid oxygen is so strongly paramagnetic that if you pour it between the poles of a powerful permanent magnet, it defies gravity and gets trapped suspended between the magnetic poles!',
    keyTakeaway: 'VSEPR predicts 3D geometries, hybridisation explains bonding angles, and Molecular Orbital Theory accounts for bond order and magnetic properties.',
  },
  {
    id: 'c11-chem-states-of-matter-gases-liquids',
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'States of Matter: Gas Laws and Real Gases',
    description: 'Master Boyle’s, Charles’s, Gay-Lussac’s, Avogadro’s Laws, Ideal Gas Equation (PV = nRT), Dalton’s Partial Pressures, Graham’s Diffusion, and Van der Waals real gas equation.',
    estimatedTime: 22,
    conceptId: 'states-of-matter',
    ncertChapters: [5],
    tags: ['states of matter', 'gas laws', 'boyle law', 'charles law', 'ideal gas equation', 'dalton law', 'grahams law', 'van der waals equation', 'compressibility factor', 'critical temperature'],
    simulationId: 'states-of-matter',
    learningObjectives: [
      'State and graph the fundamental Gas Laws: Boyle’s Law (P ∝ 1/V), Charles’s Law (V ∝ T), and Gay-Lussac’s Law (P ∝ T)',
      'Apply the Ideal Gas Equation: PV = nRT and calculate molar mass from gas density: M = dRT/P',
      'Apply Dalton’s Law of Partial Pressures: P_total = P₁ + P₂ + ... and Graham’s Law of Diffusion: r₁/r₂ = √(M₂/M₁)',
      'Explain deviations of Real Gases from ideal behavior using Compressibility Factor (Z = PV/nRT) and the Van der Waals Equation: [P + an²/V²][V − nb] = nRT',
    ],
    overview:
      'Gases consist of widely separated particles in constant rapid random motion. While the Ideal Gas Equation PV = nRT accurately describes behavior at low pressures and high temperatures, real gas molecules possess finite volume (covolume b) and experience intermolecular attractions (parameter a), requiring the Van der Waals equation.',
    keyConcepts: [
      { term: 'Boyle’s Law', detail: 'At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume: P₁V₁ = P₂V₂.' },
      { term: 'Charles’s Law', detail: 'At constant pressure, the volume of a gas is directly proportional to its absolute temperature in Kelvin: V₁/T₁ = V₂/T₂.' },
      { term: 'Ideal Gas Equation', detail: 'PV = nRT where R = 8.314 J/(mol·K) = 0.0821 L·atm/(mol·K) is the Universal Gas Constant.' },
      { term: 'Dalton’s Law of Partial Pressures', detail: 'The total pressure exerted by a mixture of non-reacting gases equals the sum of individual partial pressures: P_total = Σ P_i.' },
      { term: 'Van der Waals Equation', detail: '[P + (an² / V²)] · (V − nb) = nRT accounting for intermolecular attractions (a) and excluded molecular volume (b).' },
    ],
    importantPoints: [
      'Compressibility factor Z = PV / nRT: For ideal gas Z = 1; for real gases Z < 1 at moderate pressure (attractive forces dominate) and Z > 1 at high pressure (repulsive forces dominate).',
      'Real gases approach ideal behavior at HIGH TEMPERATURE (high kinetic energy overcomes attractions) and LOW PRESSURE (molecules far apart).',
      'Critical Temperature (T_c = 8a / 27Rb) is the temperature above which a gas CANNOT be liquefied regardless of applied pressure.',
      'Surface tension and viscosity characterize the intermolecular forces of the liquid state.',
    ],
    formulas: [
      {
        name: 'Ideal Gas Equation',
        expression: 'P × V = n × R × T',
        description: 'Equation of state for ideal gases.',
      },
      {
        name: 'Van der Waals Real Gas Equation',
        expression: '[P + a(n ÷ V)²] × [V − nb] = n × R × T',
        description: 'Equation of state for real gases.',
      },
      {
        name: 'Graham’s Law of Diffusion',
        expression: 'r₁ ÷ r₂ = √(M₂ ÷ M₁)',
        description: 'Lighter gases diffuse faster.',
      },
    ],
    variables: [
      { symbol: 'R', name: 'Universal Gas Constant', unit: '8.314 J/(mol·K)', description: '0.0821 L·atm/(mol·K).' },
      { symbol: 'a', name: 'Van der Waals Attraction Parameter', unit: 'bar·L²/mol²', description: 'Measure of intermolecular attraction.' },
      { symbol: 'b', name: 'Van der Waals Volume Parameter', unit: 'L/mol', description: 'Excluded effective volume per mole (b = 4 × V_molecule).' },
      { symbol: 'Z', name: 'Compressibility Factor', unit: 'dimensionless', description: 'Z = PV / nRT.' },
    ],
    examples: [
      {
        title: 'Calculating Gas Density using Ideal Gas Law',
        scenario: 'Calculate the density of Carbon Dioxide (CO₂, M = 44 g/mol) at 27 °C (300 K) and 2.0 atm pressure (R = 0.0821 L·atm/(mol·K)).',
        steps: ['Rearrange PV = (m/M)RT ⇒ P = (m/V)(RT/M) = d·RT/M', 'Density d = (P × M) / (R × T)', 'd = (2.0 atm × 44 g/mol) / (0.0821 × 300 K) = 88 / 24.63 = 3.57 g/L'],
        answer: 'Density of CO₂ = 3.57 g/L',
      },
    ],
    practiceQuestions: [
      {
        question: 'Under what conditions of temperature and pressure do real gases show maximum deviation from ideal gas behavior?',
        hint: 'When do molecules get packed closest together with slowest speeds?',
        answer: 'At LOW TEMPERATURE and HIGH PRESSURE (where intermolecular attractions and molecular volume become significant).',
      },
    ],
    applications: [
      { icon: '🤿', title: 'Deep Sea Scuba Heliox Mixes', description: 'Helium replaces nitrogen in deep-diving gas tanks to prevent decompression sickness and nitrogen narcosis.' },
      { icon: '🏭', title: 'Industrial Gas Liquefaction (Linde Process)', description: 'Cools gases below their critical temperature (T_c) using Joule-Thomson adiabatic expansion to produce liquid nitrogen and oxygen.' },
    ],
    commonMistakes: [
      { wrong: 'Using temperature in degrees Celsius (°C) in the gas equation PV = nRT.', right: 'Temperature MUST ALWAYS be converted to absolute KELVIN (K = °C + 273.15) before calculation!' },
    ],
    didYouKnow: 'Johannes Diderik van der Waals was awarded the 1910 Nobel Prize in Physics for his equation of state for gases and liquids that united both phases of matter into a single continuous thermodynamic theory!',
    keyTakeaway: 'Ideal gases follow PV = nRT; real gases deviate due to molecular attractions and volume, modeled accurately by the Van der Waals equation.',
  },

  /* ========================================================================= */
  /* CLASS 11 - BIOLOGY (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c11-bio-cell-the-unit-of-life',
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Cell: The Unit of Life & Eukaryotic Organelles',
    description: 'Explore Singer-Nicolson Fluid Mosaic Model, endomembrane system (ER, Golgi, lysosomes, vacuoles), semi-autonomous mitochondria/chloroplasts, and ribosomes.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [8],
    tags: ['cell biology', 'fluid mosaic model', 'plasma membrane', 'endomembrane system', 'mitochondria', 'chloroplast', 'ribosomes', 'cytoskeleton', 'cilia', 'nucleus', 'chromosomes'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain Singer and Nicolson’s Fluid Mosaic Model (1972) of the quasi-fluid lipid bilayer membrane',
      'Analyze the coordinated Endomembrane System: Endoplasmic Reticulum (RER/SER) → Golgi Apparatus → Lysosomes → Vacuoles',
      'Explain the semi-autonomous endosymbiotic nature of Mitochondria (cristae, ATP synthases) and Chloroplasts (thylakoids, stroma)',
      'Compare 70S prokaryotic/organellar ribosomes with 80S eukaryotic ribosomes and describe the 9+2 axoneme of cilia and flagella',
    ],
    overview:
      'The eukaryotic cell is an elaborate compartmentalized biological system. Singer and Nicolson’s Fluid Mosaic Model describes the plasma membrane as protein icebergs floating in a quasi-fluid lipid bilayer sea. Membrane-bound organelles coordinate protein synthesis, sorting, energy transduction (ATP), and cellular transport.',
    keyConcepts: [
      { term: 'Fluid Mosaic Model', detail: 'A phospholipid bilayer with integrated integral and peripheral proteins possessing quasi-fluid lateral mobility.' },
      { term: 'Endomembrane System', detail: 'Coordinated organelles functioning as a unit: ER synthesizes proteins/lipids, Golgi modifies/packages, lysosomes digest, vacuoles store.' },
      { term: 'Cristae', detail: 'Infoldings of the inner mitochondrial membrane that vastly increase the surface area for electron transport chain enzymes and ATP synthases.' },
      { term: 'Thylakoids & Grana', detail: 'Flattened membrane sacs inside chloroplast stroma stacked into grana that house light-harvesting photosynthetic pigments.' },
      { term: 'Axoneme (9+2 Array)', detail: 'The core microtubular structure of eukaryotic cilia and flagella consisting of 9 peripheral doublets and 1 central pair.' },
    ],
    importantPoints: [
      'Active transport pumps molecules across membranes against concentration gradients using ATP (e.g., Na⁺/K⁺ pump).',
      'Ribosomes (discovered by George Palade in 1953) lack any enclosing membrane, composed of rRNA and proteins.',
      'Centrosomes and centrioles (forming mitotic spindle poles) are found exclusively in animal cells and lack membrane boundaries (9+0 triplet array).',
      'Chromosomes have primary constrictions called centromeres flanked by disc-shaped kinetochore plates for spindle fiber attachment.',
    ],
    formulas: [
      {
        name: 'Ribosome Sedimentation Coefficients',
        expression: 'Prokaryotic 70S (50S + 30S)  |  Eukaryotic 80S (60S + 40S)',
        description: 'Svedberg unit (S = 10⁻¹³ s) sedimentation rate.',
      },
    ],
    variables: [
      { symbol: 'S', name: 'Svedberg Unit', unit: '10⁻¹³ seconds', description: 'Sedimentation coefficient in ultracentrifugation.' },
    ],
    examples: [
      {
        title: 'Evidence for Semi-Autonomous Endosymbiosis',
        scenario: 'List 3 biological features proving that mitochondria and chloroplasts originated as free-living prokaryotes.',
        steps: ['1. Possess their own independent circular double-stranded DNA genomes', '2. Possess their own 70S ribosomes (identical to bacterial ribosomes)', '3. Divide autonomously inside the host cell through binary fission'],
        answer: 'Independent circular DNA, 70S ribosomes, and self-division via binary fission.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are peroxisomes and mitochondria NOT considered part of the endomembrane system?',
        hint: 'Is their functional activity coordinated with the ER-Golgi secretion pathway?',
        answer: 'Because their biochemical functions are not coordinated with the ER-Golgi-lysosome transport and packaging pathway.',
      },
    ],
    applications: [
      { icon: '💊', title: 'Targeted Liposomal Nanomedicine', description: 'Synthetic phospholipid bilayer liposomes deliver chemotherapy drugs directly to tumor cell receptors.' },
      { icon: '🧫', title: 'Mitochondrial Replacement Therapy (MRT)', description: 'Replaces defective maternal mitochondrial DNA to prevent devastating congenital metabolic disorders.' },
    ],
    commonMistakes: [
      { wrong: 'Sedimentation units add up algebraically: 50S + 30S = 80S.', right: 'Svedberg units depend on shape and surface area, not additive mass! 50S + 30S assemble into a 70S ribosome.' },
    ],
    didYouKnow: 'The inner membrane of a single human liver cell’s mitochondria has an unfolded surface area exceeding 40 times the outer surface area of the entire cell itself!',
    keyTakeaway: 'The eukaryotic cell uses the fluid mosaic membrane and specialized organelles to coordinate compartmentalized biochemical metabolism.',
  },
  {
    id: 'c11-bio-biomolecules',
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Biomolecules: Proteins, Nucleic Acids and Enzyme Kinetics',
    description: 'Explore amino acids, peptide bonds, protein secondary/tertiary structures, DNA/RNA nucleotides, carbohydrates, and Michaelis-Menten enzyme kinetics.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [9],
    tags: ['biomolecules', 'amino acids', 'peptide bond', 'proteins', 'nucleic acids', 'dna', 'rna', 'enzymes', 'activation energy', 'michaelis menten', 'competitive inhibition', 'coenzymes'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Classify biomacromolecules (proteins, polysaccharides, nucleic acids) and micromolecules (amino acids, nucleotides, lipids)',
      'Describe protein structural hierarchy: Primary (peptide bonds), Secondary (α-helix, β-sheet), Tertiary (3D folding), and Quaternary (Hemoglobin)',
      'Analyze Watson-Crick B-DNA double helix: antiparallel strands, complementary base pairing (A=T, G≡C), and 3.4 nm pitch',
      'Explain how enzymes accelerate biochemical reactions by lowering Activation Energy (E_a)',
      'Analyze enzyme kinetics: substrate concentration, temperature/pH denaturation, and competitive inhibition (e.g., malonate inhibiting succinate dehydrogenase)',
    ],
    overview:
      'Living systems are composed of carbon-based organic biomolecules. Proteins are heteropolymers of 20 standard L-amino acids linked by peptide bonds. Nucleic acids (DNA, RNA) store and transmit hereditary genetic information. Enzymes are biological biocatalysts that accelerate reaction rates by millions of times by stabilizing transition states and lowering activation energy.',
    keyConcepts: [
      { term: 'Zwitterion', detail: 'An amino acid with ionized positive (NH₃⁺) and negative (COO⁻) charges simultaneously at neutral isoelectric pH.' },
      { term: 'Peptide Bond', detail: 'The covalent amide bond (−CO−NH−) formed by dehydration condensation between the carboxyl group of one amino acid and amino group of another.' },
      { term: 'B-DNA Double Helix', detail: 'Right-handed double helix with antiparallel strands, 10 base pairs per 3.4 nm pitch, and diameter of 2.0 nm.' },
      { term: 'Enzyme Active Site', detail: 'A specific 3D crevice in the tertiary structure of an enzyme where substrate molecules bind to form an Enzyme-Substrate [ES] complex.' },
      { term: 'Competitive Inhibition', detail: 'An inhibitor with structural resemblance to the substrate binds the active site, increasing K_m without changing V_max.' },
    ],
    importantPoints: [
      'Lipids (fats, phospholipids) have molecular weights < 800 Da but fractionate in the acid-insoluble pool because they form large insoluble vesicles upon cell homogenization.',
      'RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase) is the most abundant protein in the entire biosphere; Collagen is the most abundant animal protein.',
      'Cellulose is a linear homopolymer of β-D-glucose with β(1→4) glycosidic bonds that cannot be digested by human amylases.',
      'Coenzymes are organic prosthetic factors (often derived from vitamins like NAD, FAD) essential for enzyme catalytic activity.',
    ],
    formulas: [
      {
        name: 'Michaelis-Menten Equation',
        expression: 'v = (V_max × [S]) ÷ (K_m + [S])',
        description: 'Enzyme catalytic velocity vs substrate concentration.',
      },
      {
        name: 'B-DNA Helix Dimensions',
        expression: 'Pitch = 3.4 nm  |  Distance between base pairs = 0.34 nm  |  Helix Diameter = 2.0 nm',
        description: 'Physical dimensions of Watson-Crick B-DNA.',
      },
    ],
    variables: [
      { symbol: 'V_max', name: 'Maximum Reaction Velocity', unit: 'μmol/min', description: 'Enzyme saturation speed.' },
      { symbol: 'K_m', name: 'Michaelis Constant', unit: 'mol/L', description: 'Substrate concentration at half V_max (measure of affinity).' },
    ],
    examples: [
      {
        title: 'Action of Competitive Inhibitor Malonate',
        scenario: 'Explain how malonate inhibits the enzyme succinate dehydrogenase in the cellular Krebs cycle.',
        steps: ['Malonate closely resembles the true substrate succinate in chemical structure', 'Competes with succinate for the enzyme active site, preventing substrate binding', 'Inhibition can be reversed by adding excess high concentrations of true substrate succinate'],
        answer: 'Malonate is a competitive inhibitor that blocks the active site reversibly.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does an enzyme lose its catalytic activity when heated above 60 °C or placed in extreme acidic/basic pH?',
        hint: 'What happens to the 3D tertiary structure and hydrogen bonds?',
        answer: 'Extreme heat or pH disrupts tertiary hydrogen and ionic bonds, denaturing the 3D active site conformation permanently.',
      },
    ],
    applications: [
      { icon: '💊', title: 'Statin Cholesterol Drugs', description: 'Statins competitively inhibit the enzyme HMG-CoA reductase, preventing cholesterol synthesis in liver cells.' },
      { icon: '🧬', title: 'Polymerase Chain Reaction (PCR)', description: 'Thermostable Taq DNA Polymerase from volcanic bacteria amplifies trace DNA at 95 °C without denaturing.' },
    ],
    commonMistakes: [
      { wrong: 'Competitive inhibitors decrease V_max permanently.', right: 'Competitive inhibitors increase K_m but leave V_max UNCHANGED (can be overcome by adding excess substrate)!' },
    ],
    didYouKnow: 'The enzyme Carbonic Anhydrase in human red blood cells hydrates 600,000 molecules of CO₂ per second, accelerating the reaction rate by an incredible 10 million times!',
    keyTakeaway: 'Biomolecules build living structures; enzymes accelerate biochemical reactions by lowering activation energy.',
  },
  {
    id: 'c11-bio-cell-cycle-and-cell-division',
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Cell Cycle and Cell Division: Mitosis and Meiosis',
    description: 'Explore Interphase (G1, S, G2 phases), Mitosis stages (Prophase, Metaphase, Anaphase, Telophase), and Meiosis I (Crossing Over in Pachytene) & Meiosis II.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [10],
    tags: ['cell cycle', 'interphase', 's phase', 'dna replication', 'mitosis', 'metaphase', 'anaphase', 'telophase', 'cytokinesis', 'meiosis', 'crossing over', 'pachytene', 'chiasmata'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Sequence the phases of the eukaryotic Cell Cycle: G₁ phase → S phase (DNA replication) → G₂ phase → M phase (Karyokinesis + Cytokinesis)',
      'Describe the 4 stages of Mitosis: Prophase, Metaphase (equatorial alignment), Anaphase (chromatid separation), and Telophase',
      'Trace Prophase I substages of Meiosis I: Leptotene, Zygotene (synapsis/synaptonemal complex), Pachytene (Crossing Over via recombinase), Diplotene (chiasmata), and Diakinesis',
      'Compare Mitosis (equational division yielding 2 identical 2n cells) with Meiosis (reductional division yielding 4 recombinant n gametes)',
    ],
    overview:
      'Growth and reproduction of all organisms depend on cell division. The cell cycle comprises Interphase (DNA duplication during S phase) and M phase. Mitosis maintains chromosome ploidy (2n → 2n) for tissue growth and repair. Meiosis halves chromosome ploidy (2n → n) and introduces genetic recombination via crossing over during gamete formation.',
    keyConcepts: [
      { term: 'S Phase (Synthesis)', detail: 'Interphase stage where DNA content doubles from 2C to 4C while chromosome count remains unchanged (2n).' },
      { term: 'Metaphase', detail: 'Chromosomes condense to maximum compactness and align along the cell equatorial plate attached to spindle fibers by kinetochores.' },
      { term: 'Anaphase', detail: 'Centromeres split and sister chromatids separate toward opposite spindle poles.' },
      { term: 'Synapsis & Crossing Over', detail: 'Homologous chromosomes pair up during Zygotene to form bivalents/tetrads, and exchange non-sister chromatid genetic segments during Pachytene.' },
      { term: 'Chiasmata', detail: 'X-shaped points of crossing over visible during Diplotene as homologous chromosomes begin to separate.' },
    ],
    importantPoints: [
      'In S phase, DNA content doubles (2C → 4C), but chromosome number remains 2n (46 chromosomes in humans).',
      'Plant cytokinesis occurs via centrifugal cell plate formation (derived from Golgi phragmoplast); animal cytokinesis occurs by centripetal cleavage furrow.',
      'Meiosis I is reductional (2n → n); Meiosis II is equational (n → n like mitosis).',
      'Crossing over during Pachytene of Prophase I is the primary evolutionary source of genetic variation in sexually reproducing species.',
    ],
    formulas: [
      {
        name: 'Mitotic vs Meiotic Yield',
        expression: '1 Cell (2n) ──(Mitosis)──> 2 Cells (2n)  |  1 Cell (2n) ──(Meiosis)──> 4 Haploid Gametes (n)',
        description: 'Comparative cell division yields.',
      },
    ],
    variables: [
      { symbol: '2n', name: 'Diploid Chromosome Number', unit: '46 in humans', description: 'Somatic cell ploidy.' },
      { symbol: 'n', name: 'Haploid Chromosome Number', unit: '23 in humans', description: 'Gametic ploidy.' },
    ],
    examples: [
      {
        title: 'DNA Content vs Chromosome Number During Cell Cycle',
        scenario: 'A human somatic cell has 46 chromosomes (2n) and 2C DNA content in G₁ phase. What are the chromosome numbers and DNA content in (a) G₂ phase, and (b) after Mitosis?',
        steps: ['(a) G₂ phase: S phase doubled DNA to 4C, but chromosome number remains 46 (2n)', '(b) After Mitosis: Anaphase separated chromatids equally, resulting in 2 daughter cells each with 46 chromosomes (2n) and 2C DNA content'],
        answer: 'G₂: 46 chromosomes, 4C DNA; Post-Mitosis: 46 chromosomes, 2C DNA.',
      },
    ],
    practiceQuestions: [
      {
        question: 'At which specific stage of Meiosis does crossing over occur, and which enzyme mediates this genetic exchange?',
        hint: 'Recall the 5 sub-stages of Prophase I.',
        answer: 'Pachytene stage of Prophase I; mediated by the enzyme Recombinase.',
      },
    ],
    applications: [
      { icon: '🔬', title: 'Clinical Karyotype Diagnostics', description: 'Colchicine halts cells at Metaphase to photograph condensed chromosomes and diagnose Down Syndrome (Trisomy 21).' },
      { icon: '💊', title: 'Chemotherapy Microtubule Inhibitors', description: 'Paclitaxel (Taxol) blocks mitotic spindle fiber disassembly, halting cancer cell proliferation.' },
    ],
    commonMistakes: [
      { wrong: 'In S phase, the chromosome count doubles from 46 to 92.', right: 'Chromosome count STAYS AT 46; only the DNA content doubles from 2C to 4C as two sister chromatids attach to one centromere!' },
    ],
    didYouKnow: 'Your bone marrow undergoes continuous mitosis to produce over 2 million brand new red blood cells every single second of your life!',
    keyTakeaway: 'The cell cycle regulates DNA replication in S phase; mitosis produces identical 2n somatic cells, while meiosis generates genetic diversity in n gametes.',
  },
  {
    id: 'c11-bio-photosynthesis-in-higher-plants',
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Photosynthesis in Higher Plants: Light Reactions & C4 Cycle',
    description: 'Master thylakoid Light Reactions (Z-scheme, non-cyclic photophosphorylation, chemiosmosis ATP synthesis), Calvin C3 Cycle, C4 pathway (Kranz anatomy), and photorespiration.',
    estimatedTime: 22,
    conceptId: 'photosynthesis',
    ncertChapters: [13],
    tags: ['photosynthesis', 'light reactions', 'z scheme', 'photosystem i', 'photosystem ii', 'chemiosmosis', 'calvin cycle', 'rubisco', 'c4 pathway', 'kranz anatomy', 'photorespiration'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Trace non-cyclic photophosphorylation (Z-Scheme) across PS II (P680) and PS I (P700) generating ATP and NADPH',
      'Explain Peter Mitchell’s Chemiosmotic Hypothesis: Proton gradient (ΔpH) across thylakoid membranes driving CF₀-CF₁ ATP synthase',
      'Analyze the 3 stages of the Calvin C3 Cycle: Carboxylation (by RuBisCO), Reduction (triose phosphate), and Regeneration of RuBP',
      'Describe the C4 pathway (Hatch-Slack) in maize/sugarcane: Kranz anatomy, PEP carboxylase, and avoidance of wasteful photorespiration',
    ],
    overview:
      'Photosynthesis is an anabolic endergonic process converting solar light energy into chemical energy stored in glucose. Light-dependent reactions in thylakoid membranes photolyze water to produce ATP and NADPH. In the stroma, the Calvin cycle utilizes ATP and NADPH to reduce CO₂ into carbohydrates. Tropical C4 plants evolved Kranz anatomy to eliminate wasteful photorespiration.',
    keyConcepts: [
      { term: 'Z-Scheme', detail: 'The non-cyclic electron transport chain linking PS II (P680) and PS I (P700) generating ATP and NADPH with water photolysis.' },
      { term: 'Chemiosmotic Hypothesis', detail: 'Protons accumulate inside the thylakoid lumen; their flow back to stroma through CF₀-CF₁ ATP synthase drives ATP synthesis.' },
      { term: 'RuBisCO', detail: 'Ribulose-1,5-bisphosphate carboxylase-oxygenase: catalyzes CO₂ fixation in C3 plants, but can fix O₂ causing wasteful photorespiration.' },
      { term: 'Kranz Anatomy', detail: 'Special leaf anatomy of C4 plants with radially arranged bundle sheath cells rich in chloroplasts surrounded by mesophyll cells.' },
      { term: 'PEP Carboxylase', detail: 'Primary CO₂-fixing enzyme in C4 mesophyll cells having high affinity for CO₂ and zero oxygenase activity.' },
    ],
    importantPoints: [
      'Water splitting complex is associated with PS II on the inner lumen side of the thylakoid membrane: 2H₂O → 4H⁺ + 4e⁻ + O₂.',
      'Synthesis of one glucose molecule (C₆H₁₂O₆) in C3 plants requires 6 turns of Calvin cycle consuming 18 ATP and 12 NADPH.',
      'Photorespiration (C2 cycle) consumes ATP and releases CO₂ without producing sugars, decreasing photosynthetic efficiency by up to 25% in C3 plants.',
      'C4 plants (maize, sugarcane, sorghum) are twice as efficient as C3 plants in hot dry tropical climates.',
    ],
    formulas: [
      {
        name: 'Calvin Cycle Energetics (for 1 Glucose)',
        expression: '6 CO₂ + 18 ATP + 12 NADPH → 1 Glucose + 18 ADP + 12 NADP⁺ + 18 Pi',
        description: 'Biochemical energy requirement for 1 glucose molecule.',
      },
    ],
    variables: [
      { symbol: 'PS II (P680)', name: 'Photosystem II', unit: '680 nm absorption', description: 'Photolyzes water.' },
      { symbol: 'PS I (P700)', name: 'Photosystem I', unit: '700 nm absorption', description: 'Reduces NADP⁺ to NADPH.' },
    ],
    examples: [
      {
        title: 'Why C4 Plants are More Efficient in Hot Climates',
        scenario: 'Explain why maize yields high biomass in hot dry conditions where wheat (C3) suffers photorespiratory yield loss.',
        steps: ['Maize fixes CO₂ using PEP Carboxylase in mesophyll cells (no oxygenase activity)', 'Pumps 4-carbon malic acid into bundle sheath cells around RuBisCO', 'Decarboxylation maintains ultra-high CO₂ concentration around RuBisCO, preventing oxygen binding', 'Photorespiration is 100% suppressed, maximizing glucose synthesis'],
        answer: 'Kranz anatomy and PEP carboxylase concentrate CO₂, completely suppressing photorespiration.',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many ATP and NADPH molecules are consumed in the Calvin Cycle to synthesize ONE molecule of glucose in a C3 plant?',
        hint: 'Each turn fixes 1 CO₂ using 3 ATP and 2 NADPH; 6 turns produce 1 glucose.',
        answer: '18 ATP and 12 NADPH molecules.',
      },
    ],
    applications: [
      { icon: '🌾', title: 'C4 Rice Genetic Engineering Project', description: 'International consortium engineers C4 photosynthetic machinery into C3 rice crops to boost global grain yields by 50%.' },
      { icon: '🌿', title: 'Algal Biofuel Photobioreactors', description: 'Optimizes thylakoid light-harvesting antenna complexes in microalgae to maximize hydrocarbon lipid synthesis for aviation fuel.' },
    ],
    commonMistakes: [
      { wrong: 'The Dark Reactions (Calvin cycle) occur only at midnight in total darkness.', right: 'Dark reactions do not require direct photons, but DEPEND ON ATP and NADPH produced by daytime light reactions; they stop shortly after dark!' },
    ],
    didYouKnow: 'Melvin Calvin used radioactive Carbon-14 (¹⁴C) tracer chromatography on Chlorella algae to map the complete photosynthetic carbon fixation cycle, winning the 1961 Nobel Prize!',
    keyTakeaway: 'Light reactions generate ATP/NADPH via thylakoid chemiosmosis; the Calvin cycle fixes CO₂, with C4 plants avoiding photorespiration.',
  },
  {
    id: 'c11-bio-respiration-in-plants',
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Respiration in Plants: Glycolysis, Krebs Cycle & ETC',
    description: 'Master Glycolysis (EMP pathway), Link Reaction (Acetyl-CoA), Krebs Citric Acid Cycle, Mitochondrial Electron Transport Chain (Complexes I–IV), and ATP yield.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [14],
    tags: ['cellular respiration', 'glycolysis', 'emp pathway', 'krebs cycle', 'citric acid cycle', 'electron transport chain', 'etc', 'chemiosmosis', 'atp synthase', 'respiratory quotient'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Trace the 10-step Glycolytic EMP Pathway in cytoplasm converting 1 Glucose into 2 Pyruvate yielding net 2 ATP and 2 NADH',
      'Explain the Link Reaction (Oxidative Decarboxylation of pyruvate to Acetyl-CoA by pyruvate dehydrogenase)',
      'Trace the Krebs Citric Acid Cycle in the mitochondrial matrix generating NADH, FADH₂, GTP, and CO₂',
      'Explain the Mitochondrial Electron Transport Chain (Complexes I–IV) and Oxidative Phosphorylation via Complex V (F₀-F₁ ATP Synthase)',
      'Calculate theoretical net ATP yield (~36–38 ATP per glucose) and Respiratory Quotient (RQ = CO₂ evolved / O₂ consumed)',
    ],
    overview:
      'Cellular respiration is a catabolic exergonic process releasing metabolic energy from food substrates. Cytoplasmic glycolysis breaks 1 glucose into 2 pyruvate molecules. Under aerobic conditions, pyruvate enters the mitochondrial matrix for the Krebs cycle, transferring high-energy electrons via NADH and FADH₂ to the inner membrane electron transport chain to generate ATP.',
    keyConcepts: [
      { term: 'Glycolysis (EMP Pathway)', detail: 'The universal 10-step anaerobic cytoplasmic pathway (discovered by Embden, Meyerhof, and Parnas) converting glucose to 2 pyruvate.' },
      { term: 'Krebs Cycle (TCA Cycle)', detail: 'A cyclic matrix pathway oxidizing 2-carbon Acetyl-CoA into 2 CO₂, 3 NADH, 1 FADH₂, and 1 GTP per turn (Hans Krebs, 1937).' },
      { term: 'Complex I to IV (ETC)', detail: 'Multimeric inner mitochondrial membrane protein complexes that transfer electrons to final electron acceptor O₂ while pumping H⁺ into intermembrane space.' },
      { term: 'Complex V (ATP Synthase)', detail: 'Rotary nanomachine driven by proton motive force to synthesize ATP from ADP and inorganic phosphate.' },
      { term: 'Respiratory Quotient (RQ)', detail: 'The ratio of volume of CO₂ evolved to volume of O₂ consumed: RQ = 1.0 (Carbohydrates), RQ = 0.7 (Fats), RQ = 0.9 (Proteins).' },
    ],
    importantPoints: [
      'Oxygen acts as the terminal electron acceptor in the ETC, combining with electrons and protons to form metabolic water (½O₂ + 2e⁻ + 2H⁺ → H₂O).',
      'Oxidation of 1 NADH yields 3 ATP; oxidation of 1 FADH₂ yields 2 ATP in oxidative phosphorylation.',
      'Cyanide and carbon monoxide poison Complex IV (cytochrome c oxidase), halting cellular respiration instantly.',
      'Respiration is an amphibolic pathway because its intermediates are used in both catabolic breakdown and anabolic biosynthesis.',
    ],
    formulas: [
      {
        name: 'Respiratory Quotient (RQ)',
        expression: 'RQ = Volume of CO₂ evolved ÷ Volume of O₂ consumed',
        description: 'RQ = 1.0 (Glucose: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O).',
      },
      {
        name: 'Complete Aerobic ATP Yield',
        expression: '1 Glucose ──(Aerobic Oxidation)──> 36 to 38 ATP + 6 CO₂ + 6 H₂O',
        description: 'Total theoretical energy harvest.',
      },
    ],
    variables: [
      { symbol: 'NADH', name: 'Nicotinamide Adenine Dinucleotide', unit: 'reduced coenzyme', description: 'Yields 3 ATP in ETC.' },
      { symbol: 'FADH₂', name: 'Flavin Adenine Dinucleotide', unit: 'reduced coenzyme', description: 'Yields 2 ATP in ETC.' },
    ],
    examples: [
      {
        title: 'Calculating RQ of Tripalmitin Fat',
        scenario: 'Calculate the Respiratory Quotient for complete oxidation of the fatty acid tripalmitin: 2 C₅₁H₉₈O₆ + 145 O₂ → 102 CO₂ + 98 H₂O + Energy.',
        steps: ['Volume of CO₂ evolved = 102 molecules', 'Volume of O₂ consumed = 145 molecules', 'RQ = 102 / 145 = 0.703 ≈ 0.7'],
        answer: 'RQ = 0.7 (typical for fat oxidation)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why is the citric acid cycle also called the Tricarboxylic Acid (TCA) cycle?',
        hint: 'What is the first stable product formed when Acetyl-CoA joins oxaloacetate?',
        answer: 'The first product formed is Citric Acid, which possesses three carboxylic acid groups (−COOH).',
      },
    ],
    applications: [
      { icon: '🏃', title: 'Athletic VO₂ Max Testing', description: 'Measures maximum rate of oxygen consumption during peak aerobic cellular respiration.' },
      { icon: '🥖', title: 'Industrial Alcohol Fermentation', description: 'Anaerobic yeast glycolysis converts molasses sugars into commercial ethanol fuel and alcoholic beverages.' },
    ],
    commonMistakes: [
      { wrong: 'Glycolysis takes place inside the mitochondrial matrix.', right: 'Glycolysis occurs EXCLUSIVELY in the CYTOPLASM; only the subsequent Krebs cycle and ETC occur inside mitochondria!' },
    ],
    didYouKnow: 'The rotor of mitochondrial ATP Synthase spins at over 9,000 revolutions per minute, producing your entire body weight in ATP molecules every single day!',
    keyTakeaway: 'Respiration oxidizes glucose through cytoplasmic glycolysis, mitochondrial Krebs cycle, and ETC chemiosmosis to generate ATP.',
  },

  /* ========================================================================= */
  /* CLASS 11 - MATHEMATICS (5 Topics)                                         */
  /* ========================================================================= */
  {
    id: 'c11-math-sets-relations-functions',
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Sets, Relations and Functions',
    description: 'Master set operations (union, intersection, De Morgan’s laws), Cartesian products (A × B), relations, domain, range, and types of functions (identity, modulus, signum, greatest integer).',
    estimatedTime: 22,
    conceptId: 'probability',
    ncertChapters: [1, 2],
    tags: ['sets', 'subsets', 'power set', 'de morgan laws', 'cartesian product', 'relations', 'functions', 'domain', 'range', 'modulus function', 'greatest integer function'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Perform set algebra (Union, Intersection, Difference, Complement) and verify De Morgan’s Laws: (A ∪ B)′ = A′ ∩ B′',
      'Define the Cartesian Product A × B and calculate the total number of relations from set A to set B (2^(m·n))',
      'Determine the Domain, Codomain, and Range of relations and functions',
      'Analyze standard real functions and sketch their graphs: Identity, Polynomial, Rational, Modulus f(x)=|x|, Signum, and Greatest Integer f(x)=[x]',
    ],
    overview:
      'Set theory, formulated by Georg Cantor, provides the foundational language of modern mathematics. A relation from set A to set B is a subset of the Cartesian product A × B. A function f: A → B is a special relation where every element of domain A is associated with exactly one unique image in codomain B.',
    keyConcepts: [
      { term: 'Set & Power Set', detail: 'A well-defined collection of distinct objects; Power Set P(A) is the set of all subsets of A (total subsets = 2ⁿ).' },
      { term: 'De Morgan’s Laws', detail: '(A ∪ B)′ = A′ ∩ B′  and  (A ∩ B)′ = A′ ∪ B′.' },
      { term: 'Cartesian Product (A × B)', detail: 'The set of all ordered pairs (a, b) such that a ∈ A and b ∈ B; n(A × B) = n(A) · n(B).' },
      { term: 'Function f: A → B', detail: 'A relation where each element x ∈ A has a unique image f(x) ∈ B (passes the Vertical Line Test).' },
      { term: 'Greatest Integer Function [x]', detail: 'f(x) = [x] gives the greatest integer less than or equal to x (e.g., [2.7] = 2; [−1.2] = −2).' },
    ],
    importantPoints: [
      'Inclusion-Exclusion Principle: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
      'Modulus function f(x) = |x| = x for x ≥ 0 and −x for x < 0; Domain = ℝ, Range = [0, ∞).',
      'Signum function sgn(x) = 1 (for x > 0), 0 (for x = 0), −1 (for x < 0); Range = {−1, 0, 1}.',
      'A relation is NOT a function if a single domain element maps to two different codomain values.',
    ],
    formulas: [
      {
        name: 'Inclusion-Exclusion Principle',
        expression: 'n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)',
        description: 'Cardinality of union of 3 sets.',
      },
      {
        name: 'De Morgan’s Laws',
        expression: '(A ∪ B)′ = A′ ∩ B′  and  (A ∩ B)′ = A′ ∪ B′',
        description: 'Complement laws in set theory.',
      },
    ],
    variables: [
      { symbol: 'n(A)', name: 'Cardinality', unit: 'integer', description: 'Number of elements in set A.' },
      { symbol: 'Dom(f)', name: 'Domain', unit: 'set', description: 'Valid input values.' },
      { symbol: 'Ran(f)', name: 'Range', unit: 'set', description: 'Set of all output images f(x).' },
    ],
    examples: [
      {
        title: 'Survey Problem using Inclusion-Exclusion',
        scenario: 'In a survey of 400 students, 100 like Mathematics, 150 like Physics, and 50 like both. How many like neither subject?',
        steps: ['n(U) = 400, n(M) = 100, n(P) = 150, n(M ∩ P) = 50', 'n(M ∪ P) = n(M) + n(P) − n(M ∩ P) = 100 + 150 − 50 = 200', 'Students liking neither = n(U) − n(M ∪ P) = 400 − 200 = 200'],
        answer: '200 students like neither subject.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the domain and range of the real function f(x) = √(9 − x²).',
        hint: 'Under radical requires 9 − x² ≥ 0 ⇒ x² ≤ 9.',
        answer: 'Domain = [−3, 3]; Range = [0, 3].',
      },
    ],
    applications: [
      { icon: '🗄️', title: 'Relational Database SQL Queries', description: 'SQL relational databases execute inner joins, unions, and intersections using Cartesian product and set algebra.' },
      { icon: '💻', title: 'Computer Science Type Theory', description: 'Programming language compiler type checkers verify function domain mappings (f: InputType → OutputType).' },
    ],
    commonMistakes: [
      { wrong: 'Evaluating [−3.7] = −3 in greatest integer functions.', right: '[−3.7] = −4, because −4 is the greatest integer that is LESS than or equal to −3.7!' },
    ],
    didYouKnow: 'Georg Cantor founded set theory in 1874 and discovered that there are different "sizes" of infinity: the set of real numbers ℝ is strictly larger than the set of integers ℤ!',
    keyTakeaway: 'Sets and Cartesian products define relations and functions; domain and range characterize mathematical transformations.',
  },
  {
    id: 'c11-math-trigonometric-functions',
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Trigonometric Functions & Compound Angles',
    description: 'Master radian measure (π rad = 180°), unit circle circular definitions, compound angle identities (sin(A±B), cos(A±B)), multiple angles (sin 2x, cos 2x, tan 2x), and general solutions.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [3],
    tags: ['trigonometry', 'radian', 'unit circle', 'astc rule', 'compound angles', 'multiple angles', 'sin2x', 'cos2x', 'transformation formulas'],
    simulationId: 'unit-circle',
    learningObjectives: [
      'Convert between degrees and radian measures: Angle in radians θ = Arc length (l) / Radius (r)',
      'Extend trigonometric functions to the 4 Quadrants on the Unit Circle using the ASTC (All-Sin-Tan-Cos) rule',
      'Derive and apply Compound Angle Identities: cos(x ± y) = cos x cos y ∓ sin x sin y and sin(x ± y) = sin x cos y ± cos x sin y',
      'Apply Double & Triple Angle Formulas: sin 2x = 2sin x cos x, cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x, tan 2x',
      'Apply Product-to-Sum and Sum-to-Product transformation formulas (C-D formulas)',
    ],
    overview:
      'In higher mathematics, trigonometric functions are defined on the continuous real line ℝ as circular coordinates (cos θ, sin θ) on the unit circle x² + y² = 1. Angle is measured in radians (1 radian ≈ 57.3°). Compound angle and double angle identities form the foundation for calculus and harmonic analysis.',
    keyConcepts: [
      { term: 'Radian Measure', detail: 'The angle subtended at the centre of a circle by an arc of length equal to radius: θ = l / r (π radians = 180°).' },
      { term: 'ASTC Rule', detail: 'Quadrant signs: QI (All positive), QII (Sin/Cosec positive), QIII (Tan/Cot positive), QIV (Cos/Sec positive).' },
      { term: 'Compound Angle Formulas', detail: 'cos(x + y) = cos x cos y − sin x sin y  and  sin(x + y) = sin x cos y + cos x sin y.' },
      { term: 'Double Angle Formulas', detail: 'cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x  and  sin 2x = 2sin x cos x.' },
      { term: 'Transformation (C-D) Formulas', detail: 'sin C + sin D = 2 sin((C+D)/2) cos((C−D)/2)  and  cos C + cos D = 2 cos((C+D)/2) cos((C−D)/2).' },
    ],
    importantPoints: [
      'Periodicities: sin x, cos x, sec x, cosec x have fundamental period 2π; tan x and cot x have period π.',
      'sin(−x) = −sin x (odd function); cos(−x) = +cos x (even function).',
      'Half-angle formulas: sin²(x/2) = (1 − cos x) / 2 and cos²(x/2) = (1 + cos x) / 2 (vital in integration!).',
    ],
    formulas: [
      {
        name: 'Compound Angle Identities',
        expression: 'sin(x ± y) = sin x cos y ± cos x sin y  |  cos(x ± y) = cos x cos y ∓ sin x sin y',
        description: 'Addition and subtraction angle theorems.',
      },
      {
        name: 'Double Angle Formulas',
        expression: 'sin 2x = 2 sin x cos x  |  cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x',
        description: 'Multiple angle expansions.',
      },
    ],
    variables: [
      { symbol: 'θ', name: 'Angle', unit: 'radians (rad)', description: 'Circular angle on unit circle.' },
    ],
    examples: [
      {
        title: 'Finding Exact Value of sin 15° using Compound Angles',
        scenario: 'Find the exact radical value of sin 15° without using a calculator.',
        steps: ['Express 15° as (45° − 30°)', 'Apply: sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30°', '= (1/√2) × (√3/2) − (1/√2) × (1/2)', '= (√3 / 2√2) − (1 / 2√2) = (√3 − 1) / 2√2 = (√6 − √2) / 4'],
        answer: '(√6 − √2) / 4',
      },
    ],
    practiceQuestions: [
      {
        question: 'Prove that: (sin 5x + sin 3x) / (cos 5x + cos 3x) = tan 4x.',
        hint: 'Apply C-D formulas: sin C + sin D and cos C + cos D.',
        answer: '[2 sin 4x cos x] / [2 cos 4x cos x] = sin 4x / cos 4x = tan 4x (Proved!).',
      },
    ],
    applications: [
      { icon: '📡', title: 'Fourier Series Signal Decomposition', description: 'Deconstructs complex telecommunication audio and video waveforms into harmonic series of pure sines and cosines.' },
      { icon: '🎮', title: '3D Graphics Rotations', description: 'Quaternions and rotation matrices use trigonometric compound angles to rotate 3D video game camera viewpoints.' },
    ],
    commonMistakes: [
      { wrong: 'Writing cos(x + y) = cos x cos y + sin x sin y with a plus sign.', right: 'In cosine addition, the sign REVERSES: cos(x + y) = cos x cos y MINUS sin x sin y!' },
    ],
    didYouKnow: 'Indian astronomer Madhava of Sangamagrama discovered the infinite series expansions for sine, cosine, and arctangent in the 14th century, 300 years before European mathematicians James Gregory and Gottfried Leibniz!',
    keyTakeaway: 'Radian measures and unit circle definitions extend trigonometry to ℝ; compound angle and double angle identities drive calculus transformations.',
  },
  {
    id: 'c11-math-linear-inequalities',
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Linear Inequalities and Graphical Solutions',
    description: 'Solve linear inequalities in one variable algebraically, represent solution sets on real number line intervals, and graph linear inequalities in two variables (feasible regions).',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [6],
    tags: ['linear inequalities', 'inequalities', 'intervals', 'number line', 'half plane', 'feasible region', 'algebra', 'linear programming'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Solve linear inequalities in one variable applying rules: reversing inequality sign when multiplying/dividing by negative numbers',
      'Represent solution sets using interval notation: open (a, b), closed [a, b], semi-open [a, b), and plot on the real number line',
      'Graph linear inequalities in two variables ax + by ≤ c on the Cartesian plane by identifying closed/open half-planes using test points',
      'Find the common Feasible Region satisfying a system of simultaneous linear inequalities',
    ],
    overview:
      'Two real numbers or algebraic expressions related by the symbols <, >, ≤, or ≥ form an inequality. Unlike equations with discrete root points, inequalities have continuous solution sets represented as intervals. In two variables, linear inequalities define 2D half-planes whose intersection forms the feasible solution region.',
    keyConcepts: [
      { term: 'Inequality Sign Reversal', detail: 'Multiplying or dividing both sides of an inequality by a negative number REVERSES the inequality sign (e.g., −2x < 6 ⇒ x > −3).' },
      { term: 'Interval Notation', detail: 'Open interval (a, b) = {x : a < x < b}; Closed interval [a, b] = {x : a ≤ x ≤ b}.' },
      { term: 'Half-Plane', detail: 'A straight line ax + by = c divides the Cartesian plane into two half-planes (left/right or upper/lower).' },
      { term: 'Feasible Region', detail: 'The common overlapping shaded region satisfying all inequalities in a simultaneous system.' },
    ],
    importantPoints: [
      'Equal numbers may be added to or subtracted from both sides without changing the inequality sign.',
      'A strict inequality (< or >) is plotted with a DASHED boundary line; a non-strict inequality (≤ or ≥) uses a SOLID boundary line.',
      'Use the origin (0, 0) as a quick test point to determine which side of the boundary line to shade.',
    ],
    formulas: [
      {
        name: 'Negative Multiplication Rule',
        expression: 'If a < b and c < 0,  then  a · c > b · c',
        description: 'Reverses inequality direction.',
      },
    ],
    variables: [
      { symbol: '[a, b]', name: 'Closed Interval', unit: 'real set', description: 'Includes endpoints a and b.' },
      { symbol: '(a, b)', name: 'Open Interval', unit: 'real set', description: 'Excludes endpoints.' },
    ],
    examples: [
      {
        title: 'Solving and Inverting Signs',
        scenario: 'Solve for real x: (3x − 4) / 2 ≥ (x + 1) / 4 − 1',
        steps: ['Multiply entire inequality by 4 (LCM): 2(3x − 4) ≥ (x + 1) − 4', '6x − 8 ≥ x − 3', 'Transpose terms: 6x − x ≥ 8 − 3 ⇒ 5x ≥ 5', 'Divide by 5: x ≥ 1', 'Interval notation: x ∈ [1, ∞)'],
        answer: 'x ∈ [1, ∞)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Solve the system of inequalities for real x: 2(2x + 3) − 10 < 6(x − 2) and (2x − 3) / 4 + 6 ≥ 2 + (4x) / 3.',
        hint: 'Solve each inequality independently and find the common intersection interval.',
        answer: 'x ∈ (4, 49/10]  (or 4 < x ≤ 4.9)',
      },
    ],
    applications: [
      { icon: '💼', title: 'Linear Programming Optimization', description: 'Factory managers maximize profits subject to linear inequality resource constraints (labor hours, raw materials).' },
      { icon: '💊', title: 'Therapeutic Drug Dosing Windows', description: 'Pharmacologists define safe therapeutic dosage intervals (Min Effective Dose ≤ Dose ≤ Toxic Threshold).' },
    ],
    commonMistakes: [
      { wrong: 'Dividing −3x ≥ 9 to get x ≥ −3 without changing the sign.', right: 'When dividing by a NEGATIVE number, the inequality sign MUST FLIP: x ≤ −3!' },
    ],
    didYouKnow: 'George Dantzig invented the Simplex Algorithm in 1947 to solve massive systems of thousands of linear inequalities, revolutionizing military logistics and global airline scheduling!',
    keyTakeaway: 'Linear inequalities yield continuous interval solutions; multiplying by negatives flips inequality signs and 2D systems define feasible regions.',
  },
  {
    id: 'c11-math-permutations-and-combinations',
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Permutations, Combinations & Counting Principles',
    description: 'Master Fundamental Principle of Counting (multiplication & addition), Factorials (n!), Permutations ⁿP_r (order matters), Combinations ⁿC_r (selection), and Pascal’s identity.',
    estimatedTime: 22,
    conceptId: 'probability',
    ncertChapters: [7],
    tags: ['permutations', 'combinations', 'counting principle', 'factorial', 'nPr', 'nCr', 'combinations selection', 'pascals identity'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Apply the Fundamental Principle of Counting (Multiplication Rule for sequential events, Addition Rule for mutually exclusive events)',
      'Calculate factorials (n! = n · (n−1) · ... · 1; 0! = 1) and simplify factorial quotients',
      'Compute Permutations: ⁿP_r = n! / (n − r)! when arrangement order matters (words, seating, digits)',
      'Compute Combinations: ⁿC_r = n! / [r!(n − r)!] when selection order does not matter (teams, cards, committees)',
      'Apply key identities: ⁿC_r = ⁿC_(n−r) and Pascal’s Identity: ⁿC_r + ⁿC_(r−1) = ⁿ⁺¹C_r',
    ],
    overview:
      'Combinatorics is the mathematical branch of systematic counting without listing all possibilities. The Fundamental Principle of Multiplication states that if an event occurs in m ways followed by another in n ways, the total sequential possibilities are m × n. Permutations count ordered arrangements, whereas Combinations count unordered selections.',
    keyConcepts: [
      { term: 'Fundamental Multiplication Principle', detail: 'If one operation can be performed in m ways and a second independent operation in n ways, both in succession can be done in m × n ways.' },
      { term: 'Factorial (n!)', detail: 'The product of the first n natural numbers: n! = n × (n−1) × (n−2) × ... × 1 (by definition, 0! = 1).' },
      { term: 'Permutation (ⁿP_r)', detail: 'An ordered arrangement of r objects chosen from n distinct objects: ⁿP_r = n! / (n − r)!.' },
      { term: 'Combination (ⁿC_r)', detail: 'An unordered selection of r objects chosen from n distinct objects: ⁿC_r = n! / [r! · (n − r)!] = ⁿP_r / r!.' },
      { term: 'Pascal’s Identity', detail: 'ⁿC_r + ⁿC_(r−1) = ⁿ⁺¹C_r forming the coefficients of Pascal’s Triangle and the Binomial Theorem.' },
    ],
    importantPoints: [
      'Use PERMUTATIONS when order is crucial (race podium rankings, anagram words, phone pin codes).',
      'Use COMBINATIONS when order does not matter (selecting a committee of 3 students, picking 5 lottery numbers).',
      'Relation: ⁿP_r = r! × ⁿC_r.',
      'Symmetry identity: ⁿC_r = ⁿC_(n−r) (e.g., ¹⁰C₈ = ¹⁰C₂ = (10 × 9) / (2 × 1) = 45).',
    ],
    formulas: [
      {
        name: 'Permutations Formula',
        expression: 'ⁿP_r = n! ÷ (n − r)!',
        description: 'Ordered arrangements of r objects from n.',
      },
      {
        name: 'Combinations Formula',
        expression: 'ⁿC_r = n! ÷ [r! × (n − r)!]',
        description: 'Unordered selections of r objects from n.',
      },
      {
        name: 'Pascal’s Identity',
        expression: 'ⁿC_r + ⁿC_(r−1) = ⁿ⁺¹C_r',
        description: 'Recursive combination addition rule.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Total Objects', unit: 'integer', description: 'Size of source set.' },
      { symbol: 'r', name: 'Selected Objects', unit: 'integer', description: 'Count to arrange or select (0 ≤ r ≤ n).' },
    ],
    examples: [
      {
        title: 'Forming a Cricket Team Committee (Combination)',
        scenario: 'A committee of 5 persons is to be selected from a group of 6 men and 4 women. In how many ways can this be done if the committee must include at least 3 women?',
        steps: ['Case 1: 3 Women and 2 Men = (⁴C₃) × (⁶C₂) = 4 × [(6 × 5)/2] = 4 × 15 = 60', 'Case 2: 4 Women and 1 Man = (⁴C₄) × (⁶C₁) = 1 × 6 = 6', 'Total Ways = Case 1 + Case 2 = 60 + 6 = 66 ways'],
        answer: '66 different ways',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many 4-digit numbers can be formed using the digits 1, 2, 3, 4, 5, 6 with no digit being repeated?',
        hint: 'Use Permutation ⁶P₄ = 6! / (6 − 4)!.',
        answer: '360 numbers  (6 × 5 × 4 × 3 = 360)',
      },
    ],
    applications: [
      { icon: '🔒', title: 'Password Entropy & Security', description: 'Calculates the exponential search space size (e.g., 62⁸ combinations) required to brute-force 8-character alphanumeric passwords.' },
      { icon: '🃏', title: 'Poker & Card Probability', description: 'Computes exact 5-card poker hand probabilities from a 52-card deck using ⁵²C₅ = 2,598,960 possible hands.' },
    ],
    commonMistakes: [
      { wrong: 'Using permutations for selecting committee members where order of selection has zero meaning.', right: 'If the order of members in the chosen group is irrelevant, ALWAYS use Combinations ⁿC_r!' },
    ],
    didYouKnow: 'Indian mathematician Bhaskaracharya II gave the complete mathematical formulas for ⁿP_r and ⁿC_r in his celebrated 1150 CE treatise "Lilavati"!',
    keyTakeaway: 'Counting principles, factorials, permutations ⁿP_r (order matters), and combinations ⁿC_r (selection) systematically enumerate complex possibilities.',
  },
  {
    id: 'c11-math-limits-and-derivatives',
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Limits and Derivatives: First Principles',
    description: 'Master intuitive/algebraic limits (0/0 indeterminate forms), trigonometric limits (lim x→0 sin x/x = 1), derivatives by First Principle, Product Rule, and Quotient Rule.',
    estimatedTime: 22,
    conceptId: 'derivative',
    ncertChapters: [13],
    tags: ['calculus', 'limits', 'indeterminate form', 'trigonometric limits', 'derivative', 'first principle', 'rate of change', 'product rule', 'quotient rule', 'power rule'],
    simulationId: 'derivative-explorer',
    learningObjectives: [
      'Evaluate algebraic limits resolving 0/0 indeterminate forms by factorisation and rationalization',
      'Apply standard limit theorems: lim(x→a) [xⁿ − aⁿ] / [x − a] = n·aⁿ⁻¹ and lim(x→0) (sin x / x) = 1',
      'Compute derivatives of polynomial, trigonometric, and rational functions from First Principles: f′(x) = lim(h→0) [f(x+h) − f(x)] / h',
      'Apply differentiation rules: Power Rule (d/dx xⁿ = n·xⁿ⁻¹), Product Rule (uv)′ = u′v + uv′, and Quotient Rule (u/v)′ = (u′v − uv′) / v²',
    ],
    overview:
      'Calculus, independently invented by Sir Isaac Newton and Gottfried Wilhelm Leibniz, is the mathematical study of continuous change. A limit investigates function behavior near a point. The derivative f′(x) is defined as the limit of the difference quotient as interval h approaches zero, representing the instantaneous rate of change and geometric tangent slope.',
    keyConcepts: [
      { term: 'Limit lim(x→a) f(x)', detail: 'The value that function f(x) approaches as independent variable x gets arbitrarily close to a.' },
      { term: 'Derivative from First Principle', detail: 'f′(x) = lim(h→0) [f(x + h) − f(x)] / h representing instantaneous slope.' },
      { term: 'Power Rule', detail: 'd/dx [xⁿ] = n · xⁿ⁻¹ for any real power n.' },
      { term: 'Product Rule (Leibniz)', detail: 'd/dx [u · v] = u · (dv/dx) + v · (du/dx).' },
      { term: 'Quotient Rule', detail: 'd/dx [u / v] = [v · (du/dx) − u · (dv/dx)] / v² (where v ≠ 0).' },
    ],
    importantPoints: [
      'Standard trigonometric limit: lim(x→0) [sin x / x] = 1 (where x is strictly in RADIANS).',
      'Standard trigonometric limit: lim(x→0) [(1 − cos x) / x] = 0.',
      'Derivatives of basic trig functions: d/dx(sin x) = cos x; d/dx(cos x) = −sin x; d/dx(tan x) = sec²x.',
      'Derivative of a constant c is always 0: d/dx(c) = 0.',
    ],
    formulas: [
      {
        name: 'First Principle Definition',
        expression: 'f′(x) = lim(h → 0) [f(x + h) − f(x)] ÷ h',
        description: 'Analytical definition of the derivative.',
      },
      {
        name: 'Product & Quotient Rules',
        expression: '(u · v)′ = u′v + uv′  and  (u / v)′ = (u′v − uv′) ÷ v²',
        description: 'Differentiation product and quotient rules.',
      },
    ],
    variables: [
      { symbol: 'f′(x)', name: 'First Derivative', unit: 'dy/dx', description: 'Instantaneous rate of change / tangent slope.' },
      { symbol: 'lim', name: 'Limit Operator', unit: 'calculus', description: 'Approaching behavior.' },
    ],
    examples: [
      {
        title: 'Derivative of sin x from First Principles',
        scenario: 'Differentiate f(x) = sin x from first principles.',
        steps: ['f′(x) = lim(h→0) [sin(x + h) − sin x] / h', 'Use C-D formula: sin A − sin B = 2 cos((A+B)/2) sin((A−B)/2)', '= lim(h→0) [2 cos(x + h/2) sin(h/2)] / h', '= lim(h→0) [cos(x + h/2)] × lim(h→0) [sin(h/2) / (h/2)]', '= cos(x + 0) × 1 = cos x'],
        answer: 'd/dx (sin x) = cos x',
      },
    ],
    practiceQuestions: [
      {
        question: 'Differentiate y = (x² + 1) / (x − 1) with respect to x using the Quotient Rule.',
        hint: 'Use (u/v)′ = (u′v − uv′) / v² with u = x² + 1 and v = x − 1.',
        answer: '(x² − 2x − 1) / (x − 1)²  ([(2x)(x − 1) − (x² + 1)(1)] / (x − 1)² = [2x² − 2x − x² − 1] / (x − 1)²)',
      },
    ],
    applications: [
      { icon: '📈', title: 'Financial Marginal Cost & Profit', description: 'Economists compute marginal profit dP/dx to determine production levels that maximize business profit.' },
      { icon: '🚀', title: 'Rocket Velocity & Telemetry', description: 'Flight software computes instantaneous velocity v = ds/dt and acceleration a = dv/dt to adjust trajectory thrusters.' },
    ],
    commonMistakes: [
      { wrong: 'Differentiating a quotient by simply dividing derivatives: d/dx [u/v] = u′ / v′.', right: 'You MUST use the Quotient Rule: (u′v − uv′) / v²!' },
    ],
    didYouKnow: 'Gottfried Wilhelm Leibniz invented the notation dy/dx and the integral symbol ∫ in 1675, which proved so versatile that it remains the universal mathematical standard across global physics and engineering today!',
    keyTakeaway: 'Limits resolve indeterminate boundary behaviors; derivatives define instantaneous rates of change via First Principles and algebraic rules.',
  },
  /* ========================================================================= */
  /* CLASS 11 - COMPUTER SCIENCE (5 Topics)                                    */
  /* ========================================================================= */
  {
    id: 'c11-cs-system-org-boolean-logic',
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Computer System Organization & Boolean Logic',
    description: 'Master computer architecture (Von Neumann model, CPU, memory hierarchy), binary/octal/hex conversions, Boolean algebra theorems, and logic gate truth tables (AND, OR, NOT, NAND, NOR, XOR, XNOR).',
    estimatedTime: 20,
    conceptId: 'computers',
    ncertChapters: [1, 2],
    tags: ['computer organization', 'von neumann', 'cpu', 'ram', 'rom', 'boolean algebra', 'de morgans laws', 'logic gates', 'truth tables', 'binary hex'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Explain the Von Neumann computer architecture model (CPU, Control Unit, ALU, Primary/Secondary Storage, I/O)',
      'Convert values between Decimal, Binary (base 2), Octal (base 8), and Hexadecimal (base 16) positional numbering systems',
      'Construct truth tables and simplify Boolean expressions using algebraic postulates and De Morgan’s Laws: (A + B)′ = A′ · B′ and (A · B)′ = A′ + B′',
      'Differentiate basic gates (AND, OR, NOT), universal gates (NAND, NOR), and exclusive gates (XOR, XNOR) used in digital combinational circuits',
    ],
    overview:
      'Computer System Organization explores the hardware and architectural foundations of computing machines. At the lowest level, all computation is executed through digital logic circuits powered by Boolean algebra, a mathematical system of binary variables and logic gates formulated by George Boole in 1847. Understanding memory hierarchies, number systems, and universal logic gates is fundamental to computer engineering.',
    keyConcepts: [
      { term: 'Von Neumann Architecture', detail: 'Computer design architecture where data and program instructions share unified memory and execute sequentially via CPU fetch-decode-execute cycles.' },
      { term: 'Memory Hierarchy', detail: 'Ordered storage levels balancing speed and capacity: Registers > CPU Cache (L1/L2/L3) > Primary RAM > Secondary SSD/HDD.' },
      { term: 'De Morgan’s Laws', detail: 'Fundamental Boolean identities: (A + B)′ = A′ · B′ (NOR theorem) and (A · B)′ = A′ + B′ (NAND theorem).' },
      { term: 'Universal Gates', detail: 'NAND and NOR gates, from which any Boolean logic circuit (AND, OR, NOT, XOR) can be constructed entirely.' },
      { term: 'Positional Number System', detail: 'Radix-based value representation where each digit represents a multiplier of base powers: b₀·r⁰ + b₁·r¹ + ...' },
    ],
    importantPoints: [
      'De Morgan Theorem 1: The complement of a logical sum equals the product of the individual complements: (A + B)′ = A′ · B′.',
      'De Morgan Theorem 2: The complement of a logical product equals the sum of the individual complements: (A · B)′ = A′ + B′.',
      'A byte consists of 8 bits; a nibble is 4 bits (represented exactly by 1 hexadecimal character from 0 to F).',
      'Universal gates (NAND, NOR) are widely used in silicon manufacturing because they require fewer transistors to fabricate.',
    ],
    formulas: [
      {
        name: 'De Morgan’s Dual Theorems',
        expression: '(A + B)′ = A′ · B′  and  (A · B)′ = A′ + B′',
        description: 'Complement distribution in Boolean algebra.',
      },
      {
        name: 'Positional Number Base Conversion',
        expression: 'Decimal Value = ∑ (dᵢ × Baseⁱ)',
        description: 'Conversion from any radix base to decimal.',
      },
    ],
    variables: [
      { symbol: 'A, B', name: 'Boolean Inputs', unit: '{0, 1}', description: 'Binary logical truth values.' },
      { symbol: 'Base (r)', name: 'Radix', unit: 'integer', description: 'Base 2 (Binary), Base 8 (Octal), Base 16 (Hex).' },
    ],
    examples: [
      {
        title: 'Boolean Simplification using De Morgan’s Laws',
        scenario: 'Simplify the Boolean algebraic expression F = ((A · B)′ · (A + B))′.',
        steps: [
          'Apply De Morgan’s Law to outer complement: F = (A · B)″ + (A + B)′',
          'Double complement cancels: (A · B)″ = A · B',
          'Apply De Morgan’s Law to second term: (A + B)′ = A′ · B′',
          'Combine: F = (A · B) + (A′ · B′) = (A ⊙ B) [XNOR logic equivalence]',
        ],
        answer: 'F = A · B + A′ · B′ (XNOR equivalence)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Convert the hexadecimal value (2F)₁₆ to decimal and binary.',
        hint: 'F₁₆ = 15. Value = 2 × 16¹ + 15 × 16⁰.',
        answer: 'Decimal = 47, Binary = 00101111  (2×16 + 15 = 47; 2 = 0010₂, F = 1111₂)',
      },
    ],
    applications: [
      { icon: '💻', title: 'Microprocessor ALU Design', description: 'Modern Intel/AMD/ARM CPUs employ billions of NAND/NOR logic gates to perform 64-bit arithmetic additions and branch predictions in nanoseconds.' },
      { icon: '🗄️', title: 'Solid State Drive (SSD) Storage', description: 'NAND flash memory stores billions of gigabytes of digital files by trapping electrical charges inside floating-gate transistors.' },
    ],
    commonMistakes: [
      { wrong: 'Writing (A + B)′ = A′ + B′.', right: 'Complementing an OR expression switches the operator to AND: (A + B)′ = A′ · B′ (De Morgan’s 1st Law)!' },
    ],
    didYouKnow: 'The Apollo 11 Guidance Computer (1969) that navigated humanity to the Moon was built entirely from 2,800 identical triple-input NOR gate integrated circuit chips!',
    keyTakeaway: 'Von Neumann architecture balances hierarchical memory; Boolean algebra and universal logic gates govern the physical circuits of all modern computing systems.',
  },
  {
    id: 'c11-cs-flow-of-control-python',
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Computational Problem Solving & Flow of Control in Python',
    description: 'Master sequential, conditional (if-elif-else), and iterative (for, while) control flows, nested loops, break/continue jump statements, flowcharting, and loop invariant analysis.',
    estimatedTime: 22,
    conceptId: 'computers',
    ncertChapters: [3, 5],
    tags: ['flow of control', 'python', 'if elif else', 'loops', 'for loop', 'while loop', 'break continue', 'range', 'nested loops', 'algorithm design'],
    simulationId: 'sorting-visualizer',
    learningObjectives: [
      'Design structured algorithmic solutions using standard flowchart symbols and pseudocode specifications',
      'Implement multi-way branching conditions using Python if-elif-else blocks with relational and logical operators',
      'Construct deterministic loops with range(start, stop, step) and indeterminate sentinel-controlled while loops',
      'Manage loop execution flow using break (immediate loop termination), continue (skip iteration), and pass statements',
    ],
    overview:
      'Flow of control determines the order in which individual statements and instructions are executed in a computer program. Without control flow, programs would only execute linearly from top to bottom. By combining selection statements (conditional branches) and repetition structures (iteration loops), programmers create dynamic algorithms that can automate complex decision-making and iterate over vast datasets.',
    keyConcepts: [
      { term: 'Sequential Flow', detail: 'Default execution path where statements are processed in consecutive linear order from top to bottom.' },
      { term: 'Selection (Branching)', detail: 'Decision-making construct (if-elif-else) that evaluates Boolean conditions to execute alternate code blocks.' },
      { term: 'Iteration (Loops)', detail: 'Control structure (for, while) that repeatedly executes a block of code until a termination condition is met.' },
      { term: 'range(start, stop, step)', detail: 'Python built-in sequence generator generating integers from start up to (but not including) stop, spaced by step.' },
      { term: 'Jump Statements', detail: 'break (exits loop immediately), continue (skips remainder of current iteration), pass (null statement placeholder).' },
    ],
    importantPoints: [
      'Python enforces code block scoping using consistent whitespace indentation (conventionally 4 spaces) rather than curly braces {}.',
      'In range(start, stop, step), stop is EXCLUSIVE: range(1, 5) generates values [1, 2, 3, 4] (exactly 4 elements).',
      'A while loop requires 3 components: initialization before loop, condition evaluation at header, and update step inside the loop body to avoid infinite loops.',
      'The else clause on a for/while loop executes ONLY if the loop finishes naturally without encountering a break statement.',
    ],
    formulas: [
      {
        name: 'range() Sequence Generator',
        expression: 'range(start, stop, step) ⟹ [start, start+step, ..., < stop]',
        description: 'Arithmetic progression generator in Python.',
      },
      {
        name: 'Iteration Count Formula',
        expression: 'Total Iterations = ⌈ (stop − start) / step ⌉  (for step > 0)',
        description: 'Number of executions of a for loop with range().',
      },
    ],
    variables: [
      { symbol: 'condition', name: 'Boolean Predicate', unit: 'bool', description: 'True or False expression controlling branching.' },
      { symbol: 'step', name: 'Stride Offset', unit: 'integer', description: 'Step size in range sequence.' },
    ],
    examples: [
      {
        title: 'Prime Number Verification Algorithm',
        scenario: 'Write an algorithm using flow of control to check if integer n is a prime number.',
        steps: [
          'If n <= 1: return False (1 and negative numbers are not prime)',
          'Iterate factor d from 2 up to int(n**0.5) + 1: for d in range(2, int(n**0.5) + 1):',
          'Check divisibility: if n % d == 0: return False (composite number)',
          'If loop completes without finding divisors: return True (prime number)',
        ],
        answer: 'Time complexity O(√n) prime checker using loop control and early return.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the exact output of: for i in range(1, 10, 3): print(i, end=" ")?',
        hint: 'Start at 1, increment by 3 each step, stop before reaching 10.',
        answer: '1 4 7  (1 + 3 = 4, 4 + 3 = 7, 7 + 3 = 10 which is not < 10)',
      },
    ],
    applications: [
      { icon: '🤖', title: 'Autonomous Vehicle Obstacle Avoidance', description: 'Self-driving car software runs high-frequency sensor while loops with if-elif conditions: if distance < threshold: emergency_brake().' },
      { icon: '🏦', title: 'Automated Fraud Detection Engines', description: 'Banking transaction processors iterate through transaction logs to flag anomalous geo-locations and suspicious withdrawal spikes.' },
    ],
    commonMistakes: [
      { wrong: 'Expecting range(1, 5) to include 5.', right: 'The stop parameter is always exclusive! range(1, 5) produces 1, 2, 3, 4 only.' },
    ],
    didYouKnow: 'The concept of structured programming without unconditional GOTO jumps was revolutionized in 1968 by computer scientist Edsger Dijkstra in his seminal paper "Go To Statement Considered Harmful"!',
    keyTakeaway: 'Flow of control combines conditionals (if-elif-else) and loops (for, while) to transform static code into dynamic, intelligent algorithms.',
  },
  {
    id: 'c11-cs-sequences-strings-tuples',
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Sequence Data Structures: Strings, Lists & Tuples',
    description: 'Master Python sequential data types: indexing, forward/negative slicing [start:stop:step], mutability vs immutability, list comprehensions, and memory references.',
    estimatedTime: 22,
    conceptId: 'computers',
    ncertChapters: [6, 7],
    tags: ['python sequences', 'strings', 'lists', 'tuples', 'slicing', 'mutability', 'list comprehension', 'methods', 'memory model'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Compare mutable (Lists) and immutable (Strings, Tuples) sequence data structures in Python’s memory model',
      'Apply bidirectional indexing (0 to n−1 forward, −1 to −n backward) and extended slicing seq[start:stop:step]',
      'Execute built-in sequence operations: concatenation (+), replication (*), membership (in / not in), and traversal',
      'Construct concise list comprehensions and apply essential list methods (append, extend, insert, pop, remove, sort)',
    ],
    overview:
      'Sequences are ordered collections of items where each element is accessible via a numeric index. Python provides three core sequence types: Strings (immutable text sequences of unicode characters), Lists (mutable, heterogeneous dynamic arrays), and Tuples (immutable fixed collections). Understanding mutability, memory references, and slice indexing is essential for writing efficient Python programs.',
    keyConcepts: [
      { term: 'Mutability vs Immutability', detail: 'Mutable objects (lists) can be modified in-place; immutable objects (strings, tuples, ints) cannot be changed after creation, so modifications create new objects.' },
      { term: 'Bidirectional Indexing', detail: 'Python supports forward indices (0 to len−1) and negative backward indices (−1 for last element, −len for first element).' },
      { term: 'Extended Slice Notation', detail: 'seq[start:stop:step] extracts a sub-sequence. Omitted values default to start=0, stop=len, step=1 (or step=−1 for reverse slicing).' },
      { term: 'List Comprehension', detail: 'Compact syntax for generating new lists: [expression for item in iterable if condition].' },
      { term: 'Aliasing vs Cloning', detail: 'b = a creates an alias (both reference the same memory address); b = a[:] or b = list(a) creates an independent shallow copy.' },
    ],
    importantPoints: [
      'Reversing a sequence in Python with slicing: seq[::-1] reverses any string, list, or tuple in a single expression.',
      'Attempting to modify an element of a tuple or string (e.g., s[0] = "X") raises a TypeError: item assignment is not supported for immutable types.',
      'list.append(x) adds element x as a single item; list.extend(iterable) unpacks and appends each element of the iterable.',
      'list.sort() sorts the list in-place and returns None; sorted(list) returns a new sorted copy, leaving the original intact.',
    ],
    formulas: [
      {
        name: 'Slice Length Calculation',
        expression: 'Slice Length = max(0, ⌈ (stop − start) / step ⌉)',
        description: 'Number of elements yielded by seq[start:stop:step].',
      },
      {
        name: 'List Comprehension Syntax',
        expression: '[ f(x) for x in sequence if predicate(x) ]',
        description: 'Functional transformation and filtering pattern.',
      },
    ],
    variables: [
      { symbol: 'seq[i]', name: 'Indexed Element', unit: 'element', description: 'Item at position i.' },
      { symbol: 'step', name: 'Stride Offset', unit: 'integer', description: 'Direction and frequency of extraction.' },
    ],
    examples: [
      {
        title: 'List Comprehension & Slicing Transformation',
        scenario: 'Given words = ["radar", "python", "level", "civic", "ncert"], extract all palindromes in uppercase.',
        steps: [
          'Palindrome condition: word == word[::-1] (word equals its reverse)',
          'List comprehension: palindromes = [w.upper() for w in words if w == w[::-1]]',
          'Evaluate words: "radar"== "radar" (True), "python"== "nohtyp" (False), "level"== "level" (True), "civic"== "civic" (True), "ncert"== "trecn" (False)',
          'Result: ["RADAR", "LEVEL", "CIVIC"]',
        ],
        answer: 'palindromes = ["RADAR", "LEVEL", "CIVIC"]',
      },
    ],
    practiceQuestions: [
      {
        question: 'Given s = "ComputerScience", what is the value of s[3:9:2]?',
        hint: 'Indices 3, 5, 7. s[3]="p", s[5]="t", s[7]="r".',
        answer: '"ptr"',
      },
    ],
    applications: [
      { icon: '🧬', title: 'Bioinformatics DNA Sequence Slicing', description: 'Genomics algorithms use Python string slicing and pattern matching to locate CRISPR target codons and gene mutations across DNA strands.' },
      { icon: '📊', title: 'Financial Time-Series Analysis', description: 'Quantitative trading models store stock ticker historical closes in lists and tuples to calculate moving averages and volatility bands.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming list2 = list1 creates an independent copy.', right: 'list2 = list1 creates an alias pointing to the same memory! Use list2 = list1.copy() or list1[:] for an independent duplicate.' },
    ],
    didYouKnow: 'Python’s unique negative indexing (−1, −2, etc.) and slice syntax [start:stop:step] was inspired by mathematical vector notation and has become standard in data science libraries like NumPy and Pandas!',
    keyTakeaway: 'Sequences provide indexed collections: lists are mutable dynamic arrays, while strings and tuples are immutable sequences protected from in-place modification.',
  },
  {
    id: 'c11-cs-dictionaries-hashing',
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Dictionary Data Structures & Hash Lookups',
    description: 'Master key-value mappings in Python dictionaries, hash tables, O(1) average lookup complexity, dictionary manipulation methods (keys, values, items, get, update), and nested dictionaries.',
    estimatedTime: 20,
    conceptId: 'computers',
    ncertChapters: [8],
    tags: ['dictionaries', 'hash tables', 'key-value pairs', 'hash map', 'time complexity', 'dict methods', 'frequency counting', 'nested dicts'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Understand the internal Hash Table mechanism enabling average O(1) constant-time key lookups in Python dictionaries',
      'Enforce dictionary key requirements: keys must be unique and immutable (hashable: strings, numbers, tuples)',
      'Utilize core dictionary manipulation methods: .get(), .keys(), .values(), .items(), .update(), and .pop()',
      'Implement real-world data processing algorithms: frequency counting, grouped categorisation, and nested record lookups',
    ],
    overview:
      'A Dictionary in Python is an unordered (insertion-ordered in Python 3.7+) collection of key-value pairs. Unlike sequences indexed by numeric integers, dictionaries are indexed by unique keys. Under the hood, Python utilizes a Hash Table: passing a key into a hash function computes an exact memory bucket index, providing lightning-fast O(1) constant-time lookup, insertion, and deletion regardless of dictionary size.',
    keyConcepts: [
      { term: 'Key-Value Mapping', detail: 'Associative data structure where every data value is bound to a unique key: {key: value}.' },
      { term: 'Hash Table & Hashing', detail: 'Internal algorithm that converts an immutable key into an integer hash value to determine storage location in O(1) time.' },
      { term: 'Hashability Rule', detail: 'Only immutable objects (strings, numbers, tuples with immutable items) can be dictionary keys; mutable objects (lists, dicts) raise TypeError: unhashable type.' },
      { term: 'dict.get(key, default)', detail: 'Safe retrieval method that returns the value if key exists, or default value (None if omitted) without throwing a KeyError exception.' },
      { term: 'dict.items()', detail: 'View object yielding (key, value) tuples, perfect for unpacking in for-loops: for k, v in d.items().' },
    ],
    importantPoints: [
      'Dictionary keys MUST be immutable (hashable). A list [1, 2] CANNOT be used as a key, but a tuple (1, 2) CAN.',
      'Accessing d[key] for a non-existent key raises a KeyError; using d.get(key, 0) avoids crashes by returning fallback 0.',
      'In Python 3.7+, dictionaries maintain key insertion order by default while preserving O(1) hash table lookup performance.',
      'Dictionary comprehension syntax: {k: v for k, v in iterable} allows high-performance transformation of paired data.',
    ],
    formulas: [
      {
        name: 'Hash Table Bucket Index',
        expression: 'Bucket Index = hash(key) & (Array_Size − 1)',
        description: 'Memory slot mapping in Python hash table implementation.',
      },
      {
        name: 'Time Complexity Comparison',
        expression: 'Dictionary Lookup = O(1) Avg  vs  List Search = O(n) Linear',
        description: 'Performance advantage of hash-based lookups over linear scans.',
      },
    ],
    variables: [
      { symbol: 'key', name: 'Hashable Identifier', unit: 'immutable', description: 'Unique lookup key.' },
      { symbol: 'value', name: 'Payload Data', unit: 'any type', description: 'Stored entity associated with key.' },
    ],
    examples: [
      {
        title: 'Word Frequency Counting Algorithm',
        scenario: 'Write an efficient frequency counter for words in a text passage using a dictionary.',
        steps: [
          'Initialize empty dictionary: freq = {}',
          'Tokenize passage into words: words = text.lower().split()',
          'Iterate and count using .get(): for w in words: freq[w] = freq.get(w, 0) + 1',
          'Query frequency of any word in O(1) constant time.',
        ],
        answer: 'freq["science"] returns count in O(1) constant time without KeyError exceptions.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What happens when you execute d = {[1, 2]: "value"} in Python?',
        hint: 'Are lists hashable (immutable)?',
        answer: 'Raises TypeError: unhashable type: "list" because lists are mutable and cannot be hashed as keys.',
      },
    ],
    applications: [
      { icon: '🌐', title: 'REST APIs and JSON Serialization', description: 'Global web APIs format payloads in JSON (JavaScript Object Notation), which directly serializes into Python nested dictionary structures.' },
      { icon: '🔍', title: 'Database Indexing & Caching (Redis)', description: 'High-speed in-memory caches like Redis use hash tables to serve millions of user profile requests per second with sub-millisecond O(1) response times.' },
    ],
    commonMistakes: [
      { wrong: 'Using a mutable list as a dictionary key: d[[1, 2]] = "test".', right: 'Keys must be immutable! Use a tuple instead: d[(1, 2)] = "test".' },
    ],
    didYouKnow: 'Python’s entire internal architecture runs on dictionaries! Variables in functions, module imports, class namespaces, and object attributes are all stored inside internal Python dictionaries (__dict__) under the hood!',
    keyTakeaway: 'Dictionaries provide O(1) constant-time key-value mappings via hash tables, requiring immutable keys and offering fast data lookup.',
  },
  {
    id: 'c11-cs-cyber-safety-society',
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Societal Impacts: Cyber Security, Digital Footprints & Law',
    description: 'Master cybersecurity principles (phishing, malware, ransomwares, identity theft), digital footprint awareness, data privacy, Indian IT Act 2000, and open source licensing (GPL, MIT, Creative Commons).',
    estimatedTime: 20,
    conceptId: 'computers',
    ncertChapters: [11],
    tags: ['cyber safety', 'cyber security', 'digital footprint', 'phishing', 'malware', 'ransomware', 'it act 2000', 'open source', 'gpl', 'mit', 'intellectual property', 'e-waste'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Differentiate between active digital footprints (deliberate posts/uploads) and passive digital footprints (cookies, IP logs, tracking telemetry)',
      'Analyze cyber threats: Phishing, Spyware, Trojan Horses, Ransomware, Identity Theft, and Cyberbullying',
      'Explain digital hygiene best practices: Multi-Factor Authentication (MFA), end-to-end encryption, strong password entropy, and e-waste management',
      'Examine the Indian Information Technology Act (IT Act 2000 & 2008 amendments) and Intellectual Property Rights (Copyright, Patents, Open Source GPL/MIT licenses)',
    ],
    overview:
      'As digital technologies transform society, responsible digital citizenship requires deep awareness of cyber security, data privacy, legal frameworks, and environmental impacts. Every interaction on the internet leaves a trail known as a digital footprint. Understanding malware attack vectors, Indian cyber laws under the IT Act 2000, open source licensing, and proper electronic waste (e-waste) disposal ensures safe and ethical participation in the global digital economy.',
    keyConcepts: [
      { term: 'Digital Footprint', detail: 'The unique data trail left behind by users through online activities, classified into Active (social posts, form submissions) and Passive (server access logs, tracking cookies, geo-IP coordinates).' },
      { term: 'Phishing', detail: 'Social engineering cyber attack where attackers impersonate trustworthy entities (banks, institutions) via spoofed emails or websites to steal credentials and financial data.' },
      { term: 'Ransomware', detail: 'Malicious software that encrypts user data and system drives, demanding extortion payment (often in cryptocurrency) in exchange for decryption keys.' },
      { term: 'Indian IT Act 2000', detail: 'Primary Indian cyber legislation providing legal recognition for electronic transactions, digital signatures, and establishing penal offenses for hacking, data theft, and identity fraud (Sections 43, 66, 66C, 66D).' },
      { term: 'Open Source Licenses (GPL vs MIT)', detail: 'Legal instruments governing software reuse: GPL (Copyleft: derivative works must also be open source) vs MIT/Apache (Permissive: allows proprietary commercial reuse).' },
    ],
    importantPoints: [
      'Active footprints are created intentionally by the user; passive footprints are recorded in background server logs without direct user typing.',
      'Multi-Factor Authentication (MFA) requires two distinct credential categories: something you know (password) + something you have (OTP/hardware key) or something you are (biometrics).',
      'Section 66C of the IT Act prescribes punishments up to 3 years imprisonment and fines for identity theft and fraudulent password usage.',
      'E-waste (electronic waste) contains hazardous toxic elements (lead, mercury, cadmium) and must be recycled through authorized e-waste recyclers rather than municipal garbage.',
    ],
    formulas: [
      {
        name: 'Password Entropy (Bits of Security)',
        expression: 'Entropy H = L × log₂(N)',
        description: 'Where L is password length and N is character pool size (uppercase, lowercase, digits, symbols = 94).',
      },
      {
        name: 'Open Source Compliance Matrix',
        expression: 'Copyleft (GPL) ⟹ Derivative Must Share Code;  Permissive (MIT) ⟹ Minimal Attribution Required',
        description: 'Software licensing decision rule.',
      },
    ],
    variables: [
      { symbol: 'H', name: 'Entropy', unit: 'bits', description: 'Measure of password strength against brute-force attacks.' },
      { symbol: 'L', name: 'Length', unit: 'characters', description: 'Password string length.' },
    ],
    examples: [
      {
        title: 'Evaluating Password Security Entropy',
        scenario: 'Compare the brute-force search space of an 8-character numeric PIN vs a 12-character alphanumeric+symbol password.',
        steps: [
          '8-digit PIN (N=10): Total combinations = 10⁸ = 100,000,000 (Cracked in milliseconds)',
          '12-char mixed password (N=94): Total combinations = 94¹² ≈ 4.75 × 10²³ combinations',
          'At 1 billion guesses per second: PIN takes 0.1 sec; 12-char takes ~15 million years!',
        ],
        answer: '12-character mixed password provides 78.6 bits of entropy, rendering offline brute-force attacks infeasible.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Under which section of the Indian IT Act 2000 is identity theft and stealing electronic signatures penalized?',
        hint: 'Look into Section 66 series related to cyber fraud.',
        answer: 'Section 66C of the Information Technology Act, 2000 (prescribing imprisonment up to 3 years and fines up to ₹1 Lakh).',
      },
    ],
    applications: [
      { icon: '🛡️', title: 'Enterprise SOC (Security Operations Center)', description: 'Cybersecurity analysts monitor network traffic anomalies, DDoS attempts, and zero-day intrusion signatures to protect critical national infrastructure.' },
      { icon: '♻️', title: 'Sustainable Circular Economy E-Waste Mining', description: 'Specialized metallurgical recycling centers extract high-purity gold, copper, and rare-earth metals from discarded circuit boards and smartphones.' },
    ],
    commonMistakes: [
      { wrong: 'Believing browsing in "Incognito/Private Mode" makes you completely anonymous on the internet.', right: 'Incognito mode only prevents local browsing history from saving on your computer; websites, ISPs, and network routers still log your IP address and passive footprint!' },
    ],
    didYouKnow: 'Over 50 million metric tonnes of electronic waste are generated globally every year, containing more than $60 billion worth of recyclable precious metals including gold, silver, and platinum!',
    keyTakeaway: 'Digital safety requires cyber hygiene (MFA, password entropy), legal awareness (IT Act 2000), intellectual property stewardship, and safe e-waste recycling.',
  },
]
