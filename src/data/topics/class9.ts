import type { Topic } from '../types'

export const class9Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 9 - PHYSICS (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c9-phy-motion',
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Describing Motion & Kinematics',
    description: 'Master distance vs displacement, speed vs velocity, acceleration, distance-time / velocity-time graphs, and kinematic equations.',
    estimatedTime: 22,
    conceptId: 'motion',
    ncertChapters: [8],
    tags: ['motion', 'displacement', 'velocity', 'acceleration', 'kinematics', 'velocity-time graph', 'equations of motion'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Differentiate scalar distance from vector displacement along rectilinear paths',
      'Distinguish uniform from non-uniform motion and calculate average speed and velocity',
      'Calculate uniform acceleration: a = (v − u) / t',
      'Derive and apply the 3 Kinematic Equations of Motion: v = u + at, s = ut + ½at², v² = u² + 2as',
      'Interpret slope and area under velocity-time graphs (slope = acceleration; area = displacement)',
    ],
    overview:
      'Motion is a change of position of an object with time. Distance is the total path length traversed (scalar), while displacement is the shortest straight-line vector from initial to final position. Velocity is the rate of change of displacement, and acceleration is the rate of change of velocity.',
    keyConcepts: [
      { term: 'Distance', detail: 'The total actual path length travelled by an object; always positive and scalar.' },
      { term: 'Displacement', detail: 'The shortest straight-line directed distance from the initial position to the final position; a vector quantity.' },
      { term: 'Velocity (v)', detail: 'Displacement per unit time: v = s / t (Unit: m/s).' },
      { term: 'Acceleration (a)', detail: 'The rate of change of velocity: a = (v − u) / t (Unit: m/s²).' },
      { term: 'Uniform Circular Motion', detail: 'Motion along a circular path with constant speed but continuously changing direction (accelerated motion).' },
    ],
    importantPoints: [
      'Displacement can be zero even if total distance travelled is positive (e.g., completing a circular lap).',
      'The slope of a distance-time graph gives speed; the slope of a displacement-time graph gives velocity.',
      'The slope of a velocity-time graph gives acceleration; the area under a velocity-time graph gives displacement.',
      'Negative acceleration opposing motion is called retardation or deceleration.',
    ],
    formulas: [
      {
        name: 'First Equation of Motion',
        expression: 'v = u + at',
        description: 'Relates final velocity, initial velocity, acceleration, and time.',
      },
      {
        name: 'Second Equation of Motion',
        expression: 's = ut + ½at²',
        description: 'Calculates displacement under constant acceleration.',
      },
      {
        name: 'Third Equation of Motion',
        expression: 'v² = u² + 2as',
        description: 'Relates velocities, acceleration, and displacement independent of time.',
      },
    ],
    variables: [
      { symbol: 'u', name: 'Initial Velocity', unit: 'm/s', description: 'Starting velocity at t = 0.' },
      { symbol: 'v', name: 'Final Velocity', unit: 'm/s', description: 'Velocity after time t.' },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s²', description: 'Rate of velocity change.' },
      { symbol: 't', name: 'Time', unit: 's', description: 'Duration of motion.' },
      { symbol: 's', name: 'Displacement', unit: 'm', description: 'Net straight-line distance.' },
    ],
    examples: [
      {
        title: 'Accelerating Train Problem',
        scenario: 'A train starting from rest accelerates uniformly to 72 km/h in 5 minutes. Find its acceleration and distance travelled.',
        steps: ['u = 0 m/s; v = 72 × (5/18) = 20 m/s; t = 5 × 60 = 300 s', 'a = (v − u) / t = (20 − 0) / 300 = 1/15 m/s² ≈ 0.067 m/s²', 's = ut + ½at² = 0 + ½ × (1/15) × (300)² = ½ × (1/15) × 90000 = 3000 m = 3 km'],
        answer: 'Acceleration = 1/15 m/s²; Distance = 3 km',
      },
    ],
    practiceQuestions: [
      {
        question: 'A car traveling at 20 m/s applies brakes and stops in 5 seconds. What is its retardation and braking distance?',
        hint: 'Use v = u + at and v² = u² + 2as with v = 0.',
        answer: 'Retardation = 4 m/s²; Braking distance = 50 m  (s = ut + ½at² = 20(5) − ½(4)(25) = 100 − 50 = 50 m)',
      },
    ],
    applications: [
      { icon: '🛫', title: 'Airport Runway Design', description: 'Aeronautical engineers use kinematic equations to calculate minimum runway takeoff lengths for passenger jets.' },
      { icon: '🏎️', title: 'Formula 1 Telemetry', description: 'Velocity-time graphs monitor driver acceleration curves and cornering braking performance.' },
    ],
    commonMistakes: [
      { wrong: 'Using the kinematic equations when acceleration is changing wildly.', right: 'The 3 kinematic equations of motion apply ONLY when acceleration is strictly constant (uniform).' },
    ],
    didYouKnow: 'Satellites in geostationary orbit move at a constant speed of ~3.07 km/s, yet are continuously accelerating toward Earth due to constant gravitational direction change!',
    keyTakeaway: 'Kinematics describes motion using displacement, velocity, acceleration, and the three kinematic equations.',
  },
  {
    id: 'c9-phy-force-laws-of-motion',
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Force and Laws of Motion',
    description: 'Master Newton’s 1st Law (Inertia), Newton’s 2nd Law (F = ma, Momentum), Newton’s 3rd Law (Action-Reaction), and Conservation of Momentum.',
    estimatedTime: 22,
    conceptId: 'forces',
    ncertChapters: [9],
    tags: ['force', 'newton laws', 'inertia', 'momentum', 'action-reaction', 'conservation of momentum', 'recoil velocity'],
    simulationId: 'newtons-second-law',
    learningObjectives: [
      'State and explain Newton’s First Law of Motion and the concept of inertia (mass as a measure of inertia)',
      'State Newton’s Second Law: Force = rate of change of momentum (F = ma) and define 1 Newton',
      'State Newton’s Third Law: For every action, there is an equal and opposite reaction acting on different bodies',
      'Derive and apply the Law of Conservation of Momentum: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ (e.g., bullet and gun recoil)',
    ],
    overview:
      'Sir Isaac Newton formulated the three fundamental laws governing mechanical motion. The First Law defines inertia; the Second Law quantitatively defines force as the rate of change of linear momentum (F = ma); and the Third Law establishes that forces always occur in equal, opposite simultaneous action-reaction pairs.',
    keyConcepts: [
      { term: 'Inertia', detail: 'The natural inherent tendency of an object to resist any change in its state of rest or uniform straight-line motion.' },
      { term: 'Linear Momentum (p)', detail: 'The product of mass and velocity: p = m·v (Unit: kg·m/s); a vector quantity.' },
      { term: 'Newton’s Second Law', detail: 'The rate of change of momentum of an object is directly proportional to the applied unbalanced force: F = ma.' },
      { term: 'Newton’s Third Law', detail: 'To every action force, there is always an equal and opposite reaction force acting on different bodies.' },
      { term: 'Conservation of Momentum', detail: 'In an isolated system with no external unbalanced force, the total momentum remains constant.' },
    ],
    importantPoints: [
      'Mass is a quantitative measure of inertia: heavier objects require larger forces to accelerate.',
      'A cricket fielder pulls their hands backward while catching a fast ball to increase impact time, reducing the impact force on hands.',
      'Action and reaction forces NEVER cancel each other out because they act on two completely different objects.',
      'Rockets propel forward by ejecting hot exhaust gases backward at high velocity (Newton’s Third Law and momentum conservation).',
    ],
    formulas: [
      {
        name: 'Newton’s Second Law',
        expression: 'F = m × a = m(v − u) ÷ t',
        description: 'Force equals mass times acceleration.',
        rearranged: ['a = F ÷ m', 'm = F ÷ a'],
      },
      {
        name: 'Conservation of Momentum',
        expression: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂',
        description: 'Total momentum before collision equals total momentum after collision.',
      },
      {
        name: 'Gun Recoil Velocity',
        expression: 'v_gun = −(m_bullet × v_bullet) ÷ M_gun',
        description: 'Backward recoil speed of a firearm upon firing.',
      },
    ],
    variables: [
      { symbol: 'F', name: 'Force', unit: 'Newton (N = kg·m/s²)', description: 'Unbalanced applied force.' },
      { symbol: 'm', name: 'Mass', unit: 'kg', description: 'Inertial mass.' },
      { symbol: 'p', name: 'Momentum', unit: 'kg·m/s', description: 'Mass in motion.' },
    ],
    examples: [
      {
        title: 'Recoil of a Gun',
        scenario: 'A bullet of mass 20 g (0.02 kg) is fired with a muzzle velocity of 150 m/s from a rifle of mass 4 kg. What is the rifle’s recoil velocity?',
        steps: ['Initial momentum before firing = 0 kg·m/s', 'By conservation of momentum: M_gun · v_gun + m_bullet · v_bullet = 0', '4 · v_gun + (0.02 × 150) = 0 ⇒ 4 · v_gun + 3 = 0', 'v_gun = −3 / 4 = −0.75 m/s'],
        answer: 'Recoil velocity = −0.75 m/s (moves backward)',
      },
    ],
    practiceQuestions: [
      {
        question: 'What force is required to accelerate a 1200 kg car from rest to 20 m/s in 10 seconds?',
        hint: 'First find acceleration a = (v − u) / t, then use F = ma.',
        answer: '2400 N  (a = 20/10 = 2 m/s²; F = 1200 × 2 = 2400 N)',
      },
    ],
    applications: [
      { icon: '🚀', title: 'Rocket Propulsion', description: 'ISRO launch vehicles thrust upward by expelling high-velocity burning gas downward.' },
      { icon: '🥋', title: 'Martial Arts Karate Chop', description: 'Delivers high impulse by striking a stack of tiles with extreme speed in a split millisecond.' },
    ],
    commonMistakes: [
      { wrong: 'Action and reaction forces cancel each other out to zero because they are equal and opposite.', right: 'Action and reaction act on TWO DIFFERENT bodies simultaneously, so they can never cancel each other!' },
    ],
    didYouKnow: 'Sir Isaac Newton published the Three Laws of Motion in his monumental 1687 treatise "Philosophiae Naturalis Principia Mathematica", laying the foundation for all classical physics!',
    keyTakeaway: 'Newton’s three laws explain inertia, define force as F = ma, and conserve total momentum in action-reaction interactions.',
  },
  {
    id: 'c9-phy-gravitation-thrust-pressure',
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Gravitation, Free Fall and Buoyancy',
    description: 'Explore Universal Law of Gravitation, acceleration due to gravity (g), free fall, mass vs weight, thrust, pressure, and Archimedes’ Principle.',
    estimatedTime: 22,
    conceptId: 'pressure',
    ncertChapters: [10],
    tags: ['gravitation', 'gravity', 'free fall', 'weight', 'mass', 'thrust', 'pressure', 'archimedes principle', 'buoyancy', 'relative density'],
    simulationId: 'pressure',
    learningObjectives: [
      'State Newton’s Universal Law of Gravitation: F = G(M·m)/d² and understand Universal Gravitational Constant G',
      'Derive acceleration due to gravity g = GM/R² and solve free fall kinematic equations under gravity',
      'Distinguish invariant mass (kg) from location-dependent weight (W = mg, in Newtons)',
      'Explain Archimedes’ Principle and floatation criteria based on buoyant upthrust and relative density',
    ],
    overview:
      'Every object in the universe attracts every other object with a gravitational force directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. Gravitational attraction causes free fall acceleration (g ≈ 9.8 m/s² on Earth). In fluids, upward buoyant forces support submerged objects according to Archimedes’ Principle.',
    keyConcepts: [
      { term: 'Universal Law of Gravitation', detail: 'F = G·(M₁·M₂) / d², where G = 6.674 × 10⁻¹¹ N·m²/kg² is the Universal Gravitational Constant.' },
      { term: 'Acceleration due to Gravity (g)', detail: 'The uniform acceleration experienced by a freely falling body: g = 9.8 m/s² on Earth (g_moon ≈ g_earth / 6).' },
      { term: 'Weight (W)', detail: 'The gravitational downward force exerted by Earth on an object: W = m·g (Unit: Newton, N).' },
      { term: 'Buoyant Force (Upthrust)', detail: 'The upward net force exerted by a fluid on an object immersed in it.' },
      { term: 'Archimedes’ Principle', detail: 'When an object is immersed in a fluid, it experiences an upward buoyant force equal to the weight of the fluid displaced by it.' },
    ],
    importantPoints: [
      'Mass is the quantity of matter in a body and remains constant everywhere in the universe; weight changes with local gravity g.',
      'During free fall in a vacuum, all objects (feather or hammer) fall with the exact same acceleration regardless of mass.',
      'An object floats if its density is less than liquid density; it sinks if its density is greater.',
      'Relative density = Density of substance / Density of water (dimensionless).',
    ],
    formulas: [
      {
        name: 'Universal Gravitation Formula',
        expression: 'F = G × (M × m) ÷ d²',
        description: 'Gravitational attraction between two masses.',
      },
      {
        name: 'Weight Formula',
        expression: 'W = m × g',
        description: 'Gravitational weight force.',
      },
      {
        name: 'Free Fall Equations (u = 0, a = g)',
        expression: 'v = gt  |  h = ½gt²  |  v² = 2gh',
        description: 'Kinematics under vertical gravity.',
      },
    ],
    variables: [
      { symbol: 'G', name: 'Universal Gravitational Constant', unit: '6.674 × 10⁻¹¹ N·m²/kg²', description: 'Universal constant of nature.' },
      { symbol: 'g', name: 'Acceleration due to Gravity', unit: '9.8 m/s²', description: 'Earth surface gravity.' },
      { symbol: 'W', name: 'Weight', unit: 'N', description: 'Downward gravitational force.' },
    ],
    examples: [
      {
        title: 'Weight on the Moon',
        scenario: 'An astronaut has a mass of 60 kg. What is their mass and weight on Earth and on the Moon (where g_moon = 1.63 m/s²)?',
        steps: ['Mass remains identical everywhere: Mass on Earth = 60 kg; Mass on Moon = 60 kg', 'Weight on Earth = m × g_earth = 60 × 9.8 = 588 N', 'Weight on Moon = m × g_moon = 60 × 1.63 = 97.8 N (approx 1/6th)'],
        answer: 'Mass = 60 kg on both; Weight = 588 N on Earth, 97.8 N on Moon.',
      },
    ],
    practiceQuestions: [
      {
        question: 'A stone dropped from the top of a 20 m high tower falls freely to the ground. Find its final impact velocity (g = 10 m/s²).',
        hint: 'Use v² = 2gh.',
        answer: '20 m/s  (v = √(2 × 10 × 20) = √400 = 20 m/s)',
      },
    ],
    applications: [
      { icon: '🚢', title: 'Submarines & Ship Buoyancy', description: 'Huge steel container ships float because their hollow hull displaces a weight of water greater than their total weight.' },
      { icon: '🛰️', title: 'Ocean Tides & Planetary Orbits', description: 'Moon’s gravitational pull creates oceanic high and low tides on Earth twice daily.' },
    ],
    commonMistakes: [
      { wrong: 'Heavy objects fall faster than light objects in a vacuum.', right: 'In a vacuum without air resistance, all objects accelerate at the exact same rate g = 9.8 m/s² regardless of mass.' },
    ],
    didYouKnow: 'Apollo 15 astronaut David Scott dropped a 1.3 kg aluminum geology hammer and a 0.03 kg falcon feather simultaneously on the Moon in 1971: they hit the lunar dust at the exact same instant!',
    keyTakeaway: 'Gravitation is a universal mutual attraction (F = G·Mm/d²); free fall acceleration is g, and Archimedes’ Principle governs floatation.',
  },
  {
    id: 'c9-phy-work-and-energy',
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Work, Energy and Power',
    description: 'Master scientific work (W = F·s), kinetic energy (½mv²), gravitational potential energy (mgh), law of conservation of energy, and power (watts).',
    estimatedTime: 22,
    conceptId: 'heat',
    ncertChapters: [11],
    tags: ['work', 'kinetic energy', 'potential energy', 'power', 'joule', 'watt', 'conservation of energy', 'commercial unit kwh'],
    simulationId: 'motion-measurement',
    learningObjectives: [
      'Define scientific work done: W = F·s·cos(θ) and calculate positive, negative, and zero work',
      'Derive the formula for Kinetic Energy: KE = ½mv² from work-energy theorem',
      'Derive Gravitational Potential Energy: PE = mgh for an elevated mass',
      'State and verify the Law of Conservation of Energy: Total Mechanical Energy (KE + PE) is constant',
      'Calculate Power (P = W / t in Watts) and convert commercial electricity consumption into kilowatt-hours (kWh)',
    ],
    overview:
      'In physics, work is done only when an applied force produces displacement in the direction of the force (W = F·s). Energy is the capacity to do work. Mechanical energy exists as kinetic energy (energy of motion) and potential energy (stored energy of position). The Law of Conservation of Energy states that energy can neither be created nor destroyed, only transformed.',
    keyConcepts: [
      { term: 'Work Done (W)', detail: 'The scalar product of force and displacement: W = F·s (Unit: Joule, J = N·m).' },
      { term: 'Kinetic Energy (E_k)', detail: 'Energy possessed by an object due to its motion: E_k = ½·m·v².' },
      { term: 'Potential Energy (E_p)', detail: 'Energy stored in an object due to its elevated position or shape deformation: E_p = m·g·h.' },
      { term: 'Conservation of Mechanical Energy', detail: 'In the absence of frictional dissipative forces, Total Mechanical Energy = E_k + E_p = Constant.' },
      { term: 'Power (P)', detail: 'The rate of doing work or rate of energy consumption: P = W / t (Unit: Watt, W = J/s).' },
    ],
    importantPoints: [
      'Zero work is done if displacement is zero (pushing a stationary wall) or if force is perpendicular to displacement (carrying a bag horizontally).',
      'Negative work is done when force opposes displacement (e.g., frictional resistance or braking forces).',
      '1 Kilowatt-hour (kWh) is the commercial electrical unit: 1 kWh = 3.6 × 10⁶ Joules (3.6 MJ).',
      '1 Horsepower (hp) ≈ 746 Watts.',
    ],
    formulas: [
      {
        name: 'Work Done Formula',
        expression: 'W = F × s',
        description: 'Work done along direction of motion.',
      },
      {
        name: 'Kinetic Energy',
        expression: 'E_k = ½ × m × v²',
        description: 'Energy of motion.',
      },
      {
        name: 'Gravitational Potential Energy',
        expression: 'E_p = m × g × h',
        description: 'Energy stored at height h.',
      },
      {
        name: 'Electric Energy Unit',
        expression: '1 kWh = 3.6 × 10⁶ Joules',
        description: 'Standard domestic electricity billing unit.',
      },
    ],
    variables: [
      { symbol: 'W', name: 'Work Done', unit: 'Joule (J)', description: 'Energy transferred by force.' },
      { symbol: 'P', name: 'Power', unit: 'Watt (W = J/s)', description: 'Rate of work output.' },
      { symbol: 'E_k', name: 'Kinetic Energy', unit: 'Joule (J)', description: 'Motion energy.' },
    ],
    examples: [
      {
        title: 'Electricity Bill Units Calculation',
        scenario: 'An electric heater of 1500 W is operated for 4 hours daily for 30 days. Find the electrical units consumed.',
        steps: ['Power P = 1500 W = 1.5 kW', 'Total operating time t = 4 h/day × 30 days = 120 hours', 'Energy = P × t = 1.5 kW × 120 h = 180 kWh (units)'],
        answer: '180 electrical units (kWh) consumed.',
      },
    ],
    practiceQuestions: [
      {
        question: 'An object of mass 15 kg is moving with a uniform velocity of 4 m/s. What is the kinetic energy possessed by the object?',
        hint: 'Use E_k = ½mv².',
        answer: '120 Joules  (½ × 15 × 4² = ½ × 15 × 16 = 120 J)',
      },
    ],
    applications: [
      { icon: '⚡', title: 'Hydroelectric Dam Power', description: 'Gravitational potential energy of stored reservoir water converts to kinetic energy driving electric turbines.' },
      { icon: '🎢', title: 'Roller Coaster Physics', description: 'Coaster cars continuously trade peak potential energy for maximum kinetic velocity along downward loops.' },
    ],
    commonMistakes: [
      { wrong: 'A porter holding a 50 kg trunk on his head standing still for 2 hours does 5000 Joules of physical work.', right: 'Since displacement s = 0, scientific work done W = F × 0 = 0 Joules!' },
    ],
    didYouKnow: 'James Prescott Joule proved the mechanical equivalent of heat in 1843 using a paddle wheel stirred in water, establishing the First Law of Thermodynamics!',
    keyTakeaway: 'Work equals force times displacement; energy transforms between kinetic and potential forms while total energy remains conserved.',
  },
  {
    id: 'c9-phy-sound-waves',
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Sound Waves: Propagation, Echo and Sonar',
    description: 'Explore longitudinal sound waves (compressions & rarefactions), speed of sound (v = f·λ), reflection of sound, echo, reverberation, and SONAR.',
    estimatedTime: 20,
    conceptId: 'waves',
    ncertChapters: [12],
    tags: ['sound', 'wave equation', 'wavelength', 'frequency', 'compression', 'rarefaction', 'echo', 'reverberation', 'sonar', 'ultrasound'],
    simulationId: 'pendulum-shm',
    learningObjectives: [
      'Describe sound as longitudinal mechanical waves propagating via compressions (high density) and rarefactions (low density)',
      'Apply the fundamental Wave Equation: Speed = Frequency × Wavelength (v = f·λ)',
      'Calculate minimum obstacle distance for hearing a distinct echo (d ≥ 17.2 m in air at 20 °C)',
      'Explain reverberation in auditoriums and echo-sounding applications using ultrasonic SONAR',
    ],
    overview:
      'Sound travels through elastic media as longitudinal pressure waves where medium particles oscillate parallel to wave propagation, creating alternating regions of high pressure (compressions) and low pressure (rarefactions). Sound reflects off obstacles, producing echoes and reverberation.',
    keyConcepts: [
      { term: 'Longitudinal Wave', detail: 'A mechanical wave where particles of the medium oscillate back and forth parallel to the direction of wave propagation.' },
      { term: 'Wavelength (λ)', detail: 'The distance between two consecutive compressions or two consecutive rarefactions (Unit: metre, m).' },
      { term: 'Wave Velocity (v)', detail: 'The speed of wave propagation: v = f·λ (Unit: m/s).' },
      { term: 'Echo', detail: 'The repetition of sound caused by reflection from a distant hard reflecting obstacle.' },
      { term: 'SONAR', detail: 'Sound Navigation and Ranging: uses ultrasonic pulses to measure ocean depth and detect underwater obstacles (2d = v·t).' },
    ],
    importantPoints: [
      'The sensation of sound persists in the human brain for roughly 0.1 seconds (persistence of hearing).',
      'For a distinct echo, minimum distance to the reflecting wall in air (v = 344 m/s) is d = (344 × 0.1) / 2 = 17.2 metres.',
      'Reverberation is the prolonged persistence of sound due to repeated reflections inside a hall, reduced using acoustic sound-absorbing curtains.',
      'Sound speed increases with temperature and humidity of air.',
    ],
    formulas: [
      {
        name: 'Wave Speed Formula',
        expression: 'v = f × λ',
        description: 'Speed equals frequency multiplied by wavelength.',
        rearranged: ['f = v ÷ λ', 'λ = v ÷ f'],
      },
      {
        name: 'Echo & SONAR Distance',
        expression: '2d = v × t  ⇒  d = (v × t) ÷ 2',
        description: 'Two-way reflection travel path.',
      },
    ],
    variables: [
      { symbol: 'v', name: 'Wave Speed', unit: 'm/s', description: 'Sound velocity in medium.' },
      { symbol: 'λ', name: 'Wavelength', unit: 'm', description: 'Spatial length of one wave cycle.' },
      { symbol: 'f', name: 'Frequency', unit: 'Hz', description: 'Oscillations per second.' },
      { symbol: 'd', name: 'Distance to Obstacle', unit: 'm', description: 'One-way distance.' },
    ],
    examples: [
      {
        title: 'SONAR Ocean Depth Measurement',
        scenario: 'A ship sends out an ultrasonic pulse to the seabed and receives the echo after 3.2 seconds. If sound speed in seawater is 1500 m/s, find the sea depth.',
        steps: ['Total two-way travel distance 2d = v × t', '2d = 1500 m/s × 3.2 s = 4800 m', 'Depth d = 4800 / 2 = 2400 m = 2.4 km'],
        answer: 'Sea depth = 2.4 km (2400 metres)',
      },
    ],
    practiceQuestions: [
      {
        question: 'A sound wave has a frequency of 2 kHz (2000 Hz) and wavelength 35 cm (0.35 m). How long will it take to travel 1.4 km?',
        hint: 'First find speed v = f·λ, then time t = distance / speed.',
        answer: '2 seconds  (v = 2000 × 0.35 = 700 m/s; t = 1400 / 700 = 2 s)',
      },
    ],
    applications: [
      { icon: '🚢', title: 'SONAR Bathymetry Mapping', description: 'Oceanographic vessels chart underwater trenches and shipwrecks via ultrasonic echoes.' },
      { icon: '🎧', title: 'Acoustic Auditorium Design', description: 'Curved ceilings and sound-absorbing foam panels prevent undesirable reverberation echoes in concert halls.' },
    ],
    commonMistakes: [
      { wrong: 'In an echo problem, distance is just speed × time: d = v·t.', right: 'Sound travels TO the wall and BACK, so total distance is 2d! You must divide by 2: d = (v·t) / 2.' },
    ],
    didYouKnow: 'Dolphins and porpoises use ultrasonic echolocation clicks up to 150,000 Hz to "see" underwater obstacles and navigate in murky rivers with pinpoint accuracy!',
    keyTakeaway: 'Sound travels as longitudinal waves (v = f·λ); reflection produces echoes and enables underwater SONAR navigation.',
  },

  /* ========================================================================= */
  /* CLASS 9 - CHEMISTRY (5 Topics)                                            */
  /* ========================================================================= */
  {
    id: 'c9-chem-matter-in-our-surroundings',
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'Matter in Our Surroundings & Latent Heat',
    description: 'Explore particulate nature of matter, kinetic molecular theory, states of matter, melting/boiling points, latent heat, and evaporation.',
    estimatedTime: 20,
    conceptId: 'matter',
    ncertChapters: [1],
    tags: ['matter', 'kinetic theory', 'solid', 'liquid', 'gas', 'sublimation', 'latent heat', 'evaporation', 'cooling effect', 'kelvin'],
    simulationId: 'states-of-matter',
    learningObjectives: [
      'Explain physical properties of matter using particle kinetic theory (diffusion, intermolecular spaces, forces)',
      'Compare solid, liquid, and gaseous states in terms of particle arrangement, compressibility, and shape/volume',
      'Explain Phase Transitions and define Latent Heat of Fusion and Latent Heat of Vaporization',
      'Explain how evaporation causes cooling and identify factors affecting evaporation rate (surface area, temperature, wind, humidity)',
    ],
    overview:
      'Matter is anything that occupies space and has mass. Matter consists of tiny particles in continuous random kinetic motion. Changes of physical state (solid ⇌ liquid ⇌ gas) occur by altering thermal kinetic energy or pressure. During phase changes, temperature remains strictly constant as latent heat breaks intermolecular bonds.',
    keyConcepts: [
      { term: 'Diffusion', detail: 'The spontaneous intermixing of particles of two different types of matter on their own, accelerated by heat.' },
      { term: 'Latent Heat of Fusion', detail: 'The amount of heat energy required to convert 1 kg of a solid into liquid at its melting point at atmospheric pressure without temperature change.' },
      { term: 'Latent Heat of Vaporization', detail: 'The amount of heat required to convert 1 kg of liquid into vapor at its boiling point at atmospheric pressure.' },
      { term: 'Sublimation', detail: 'The direct phase change from solid to gas without entering the liquid state (e.g., camphor, ammonium chloride, dry ice).' },
      { term: 'Evaporation', detail: 'Surface phenomenon where liquid turns to vapor at any temperature below its boiling point, absorbing heat and causing cooling.' },
    ],
    importantPoints: [
      'SI unit of temperature is Kelvin (K): Temperature in K = Temperature in °C + 273.15.',
      'Steam at 100 °C produces far more severe burns than boiling water at 100 °C because steam possesses extra Latent Heat of Vaporization.',
      'Dry ice is solid carbon dioxide (CO₂) stored under high pressure that sublimes directly to gas at 1 atm without wetting surfaces.',
      'Wearing cotton clothes in summer cools the body because cotton absorbs sweat, which evaporates by absorbing latent heat from skin.',
    ],
    formulas: [
      {
        name: 'Kelvin Conversion',
        expression: 'T(K) = T(°C) + 273',
        description: 'Converts Celsius to absolute thermodynamic Kelvin scale.',
      },
      {
        name: 'Latent Heat Energy',
        expression: 'Q = m × L',
        description: 'Heat absorbed during constant-temperature phase change.',
      },
    ],
    variables: [
      { symbol: 'L_f', name: 'Latent Heat of Fusion', unit: 'J/kg', description: '3.34 × 10⁵ J/kg for ice at 0 °C.' },
      { symbol: 'L_v', name: 'Latent Heat of Vaporization', unit: 'J/kg', description: '2.26 × 10⁶ J/kg for water at 100 °C.' },
    ],
    examples: [
      {
        title: 'Cooling in an Earthen Pot (Matka)',
        scenario: 'Explain why water stored in an earthen pot remains pleasantly cool during hot dry summer months.',
        steps: ['Earthen pot walls contain thousands of microscopic porous capillaries', 'Water continuously seeps out to the outer surface', 'The surface water evaporates by absorbing latent heat of vaporization from the remaining water inside the pot', 'Heat loss lowers the internal water temperature'],
        answer: 'Continuous evaporative cooling lowers the water temperature.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Convert 300 K to the Celsius scale.',
        hint: 'Use °C = K − 273.',
        answer: '27 °C  (300 − 273 = 27 °C)',
      },
    ],
    applications: [
      { icon: '🧊', title: 'Cryogenic Dry Ice Storage', description: 'Solid CO₂ sublimes at −78.5 °C to refrigerate perishable biological samples and vaccines without messy liquid water residue.' },
      { icon: '💨', title: 'Desert Air Coolers', description: 'Pumps water over cooling pads; hot dry ambient air evaporates moisture, dropping room temperatures dramatically.' },
    ],
    commonMistakes: [
      { wrong: 'When boiling water is heated continuously, its temperature continues rising above 100 °C.', right: 'Temperature stays strictly locked at 100 °C until all liquid turns to steam; all supplied heat goes into latent heat of vaporization.' },
    ],
    didYouKnow: 'The fourth state of matter, Plasma, makes up over 99% of the visible universe, glowing inside stars, the Sun, lightning bolts, and neon signs!',
    keyTakeaway: 'Matter consists of kinetic particles; phase changes occur at constant temperature via latent heat, and evaporation produces natural cooling.',
  },
  {
    id: 'c9-chem-is-matter-around-us-pure',
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'Is Matter Around Us Pure: Mixtures and Colloids',
    description: 'Classify pure substances (elements, compounds) vs mixtures (homogeneous, heterogeneous), solutions, suspensions, colloids, and Tyndall Effect.',
    estimatedTime: 20,
    conceptId: 'matter',
    ncertChapters: [2],
    tags: ['pure substance', 'mixture', 'solution', 'colloid', 'suspension', 'tyndall effect', 'solute', 'solvent', 'mass percentage'],
    simulationId: 'change-lab',
    learningObjectives: [
      'Differentiate pure substances (elements, compounds) from homogeneous and heterogeneous mixtures',
      'Compare True Solutions, Colloids, and Suspensions based on particle size, stability, and filtration',
      'Explain the Tyndall Effect (scattering of light beam by colloidal particles)',
      'Calculate concentration of a solution as Mass by Mass Percentage and Mass by Volume Percentage',
    ],
    overview:
      'In chemistry, a pure substance consists of a single type of particle with fixed composition and distinct properties. Mixtures contain two or more substances physically mixed in any ratio. Solutions are homogeneous mixtures with solute particles < 1 nm. Colloids and suspensions are heterogeneous mixtures with larger dispersed particles.',
    keyConcepts: [
      { term: 'Pure Substance', detail: 'A material composed of only one type of atom or molecule with fixed chemical properties (e.g., pure gold, distilled water).' },
      { term: 'True Solution', detail: 'A homogeneous mixture of two or more substances with particle size < 1 nm that do not scatter light (e.g., salt water).' },
      { term: 'Colloid', detail: 'A heterogeneous mixture with particle size 1–1000 nm that exhibits the Tyndall scattering effect and does not settle on standing (e.g., milk, fog, blood).' },
      { term: 'Suspension', detail: 'A heterogeneous mixture with large visible particles (> 1000 nm) that settle down under gravity on standing (e.g., chalk in water).' },
      { term: 'Tyndall Effect', detail: 'The visual scattering of a light beam by dispersed colloidal particles in its path, making the light beam visible.' },
    ],
    importantPoints: [
      'A true solution passes through filter paper completely without leaving residue; suspensions are easily separated by filtration.',
      'Colloidal systems comprise a dispersed phase (solute-like) suspended in a continuous dispersion medium (solvent-like).',
      'Tincture of iodine is an antiseptic solution containing solid iodine (solute) dissolved in liquid alcohol (solvent).',
      'Alloys (like brass: 70% Cu, 30% Zn) are homogeneous solid-in-solid solutions.',
    ],
    formulas: [
      {
        name: 'Mass Percentage Concentration',
        expression: 'Mass % = [Mass of Solute ÷ (Mass of Solute + Mass of Solvent)] × 100',
        description: 'Calculates percentage concentration by mass.',
      },
    ],
    variables: [
      { symbol: 'm_solute', name: 'Mass of Solute', unit: 'g', description: 'Mass of dissolved substance.' },
      { symbol: 'm_solution', name: 'Mass of Solution', unit: 'g', description: 'Total combined mass of solute + solvent.' },
    ],
    examples: [
      {
        title: 'Calculating Solution Concentration',
        scenario: 'A solution contains 40 g of common salt dissolved in 320 g of water. Calculate the concentration in terms of mass by mass percentage.',
        steps: ['Mass of solute (salt) = 40 g', 'Mass of solvent (water) = 320 g', 'Mass of solution = 40 + 320 = 360 g', 'Mass % = (40 / 360) × 100 = (1 / 9) × 100 = 11.1%'],
        answer: 'Concentration = 11.1% by mass',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does sunlight streaming through a dense canopy of forest trees create visible luminous shafts of light?',
        hint: 'What does mist/fog contain that scatters light?',
        answer: 'Mist droplets act as colloidal particles suspended in air, scattering sunlight via the Tyndall Effect to reveal light beams.',
      },
    ],
    applications: [
      { icon: '🥛', title: 'Dairy Milk & Emulsions', description: 'Milk is a stable biological colloidal emulsion of liquid butterfat droplets dispersed in aqueous serum.' },
      { icon: '🏆', title: 'Aerospace Alloy Formulation', description: 'Duralumin (aluminum, copper, magnesium, manganese alloy) provides high-strength lightweight aircraft frames.' },
    ],
    commonMistakes: [
      { wrong: 'Milk is a pure single substance because it looks completely white and uniform.', right: 'Chemically, milk is a complex heterogeneous colloidal mixture of water, proteins, fats, and lactose sugars.' },
    ],
    didYouKnow: 'The blue color of the daytime sky is caused by Rayleigh scattering of solar light by atmospheric gas molecules, a molecular form of the Tyndall Effect!',
    keyTakeaway: 'Matter is pure (elements/compounds) or mixed (solutions, colloids, suspensions); colloids scatter light via the Tyndall Effect.',
  },
  {
    id: 'c9-chem-atoms-and-molecules',
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'Atoms and Molecules & Chemical Formulae',
    description: 'Learn Laws of Chemical Combination, Dalton’s Atomic Theory, atomic mass unit (u), molecules, ions, polyatomic ions, and writing chemical formulae.',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [3],
    tags: ['atoms', 'molecules', 'dalton theory', 'atomic mass', 'ions', 'polyatomic ions', 'valency', 'chemical formula', 'conservation of mass'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'State and verify the Law of Conservation of Mass (Lavoisier) and Law of Constant Proportions (Proust)',
      'Explain Dalton’s Atomic Theory postulates and how they explain chemical combination laws',
      'Define unified atomic mass unit (u) relative to Carbon-12 isotope (1 u = 1/12th mass of C-12)',
      'Differentiate atoms, molecules of elements (O₂, P₄, S₈), and molecules of compounds (H₂O, CO₂)',
      'Write balanced chemical formulae for ionic compounds using the Criss-Cross Valency Method',
    ],
    overview:
      'Ancient Indian philosopher Maharishi Kanad postulated that matter consists of indivisible particles called Parmanu (atoms). Modern atomic theory, founded by John Dalton, states that all matter consists of indivisible atoms that combine in fixed whole-number ratios. Ionic compounds combine positive cations and negative anions balanced by valency.',
    keyConcepts: [
      { term: 'Law of Conservation of Mass', detail: 'Mass can neither be created nor destroyed in a chemical reaction: Total Mass of Reactants = Total Mass of Products.' },
      { term: 'Law of Constant Proportions', detail: 'In a pure chemical compound, the constituent elements are always present in definite proportions by mass (e.g., H : O in water is always 1 : 8).' },
      { term: 'Unified Atomic Mass Unit (u)', detail: 'A mass unit equal to exactly 1/12th the mass of one atom of Carbon-12 isotope (1 u ≈ 1.66 × 10⁻²⁷ kg).' },
      { term: 'Valency', detail: 'The combining capacity of an element determined by the number of electrons gained, lost, or shared.' },
      { term: 'Polyatomic Ion', detail: 'A group of atoms carrying a net overall electrical charge (e.g., Carbonate CO₃²⁻, Nitrate NO₃⁻, Ammonium NH₄⁺).' },
    ],
    importantPoints: [
      'Antoine Lavoisier established the Law of Conservation of Mass in 1789.',
      'Atomicity is the number of atoms present in one molecule: Helium is monoatomic (He), Oxygen is diatomic (O₂), Ozone is triatomic (O₃), Sulfur is polyatomic (S₈).',
      'Criss-cross method: Aluminum (valency 3) + Oxide (valency 2) → Al₂O₃.',
      'In ionic compound naming, the metal cation is written first followed by the non-metal anion (e.g., Calcium Oxide CaO).',
    ],
    formulas: [
      {
        name: 'Criss-Cross Formula Rule',
        expression: 'A^(y+) + B^(x−)  ──(Criss-Cross)──>  A_x B_y',
        description: 'Balances ionic charges to form neutral chemical compounds.',
      },
    ],
    variables: [
      { symbol: 'u', name: 'Unified Mass Unit', unit: 'Da (Dalton)', description: '1/12th of Carbon-12 atom mass.' },
    ],
    examples: [
      {
        title: 'Writing Chemical Formula for Calcium Hydroxide',
        scenario: 'Derive the chemical formula of Calcium Hydroxide using ion valencies.',
        steps: ['Symbols/Ions: Calcium = Ca²⁺ (valency 2); Hydroxide = OH⁻ (valency 1)', 'Criss-cross valencies: Ca gets 1, OH gets 2', 'Since hydroxide is a polyatomic ion, enclose in brackets: Ca(OH)₂'],
        answer: 'Formula = Ca(OH)₂',
      },
    ],
    practiceQuestions: [
      {
        question: 'In a reaction, 5.3 g of sodium carbonate reacted with 6.0 g of ethanoic acid. Products were 2.2 g of carbon dioxide, 0.9 g of water, and 8.2 g of sodium ethanoate. Does this obey the Law of Conservation of Mass?',
        hint: 'Sum reactant masses and compare with sum of product masses.',
        answer: 'Yes: Reactants = 5.3 + 6.0 = 11.3 g; Products = 2.2 + 0.9 + 8.2 = 11.3 g (Mass is conserved).',
      },
    ],
    applications: [
      { icon: '💊', title: 'Pharmaceutical Stoichiometry', description: 'Synthesizes active drug molecules with exact elemental molecular weight proportions.' },
      { icon: '🏭', title: 'Industrial Chemical Synthesis', description: 'Mass proportions govern cost-effective synthesis of fertilizers, plastics, and polymers.' },
    ],
    commonMistakes: [
      { wrong: 'Writing Calcium Hydroxide as CaOH₂ without parentheses.', right: 'Polyatomic ions must be placed in parentheses when multiplied: Ca(OH)₂ indicates 2 oxygens and 2 hydrogens.' },
    ],
    didYouKnow: 'Maharishi Kanad (c. 6th century BCE) coined the term "Parmanu" for the ultimate indestructible unit of matter over 2400 years before Dalton’s atomic theory!',
    keyTakeaway: 'Atoms combine in fixed mass proportions to form molecules and ionic compounds balanced by valency.',
  },
  {
    id: 'c9-chem-structure-of-atom',
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'Structure of the Atom & Bohr’s Model',
    description: 'Explore subatomic particles (electrons, protons, neutrons), Thomson’s model, Rutherford’s gold foil experiment, Bohr’s orbital model, and isotopes.',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [4],
    tags: ['atom', 'electron', 'proton', 'neutron', 'rutherford experiment', 'bohr model', 'atomic number', 'mass number', 'valency', 'isotopes', 'isobars'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Identify the three subatomic particles: electron (J.J. Thomson), proton (E. Goldstein), and neutron (J. Chadwick)',
      'Analyze Rutherford’s Alpha-Particle Scattering Gold Foil Experiment and discovery of the dense atomic nucleus',
      'Explain Neils Bohr’s Model of discrete circular energy shells (K, L, M, N) and electron distribution (2n² rule)',
      'Define Atomic Number (Z), Mass Number (A), Isotopes (Protium, Deuterium, Tritium; C-12, C-14), and Isobars',
    ],
    overview:
      'Atoms are not indivisible as Dalton thought, but consist of subatomic particles: negatively charged electrons orbiting a central dense positive nucleus of protons and neutral neutrons. Niels Bohr resolved classical orbital collapse by proposing that electrons occupy discrete, non-radiating quantized energy levels (shells).',
    keyConcepts: [
      { term: 'Electron', detail: 'A negatively charged subatomic particle (charge −1.6 × 10⁻¹⁹ C, mass 9.1 × 10⁻³¹ kg) discovered in cathode rays.' },
      { term: 'Proton', detail: 'A positively charged subatomic particle inside the nucleus (mass ~1 u, charge +1.6 × 10⁻¹⁹ C).' },
      { term: 'Neutron', detail: 'A neutral uncharged nuclear particle (mass ~1 u) discovered by James Chadwick in 1932.' },
      { term: 'Atomic Number (Z)', detail: 'The total number of protons in the nucleus of an atom, defining its chemical element identity.' },
      { term: 'Mass Number (A)', detail: 'The total sum of protons and neutrons (nucleons) in the nucleus: A = Z + N.' },
      { term: 'Isotopes', detail: 'Atoms of the same element having the same atomic number Z but different mass numbers A (e.g., ¹²C and ¹⁴C).' },
    ],
    importantPoints: [
      'Rutherford’s experiment proved that most of the atom is empty space and almost all mass is concentrated in a tiny nucleus (~10⁻¹⁵ m).',
      'Bohr-Bury electron rules: Maximum electrons in shell n is 2n² (K=2, L=8, M=18, N=32); outermost shell can hold at most 8 electrons (octet rule).',
      'Valence electrons are the electrons in the outermost shell that determine chemical valency.',
      'Isobars are atoms of different elements having different atomic numbers but the same mass number (e.g., ⁴⁰Ar and ⁴⁰Ca).',
    ],
    formulas: [
      {
        name: 'Bohr-Bury 2n² Rule',
        expression: 'Max Electrons in Shell n = 2n²',
        description: 'K-shell (n=1): 2; L-shell (n=2): 8; M-shell (n=3): 18; N-shell (n=4): 32.',
      },
      {
        name: 'Mass Number Equation',
        expression: 'A = Protons (Z) + Neutrons (N)',
        description: 'Total nuclear nucleon count.',
      },
    ],
    variables: [
      { symbol: 'Z', name: 'Atomic Number', unit: 'integer', description: 'Proton count.' },
      { symbol: 'A', name: 'Mass Number', unit: 'integer', description: 'Protons + Neutrons.' },
    ],
    examples: [
      {
        title: 'Electronic Configuration of Sodium (Na, Z=11)',
        scenario: 'Write the electronic configuration and valency of Sodium (Atomic number Z = 11).',
        steps: ['Total electrons = 11', 'K-shell (n=1) takes max 2 electrons', 'L-shell (n=2) takes max 8 electrons', 'M-shell (n=3) takes remaining 1 electron', 'Configuration = (2, 8, 1); Valency = 1 (loses 1 electron to achieve stable octet)'],
        answer: 'Configuration = 2, 8, 1; Valency = 1',
      },
    ],
    practiceQuestions: [
      {
        question: 'An atom has 8 protons, 8 electrons, and 8 neutrons. What is its atomic number, mass number, and element name?',
        hint: 'Atomic number = Protons; Mass number = Protons + Neutrons.',
        answer: 'Atomic Number Z = 8; Mass Number A = 16; Element is Oxygen (¹⁶O₈).',
      },
    ],
    applications: [
      { icon: '☢️', title: 'Uranium-235 Nuclear Energy', description: 'Isotope U-235 undergoes nuclear fission in power reactors to generate gigawatts of carbon-free electricity.' },
      { icon: '⏳', title: 'Carbon-14 Archaeological Dating', description: 'Radioactive decay of C-14 accurately dates ancient Egyptian mummies and prehistoric fossils up to 50,000 years old.' },
    ],
    commonMistakes: [
      { wrong: 'Neutrons have a negative charge like electrons.', right: 'Neutrons have ZERO net electrical charge (neutral), while protons are positive and electrons are negative.' },
    ],
    didYouKnow: 'If an atom were enlarged to the size of a giant sports stadium, the atomic nucleus at the center would be the size of a tiny marble, with electrons buzzing in the outer stands!',
    keyTakeaway: 'Atoms contain a central nucleus of protons and neutrons surrounded by electrons in quantized Bohr orbital shells.',
  },
  {
    id: 'c9-chem-mole-concept-formula-mass',
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'The Mole Concept and Formula Unit Mass',
    description: 'Master molecular mass, formula unit mass, mole definition, Avogadro constant (6.022 × 10²³), molar mass, and stoichiometry conversions.',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [3],
    tags: ['mole concept', 'avogadro number', 'molar mass', 'molecular mass', 'stoichiometry', 'gram atomic mass', 'formula unit mass'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Calculate molecular mass and formula unit mass from individual atomic masses in atomic mass units (u)',
      'Define 1 Mole as the amount of substance containing exactly 6.022 × 10²³ elementary particles (Avogadro Constant, N_A)',
      'Convert between mass in grams, number of moles, and total number of particles (atoms/molecules)',
      'Calculate percentage composition of individual elements in a compound',
    ],
    overview:
      'Because atoms and molecules are submicroscopically small, chemists use the mole as a macroscopic counting unit. One mole of any substance contains exactly 6.022 × 10²³ particles (Avogadro’s Number, N_A). The molar mass of a substance is its molecular mass expressed in grams per mole (g/mol).',
    keyConcepts: [
      { term: 'Mole (mol)', detail: 'The SI unit for amount of substance containing 6.022 × 10²³ entities (atoms, molecules, or ions).' },
      { term: 'Avogadro Constant (N_A)', detail: 'The fundamental constant 6.02214076 × 10²³ mol⁻¹.' },
      { term: 'Molar Mass (M)', detail: 'The mass of one mole of a substance expressed in grams/mole (numerically equal to atomic/molecular mass in u).' },
      { term: 'Molecular Mass', detail: 'The sum of atomic masses of all atoms present in a single molecular formula.' },
    ],
    importantPoints: [
      '1 mole of Carbon-12 atoms = exactly 12.000 g and contains 6.022 × 10²³ carbon atoms.',
      '1 mole of Water (H₂O) = 18 g (2×1 + 16) and contains 6.022 × 10²³ water molecules.',
      'Number of moles n = Given Mass (m) / Molar Mass (M) = Number of Particles (N) / N_A.',
      'Molar volume of any ideal gas at STP (Standard Temperature and Pressure) occupies 22.4 Litres.',
    ],
    formulas: [
      {
        name: 'Number of Moles from Mass',
        expression: 'n = Given Mass (m) ÷ Molar Mass (M)',
        description: 'Calculates moles from sample mass in grams.',
        rearranged: ['m = n × M', 'M = m ÷ n'],
      },
      {
        name: 'Number of Particles from Moles',
        expression: 'N = n × N_A = (m ÷ M) × N_A',
        description: 'Total atoms or molecules in sample.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Number of Moles', unit: 'mol', description: 'Amount of substance.' },
      { symbol: 'N_A', name: 'Avogadro Number', unit: '6.022 × 10²³ mol⁻¹', description: 'Constant entities per mole.' },
      { symbol: 'M', name: 'Molar Mass', unit: 'g/mol', description: 'Mass of one mole.' },
    ],
    examples: [
      {
        title: 'Calculating Number of Molecules in Water',
        scenario: 'Calculate the number of water molecules in a 36 g droplet of pure water.',
        steps: ['Molar mass of H₂O = (2 × 1) + 16 = 18 g/mol', 'Number of moles n = m / M = 36 g / 18 g/mol = 2.0 moles', 'Number of molecules N = n × N_A = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴ molecules'],
        answer: '1.2044 × 10²⁴ water molecules',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the mass of 0.5 moles of Oxygen gas (O₂ molecules)? (Atomic mass of O = 16 u)',
        hint: 'Molar mass of O₂ = 32 g/mol; mass = n × M.',
        answer: '16 grams  (0.5 mol × 32 g/mol = 16 g)',
      },
    ],
    applications: [
      { icon: '🧪', title: 'Quantitative Chemical Synthesis', description: 'Industrial chemists measure exact reagent masses to guarantee 100% stoichiometric yield without wasting expensive precursors.' },
      { icon: '💉', title: 'Clinical Saline Intravenous Prep', description: 'Standard medical IV saline is prepared as 0.154 mol/L (0.9% NaCl) isotonic with human blood plasma.' },
    ],
    commonMistakes: [
      { wrong: 'Molar mass of oxygen gas is 16 g/mol.', right: 'Elemental oxygen exists as diatomic O₂ gas, so its molar mass is 2 × 16 = 32 g/mol; 16 g/mol is single oxygen atoms (O).' },
    ],
    didYouKnow: 'If you had one mole (6.022 × 10²³) of standard marbles, they would cover the entire surface of planet Earth to a depth of over 50 miles!',
    keyTakeaway: 'The mole connects atomic mass units to grams via Avogadro’s number (6.022 × 10²³), enabling quantitative chemistry.',
  },

  /* ========================================================================= */
  /* CLASS 9 - BIOLOGY (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c9-bio-fundamental-unit-of-life',
    classId: 'class-9',
    subjectId: 'biology',
    title: 'The Fundamental Unit of Life: Cell Organelles',
    description: 'Explore plasma membrane (osmosis/diffusion), nucleus, endoplasmic reticulum, Golgi apparatus, lysosomes, mitochondria, and plastids.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [5],
    tags: ['cell', 'plasma membrane', 'osmosis', 'hypotonic', 'hypertonic', 'nucleus', 'mitochondria', 'golgi', 'lysosome', 'plastid', 'atp'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain plasma membrane selective permeability and observe osmosis across hypotonic, isotonic, and hypertonic solutions',
      'Describe the structure and genetic control functions of the nucleus and chromatin/chromosomes',
      'Identify the functions of endomembrane organelles: Endoplasmic Reticulum (RER & SER) and Golgi Apparatus',
      'Explain why lysosomes are nicknamed "suicide bags" and mitochondria the "powerhouses of the cell"',
    ],
    overview:
      'The cell is the structural and functional unit of all living organisms. Enclosed by a selectively permeable phospholipid bilayer membrane, eukaryotic cells contain membrane-bound organelles suspended in cytosol that compartmentalize vital cellular biochemistry (protein synthesis, lipid synthesis, aerobic respiration, waste digestion).',
    keyConcepts: [
      { term: 'Osmosis', detail: 'The net diffusion of water molecules through a selectively permeable membrane from higher water concentration to lower water concentration.' },
      { term: 'Mitochondria', detail: 'Double-membraned powerhouses of the cell that synthesize ATP energy through cellular aerobic respiration.' },
      { term: 'Lysosomes', detail: 'Membrane-bound digestive vesicles containing hydrolytic enzymes capable of digesting damaged cellular components (suicide bags).' },
      { term: 'Endoplasmic Reticulum', detail: 'A tubular network: Rough ER (ribosomes for protein synthesis) and Smooth ER (lipid/steroid synthesis and drug detoxification).' },
      { term: 'Plastids', detail: 'Plant organelles including chloroplasts (photosynthesis), chromoplasts (color), and leucoplasts (starch/oil storage).' },
    ],
    importantPoints: [
      'In a hypotonic solution (dilute), cells gain water by endosmosis and swell; in hypertonic solutions, cells lose water by exosmosis (plasmolysis in plants).',
      'Mitochondria and chloroplasts are semi-autonomous organelles possessing their own circular DNA and 70S ribosomes.',
      'The Golgi apparatus packages, modifies, and sorts proteins into vesicles for secretion.',
      'Plant cell walls prevent plant cells from bursting in hypotonic aquatic environments by exerting counter wall pressure.',
    ],
    formulas: [
      {
        name: 'ATP Energy Synthesis',
        expression: 'ADP + Inorganic Phosphate + Respiration Energy → ATP',
        description: 'Mitochondrial synthesis of cellular energy currency.',
      },
    ],
    variables: [
      { symbol: 'Ψ_w', name: 'Water Potential', unit: 'MPa', description: 'Thermodynamic driving force for osmosis.' },
    ],
    examples: [
      {
        title: 'Osmosis in Raisins (Kishmish)',
        scenario: 'Dried raisins placed in plain water for 3 hours swell up. When transferred to a concentrated sugar solution, they shrink. Explain.',
        steps: ['Plain water is hypotonic to raisin sap: water enters by endosmosis, swelling raisins', 'Concentrated sugar solution is hypertonic: water exits by exosmosis, shrinking raisins'],
        answer: 'Endosmosis causes swelling in water; exosmosis causes shrinking in concentrated sugar syrup.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are lysosomes called the "suicide bags" of a cell?',
        hint: 'What happens if a cell gets severely damaged or infected?',
        answer: 'When a cell is damaged, lysosomes rupture and release powerful digestive hydrolytic enzymes that digest and consume their own cell.',
      },
    ],
    applications: [
      { icon: '🥒', title: 'Food Preservation via Osmosis', description: 'Concentrated salt in pickles and sugar in jams causes bacterial plasmolysis, preventing microbial spoilage.' },
      { icon: '💊', title: 'Liver SER Drug Detoxification', description: 'Smooth ER in human liver hepatocytes metabolizes and detoxifies pharmaceutical drugs and poisons.' },
    ],
    commonMistakes: [
      { wrong: 'Mitochondria are present only in animal cells, while plant cells have only chloroplasts.', right: 'Plant cells contain BOTH mitochondria (for respiration) AND chloroplasts (for photosynthesis)!' },
    ],
    didYouKnow: 'Mitochondria originated over 1.5 billion years ago when an ancient ancestral eukaryotic cell engulfed an aerobic bacterium in an endosymbiotic union!',
    keyTakeaway: 'The cell functions as an integrated biochemical factory where specialized organelles execute respiration, protein transport, and metabolism.',
  },
  {
    id: 'c9-bio-tissues-plant-and-animal',
    classId: 'class-9',
    subjectId: 'biology',
    title: 'Tissues: Plant and Animal Tissues',
    description: 'Explore plant meristematic and permanent tissues (parenchyma, collenchyma, sclerenchyma, xylem, phloem) and animal tissues (epithelial, muscular, nervous, connective).',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [6],
    tags: ['tissues', 'meristematic', 'parenchyma', 'collenchyma', 'sclerenchyma', 'xylem', 'phloem', 'epithelial', 'muscular', 'neuron', 'blood', 'cartilage'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Classify plant tissues into Meristematic (apical, intercalary, lateral) and Permanent tissues',
      'Compare simple permanent tissues: Parenchyma (storage/photosynthesis), Collenchyma (flexibility), and Sclerenchyma (lignified rigidity)',
      'Describe complex vascular tissues: Xylem (tracheids, vessels) and Phloem (sieve tubes, companion cells)',
      'Classify the 4 animal tissue types: Epithelial, Connective (blood, bone, cartilage, tendon), Muscular (striated, smooth, cardiac), and Nervous (neurons)',
    ],
    overview:
      'A tissue is a cluster of similar cells performing a specific coordinated function in multicellular organisms. Plants possess meristematic dividing tissues and permanent supporting/vascular tissues. Animals possess epithelial coverings, contractile muscular tissues, conductive nervous tissues, and diverse connective tissues.',
    keyConcepts: [
      { term: 'Meristematic Tissue', detail: 'Actively dividing undifferentiated plant cells found at growing tips (apical), nodes (intercalary), and girth cambium (lateral).' },
      { term: 'Sclerenchyma', detail: 'Dead, thick-walled, lignified plant tissue that provides immense mechanical strength (e.g., coconut husk fibers).' },
      { term: 'Xylem', detail: 'Complex vascular tissue conducting water and dissolved minerals unidirectionally from roots to leaves.' },
      { term: 'Phloem', detail: 'Vascular tissue translocating organic photosynthetic sugars bidirectionally throughout the plant.' },
      { term: 'Neuron', detail: 'Specialized nervous tissue cell comprising cyton cell body, dendrites, and axon transmitting electrical nerve impulses.' },
    ],
    importantPoints: [
      'Lateral meristem (vascular cambium and cork cambium) increases the girth and thickness of tree stems and roots.',
      'Blood is a fluid connective tissue consisting of plasma, RBCs, WBCs, and platelets.',
      'Tendons connect skeletal muscles to bones (high strength, limited flexibility); ligaments connect bones to bones (highly elastic).',
      'Cardiac muscles of the heart are involuntary, cylindrical, branched, uninucleate, and contract rhythmically without fatigue throughout life.',
    ],
    formulas: [
      {
        name: 'Nerve Impulse Speed',
        expression: 'Impulse Velocity ≈ 1 to 120 m/s',
        description: 'Rapid electrical propagation along myelinated axons.',
      },
    ],
    variables: [
      { symbol: 'v_nerve', name: 'Conduction Velocity', unit: 'm/s', description: 'Speed of action potential.' },
    ],
    examples: [
      {
        title: 'Microscopic Identification of Sclerenchyma',
        scenario: 'Explain why the fibrous husk of a coconut (coir) is extremely tough, stiff, and water-resistant.',
        steps: ['Husk is made of dead sclerenchymatous fibers', 'Cell walls are heavily thickened with waterproof lignin polymer', 'Absence of internal protoplasm leaves narrow lumen with high tensile toughness'],
        answer: 'Lignified sclerenchyma cells provide extreme mechanical stiffness.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Differentiate between Tendons and Ligaments in human anatomy.',
        hint: 'What connects muscle to bone vs bone to bone?',
        answer: 'Tendons connect muscle to bone with high tensile strength; Ligaments connect bone to bone with high elasticity.',
      },
    ],
    applications: [
      { icon: '🥥', title: 'Commercial Coir Geotextiles', description: 'Biodegradable coconut sclerenchyma coir mats reinforce riverbanks and prevent steep hill slope soil erosion.' },
      { icon: '🫀', title: 'Cardiac Pacemakers', description: 'Artificial electronic pacemakers regulate rhythmical electrical impulses to involuntary cardiac muscle tissue.' },
    ],
    commonMistakes: [
      { wrong: 'Smooth involuntary muscles are found attached to our limb bones for walking.', right: 'Skeletal striated muscles attach to bones for voluntary movement; smooth involuntary muscles line internal visceral organs like the stomach and intestine.' },
    ],
    didYouKnow: 'The human brain contains approximately 86 billion interconnected neurons, communicating across over 100 trillion synaptic connections!',
    keyTakeaway: 'Tissues group specialized cells to execute mechanical support, fluid transport, muscle contraction, and neural signaling.',
  },
  {
    id: 'c9-bio-diversity-in-living-organisms',
    classId: 'class-9',
    subjectId: 'biology',
    title: 'Diversity in Living Organisms & Classification',
    description: 'Study Whittaker’s 5-Kingdom system (Monera, Protista, Fungi, Plantae, Animalia), Plant Kingdom divisions, and Animal Kingdom phyla.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [7],
    tags: ['classification', 'taxonomy', '5 kingdoms', 'monera', 'protista', 'fungi', 'plantae', 'animalia', 'bryophyta', 'gymnosperms', 'chordata'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain the biological necessity of taxonomy and hierarchy of classification (Kingdom, Phylum, Class, Order, Family, Genus, Species)',
      'Characterize Whittaker’s 5 Kingdoms: Monera, Protista, Fungi, Plantae, and Animalia',
      'Classify the Plant Kingdom: Thallophyta (Algae), Bryophyta (Amphibians of plant world), Pteridophyta, Gymnosperms (naked seeds), and Angiosperms (flowering plants)',
      'Classify major Animal Kingdom Phyla from Porifera to Chordata (Pisces, Amphibia, Reptilia, Aves, Mammalia)',
    ],
    overview:
      'Earth harbors immense biodiversity comprising millions of species. R.H. Whittaker proposed the 5-Kingdom Classification based on cell structure (prokaryotic vs eukaryotic), cellularity (unicellular vs multicellular), and mode of nutrition (autotrophic vs heterotrophic). Carolus Linnaeus introduced binomial nomenclature (Genus species).',
    keyConcepts: [
      { term: 'Binomial Nomenclature', detail: 'The universal two-word scientific naming system introduced by Carolus Linnaeus (e.g., Homo sapiens, Mangifera indica).' },
      { term: 'Monera', detail: 'Unicellular prokaryotic organisms lacking a nuclear membrane (e.g., bacteria, blue-green algae).' },
      { term: 'Protista', detail: 'Unicellular eukaryotic organisms with cilia/flagella (e.g., Amoeba, Paramecium, Euglena).' },
      { term: 'Bryophyta', detail: 'Non-vascular terrestrial plants requiring water for sexual reproduction: amphibians of the plant kingdom (e.g., Moss, Marchantia).' },
      { term: 'Chordata', detail: 'Animals possessing a dorsal notochord, dorsal nerve cord, pharyngeal gill slits, and bilateral symmetry.' },
    ],
    importantPoints: [
      'Gymnosperms bear naked, unenclosed seeds in cones (e.g., Pine, Deodar, Cycas).',
      'Angiosperms produce covered seeds enclosed within fruits and are subdivided into Monocots and Dicots.',
      'Mammals are warm-blooded (endothermic) vertebrates with a 4-chambered heart, mammary glands for milk, and hair/fur on skin.',
      'Scientific names are always italicized or underlined separately, with Genus capitalized and species lowercase.',
    ],
    formulas: [
      {
        name: 'Binomial Nomenclature Format',
        expression: 'Scientific Name = Genus (Capitalized) + species (lowercase) [in Italics]',
        description: 'Universal biological naming system.',
      },
    ],
    variables: [
      { symbol: 'Taxa', name: 'Taxonomic Rank', unit: 'Hierarchy', description: 'Kingdom > Phylum > Class > Order > Family > Genus > Species.' },
    ],
    examples: [
      {
        title: 'Why Bryophytes are Called Amphibians of the Plant Kingdom',
        scenario: 'Explain why mosses and liverworts live on land but cannot reproduce without moisture.',
        steps: ['Bryophytes live in damp shaded terrestrial soils', 'Their flagellated male antherozoid gametes require a film of water to swim to the female archegonium for fertilization', 'Just like animal amphibians (frogs), they depend on water to complete their life cycle'],
        answer: 'They require water for swimming gamete fertilization.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which phylum of the animal kingdom do sponges belong to, and what is their primary distinguishing feature?',
        hint: 'Think of porous bodies with a water canal system.',
        answer: 'Phylum Porifera; characterized by non-motile bodies with numerous pores (ostia) leading to a water canal system.',
      },
    ],
    applications: [
      { icon: '🌲', title: 'Commercial Forestry (Gymnosperms)', description: 'Coniferous pine and deodar forests yield softwood lumber, turpentine oil, and paper pulp.' },
      { icon: '🧬', title: 'Phylogenetic Evolutionary Mapping', description: 'Genomic DNA sequencing refines evolutionary family trees across global biological species.' },
    ],
    commonMistakes: [
      { wrong: 'Whales and dolphins are classified as fish because they swim in the ocean with fins.', right: 'Whales and dolphins are warm-blooded MAMMALS that breathe air through lungs and nurse their young with mammary glands!' },
    ],
    didYouKnow: 'Scientists estimate that over 80% of all eukaryotic species living on Earth (especially deep ocean and rainforest insects) are still undiscovered and unnamed!',
    keyTakeaway: 'Taxonomic classification systematically groups biodiversity across 5 kingdoms and evolutionary phyla using binomial nomenclature.',
  },
  {
    id: 'c9-bio-why-do-we-fall-ill',
    classId: 'class-9',
    subjectId: 'biology',
    title: 'Why Do We Fall Ill: Diseases and Immunity',
    description: 'Distinguish health vs disease, acute vs chronic diseases, infectious agents (viruses, bacteria, fungi, protozoa), transmission, antibiotics, and immunization.',
    estimatedTime: 20,
    conceptId: 'cell',
    ncertChapters: [13],
    tags: ['health', 'disease', 'acute', 'chronic', 'infectious', 'pathogens', 'vectors', 'antibiotics', 'vaccination', 'immunity', 'peptic ulcer'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Define health according to WHO (state of complete physical, mental, and social well-being) vs being merely disease-free',
      'Contrast acute diseases (short duration: common cold) with chronic diseases (long-lasting damage: diabetes, TB)',
      'Identify infectious disease pathogens (viruses, bacteria, protozoa, worms) and vectors (mosquitoes, flies)',
      'Explain the principles of treatment (antibiotics, antivirals) and principles of prevention (hygiene, immunization/vaccines)',
    ],
    overview:
      'Health is a dynamic state of complete physical, mental, and social well-being. Diseases are disturbances in the normal functioning of bodily organs caused by infectious pathogens (bacteria, viruses, fungi, protozoan parasites) or non-infectious internal factors (genetics, nutrition, lifestyle). Immunization trains the immune system to recognize and eliminate pathogens.',
    keyConcepts: [
      { term: 'Health', detail: 'A state of complete physical, mental, and social well-being, not merely the absence of disease or infirmity.' },
      { term: 'Acute Disease', detail: 'A disease that appears suddenly, lasts for a short duration, and does not cause major long-term debility (e.g., flu, cholera).' },
      { term: 'Chronic Disease', detail: 'A long-lasting disease that develops slowly over years and causes drastic impairment of health (e.g., tuberculosis, diabetes).' },
      { term: 'Vector', detail: 'An intermediate organism (e.g., female Anopheles mosquito) that transmits pathogens from an infected host to a healthy person.' },
      { term: 'Immunization', detail: 'The process whereby a person becomes protected against a disease through vaccination stimulating memory antibodies.' },
    ],
    importantPoints: [
      'Robin Warren and Barry Marshall proved in 1982 that peptic ulcers are caused by the bacterium Helicobacter pylori, winning the Nobel Prize in 2005.',
      'Antibiotics kill bacteria by blocking bacterial cell wall synthesis (penicillin) or metabolic pathways, but are completely ineffective against viruses.',
      'Vaccines introduce dead or weakened antigens to stimulate the production of specific memory B and T lymphocytes.',
      'Prevention is always better than cure: clean drinking water, sanitation, and immunization eliminate epidemic transmission chains.',
    ],
    formulas: [
      {
        name: 'Herd Immunity Threshold',
        expression: 'P_c = 1 − (1 ÷ R₀)',
        description: 'Fraction of population required to be vaccinated to halt disease spread.',
      },
    ],
    variables: [
      { symbol: 'R₀', name: 'Basic Reproduction Number', unit: 'ratio', description: 'Average secondary infections caused by one infected person.' },
    ],
    examples: [
      {
        title: 'Helicobacter pylori Discovery',
        scenario: 'For decades, doctors believed stomach ulcers were caused solely by stress and spicy food. How did science overturn this?',
        steps: ['Biopsy cultures revealed colonies of curved Helicobacter pylori bacteria in ulcerated stomach linings', 'Antibiotic treatment with amoxicillin cured patients permanently', 'Proved infectious bacterial causation rather than mere lifestyle stress'],
        answer: 'Ulcers are bacterial infections treated effectively with antibiotics.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does someone suffering from a viral cold catch secondary bacterial throat infections easily?',
        hint: 'How does viral infection affect mucosal lining defenses?',
        answer: 'The cold virus inflames and damages protective epithelial cilia in the respiratory tract, allowing opportunistic bacteria to colonize.',
      },
    ],
    applications: [
      { icon: '💉', title: 'Global Polio Eradication', description: 'Pulse Polio oral immunization campaigns successfully eliminated wild poliovirus transmission in India.' },
      { icon: '🦟', title: 'Vector Control Programs', description: 'Eliminating stagnant water breeding sites halts dengue and malaria mosquito vectors.' },
    ],
    commonMistakes: [
      { wrong: 'Demanding strong antibiotic prescriptions to cure seasonal viral colds.', right: 'Antibiotics kill bacteria ONLY and have zero effect against viruses; taking them unnecessarily causes dangerous antibiotic resistance.' },
    ],
    didYouKnow: 'Edward Jenner created the world’s very first vaccine in 1796 using mild cowpox pustules to grant complete immunity against deadly smallpox!',
    keyTakeaway: 'Health encompasses physical, mental, and social well-being; infectious diseases are managed via hygiene, antibiotics, and immunization.',
  },
  {
    id: 'c9-bio-improvement-in-food-resources',
    classId: 'class-9',
    subjectId: 'biology',
    title: 'Improvement in Food Resources',
    description: 'Explore crop variety improvement (hybridization, GM crops), crop production management (nutrients, irrigation, cropping patterns), and animal husbandry.',
    estimatedTime: 20,
    conceptId: 'photosynthesis',
    ncertChapters: [15],
    tags: ['agriculture', 'hybridization', 'manures', 'intercropping', 'mixed cropping', 'cattle farming', 'poultry', 'fish production', 'beekeeping', 'apiculture'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Explain crop variety improvement methods including genetic hybridization and genetically modified (GM) crops',
      'Compare advanced cropping systems: Mixed Cropping, Intercropping, and Crop Rotation',
      'Describe plant macronutrients (N, P, K, Ca, Mg, S) and micronutrients (Fe, Mn, B, Zn, Cu, Mo, Cl)',
      'Explain principles of Animal Husbandry: Cattle farming (milk/draught), Poultry farming, Composite Fish Culture, and Apiculture (beekeeping)',
    ],
    overview:
      'With expanding global human populations and limited cultivable farmland, agricultural productivity must increase sustainably through scientific crop variety improvement, precision nutrient and irrigation management, biological pest control, and modern animal husbandry (dairy, poultry, fisheries, and apiculture).',
    keyConcepts: [
      { term: 'Hybridization', detail: 'The crossing between genetically dissimilar plants (intervarietal, interspecific, or intergeneric) to combine desired traits (high yield, disease resistance).' },
      { term: 'Intercropping', detail: 'Growing two or more crops simultaneously on the same field in definite row patterns (e.g., soyabean + maize) to maximize nutrient utilization.' },
      { term: 'Macronutrients', detail: 'Six essential soil mineral elements required by plants in large quantities: Nitrogen, Phosphorus, Potassium, Calcium, Magnesium, Sulfur.' },
      { term: 'Composite Fish Culture', detail: 'A polyculture farming system where 5–6 compatible fish species with different feeding zones (Catla at surface, Rohu at column, Mrigal at bottom) are grown together.' },
      { term: 'Apiculture', detail: 'The commercial rearing and management of honeybees (Apis cerana indica, Apis mellifera) for honey and beeswax production.' },
    ],
    importantPoints: [
      'Composite fish culture achieves near 100% feed efficiency because species do not compete for food at different water column depths.',
      'Italian honeybee species (Apis mellifera) is preferred commercially for its high honey collection capacity and gentle temperament.',
      'Roughage (high fiber) and concentrates (high protein/energy) form balanced feed rations for dairy cows.',
      'Green Revolution boosted grain production; White Revolution (Operation Flood) boosted milk; Blue Revolution boosted fish output.',
    ],
    formulas: [
      {
        name: 'Crop Nutrient Sourcing',
        expression: '16 Essential Nutrients = Air (C, O) + Water (H) + Soil (13 Minerals: 6 Macro + 7 Micro)',
        description: 'Elemental nutrition required for plant biochemistry.',
      },
    ],
    variables: [
      { symbol: 'Macro', name: 'Macronutrients', unit: '6 elements', description: 'N, P, K, Ca, Mg, S.' },
      { symbol: 'Micro', name: 'Micronutrients', unit: '7 elements', description: 'Fe, Mn, B, Zn, Cu, Mo, Cl.' },
    ],
    examples: [
      {
        title: 'Composite Fish Farming Feeding Zones',
        scenario: 'Explain why Catla, Rohu, and Mrigal fish thrive without fighting when stocked in the same pond.',
        steps: ['Catla is a surface feeder consuming surface zooplankton', 'Rohu is a column feeder consuming food in the middle water zone', 'Mrigal and Common Carp are bottom feeders consuming detritus at the pond floor', 'All available food niches are utilized without inter-species food competition'],
        answer: 'They occupy distinct ecological feeding niches, avoiding food competition.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the key difference between Mixed Cropping and Intercropping?',
        hint: 'Think about whether seeds are mixed randomly or planted in definite row patterns.',
        answer: 'Mixed cropping mixes seeds randomly without fixed row patterns; intercropping grows crops in specific alternating row arrangements.',
      },
    ],
    applications: [
      { icon: '🥛', title: 'Operation Flood Dairy Co-ops', description: 'Amul cooperative model revolutionized Indian milk production into the world’s largest dairy network.' },
      { icon: '🐟', title: 'Aquaculture Bio-floc Systems', description: 'Intensive sustainable fish farming feeds growing protein demands without depleting ocean fisheries.' },
    ],
    commonMistakes: [
      { wrong: 'In composite fish culture, all fish species eat the exact same food at the surface.', right: 'Each species is specifically chosen for a distinct depth feeding layer (surface, middle column, or pond floor).' },
    ],
    didYouKnow: 'The Italian honeybee Apis mellifera can visit over 2,000 flowers in a single foraging trip to collect nectar for the hive!',
    keyTakeaway: 'Sustainable agriculture and animal husbandry leverage hybridization, intercropping, and polyculture to maximize food yields.',
  },

  /* ========================================================================= */
  /* CLASS 9 - MATHEMATICS (5 Topics)                                          */
  /* ========================================================================= */
  {
    id: 'c9-math-number-systems',
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Number Systems: Real Numbers and Surds',
    description: 'Master rational vs irrational numbers, decimal expansions (terminating, recurring, non-terminating non-recurring), representing √x on number line, and rationalizing denominators.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [1],
    tags: ['number systems', 'real numbers', 'irrational numbers', 'surds', 'rationalization', 'terminating decimal', 'repeating decimal', 'laws of exponents'],
    simulationId: 'lines-angles',
    learningObjectives: [
      'Classify Real Numbers (ℝ) into Rational numbers (terminating / non-terminating recurring) and Irrational numbers (non-terminating non-recurring)',
      'Convert repeating decimals (e.g., 0.333..., 0.23535...) into exact rational fractions p/q',
      'Represent square root surds like √2, √3, √5 geometrically on the number line using Pythagoras theorem',
      'Rationalize the denominator of surd expressions containing radical binomials: 1 / (√a + √b)',
    ],
    overview:
      'The real number system ℝ comprises all rational numbers ℚ and irrational numbers. Rational numbers have decimal expansions that either terminate or repeat non-terminatingly. Irrational numbers (√2, √3, π) have non-terminating, non-repeating decimal expansions. Surds are irrational roots simplified through denominator rationalization.',
    keyConcepts: [
      { term: 'Rational Number', detail: 'Numbers expressible as p/q (p,q ∈ ℤ, q ≠ 0); decimals are terminating or repeating.' },
      { term: 'Irrational Number', detail: 'Numbers that cannot be written as p/q; decimals are non-terminating and non-repeating (e.g., √2 = 1.41421356..., π).' },
      { term: 'Real Numbers (ℝ)', detail: 'The complete set of all rational and irrational numbers combined, corresponding to every point on the continuous number line.' },
      { term: 'Rationalization', detail: 'The algebraic process of eliminating radicals/surds from the denominator by multiplying numerator and denominator by the conjugate.' },
      { term: 'Conjugate Surd', detail: 'The conjugate of (a + √b) is (a − √b) such that (a + √b)(a − √b) = a² − b (rational).' },
    ],
    importantPoints: [
      'The sum, difference, product, or quotient of a non-zero rational number with an irrational number is always irrational.',
      'The sum or product of two irrational numbers may be rational or irrational (e.g., √2 × √2 = 2 [rational]; √2 × √3 = √6 [irrational]).',
      'Every real number is represented by a unique point on the number line.',
    ],
    formulas: [
      {
        name: 'Conjugate Identity',
        expression: '(√a + √b)(√a − √b) = a − b',
        description: 'Eliminates radical square roots.',
      },
      {
        name: 'Rationalizing Denominator',
        expression: '1 ÷ (√a + √b) = (√a − √b) ÷ (a − b)',
        description: 'Standard rationalization technique.',
      },
    ],
    variables: [
      { symbol: 'ℝ', name: 'Real Numbers', unit: 'set', description: 'Union of rational and irrational sets.' },
    ],
    examples: [
      {
        title: 'Rationalizing a Binomial Denominator',
        scenario: 'Rationalize the denominator of: 1 / (7 + 3√2)',
        steps: ['Multiply numerator and denominator by conjugate (7 − 3√2)', 'Numerator: 1 × (7 − 3√2) = 7 − 3√2', 'Denominator: (7 + 3√2)(7 − 3√2) = 7² − (3√2)² = 49 − (9 × 2) = 49 − 18 = 31', 'Result = (7 − 3√2) / 31'],
        answer: '(7 − 3√2) / 31',
      },
      {
        title: 'Expressing 0.666... as p/q',
        scenario: 'Express 0.6̄ (0.6666...) in p/q form.',
        steps: ['Let x = 0.6666...', 'Multiply by 10: 10x = 6.6666...', 'Subtract: 10x − x = 6.6666... − 0.6666...', '9x = 6 ⇒ x = 6/9 = 2/3'],
        answer: '2/3',
      },
    ],
    practiceQuestions: [
      {
        question: 'Simplify: (√5 + √2)² using algebraic identities.',
        hint: 'Use (a + b)² = a² + 2ab + b².',
        answer: '7 + 2√10  ((√5)² + 2(√5)(√2) + (√2)² = 5 + 2√10 + 2 = 7 + 2√10)',
      },
    ],
    applications: [
      { icon: '💻', title: 'Floating-Point Computer Arithmetic', description: 'Microprocessors approximate infinite real numbers using IEEE-754 binary floating-point representation.' },
      { icon: '📐', title: 'CAD Architectural Dimensioning', description: 'Calculates exact diagonal hypotenuse spans without decimal rounding errors.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming π is rational because it is approximated by 22/7.', right: '22/7 is only an approximate ratio; π is a transcendental irrational number whose decimal never repeats or terminates!' },
    ],
    didYouKnow: 'The proof that π is irrational was first established in 1761 by Johann Heinrich Lambert using continued fractions!',
    keyTakeaway: 'Real numbers include rationals (p/q) and irrationals; surds in denominators are eliminated by conjugate rationalization.',
  },
  {
    id: 'c9-math-polynomials',
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Polynomials: Zeros and Factorisation',
    description: 'Study polynomial degrees, zeros, Remainder Theorem, Factor Theorem, and algebraic identities for factorising quadratics and cubics.',
    estimatedTime: 22,
    conceptId: 'quadratic',
    ncertChapters: [2],
    tags: ['polynomials', 'degree', 'zeros of polynomial', 'remainder theorem', 'factor theorem', 'factorisation', 'algebraic identities', 'splitting middle term'],
    simulationId: 'quadratic-explorer',
    learningObjectives: [
      'Define polynomials in one variable and classify by degree (linear, quadratic, cubic) and terms (monomial, binomial, trinomial)',
      'Find the zeros/roots of a polynomial p(x) where p(c) = 0',
      'Apply the Remainder Theorem: When p(x) is divided by (x − a), the remainder is p(a)',
      'Use the Factor Theorem and splitting the middle term to factorise quadratic and cubic polynomials',
      'Apply standard algebraic identities: (x+y+z)², (x±y)³, x³+y³+z³−3xyz',
    ],
    overview:
      'A polynomial p(x) in one variable is an algebraic expression of the form aₙxⁿ + ... + a₁x + a₀ where exponents are non-negative integers. The Factor Theorem establishes that (x − a) is a factor of p(x) if and only if p(a) = 0. Quadratic polynomials are factorised by splitting the middle term or using standard algebraic identities.',
    keyConcepts: [
      { term: 'Degree of Polynomial', detail: 'The highest exponent power of the variable x occurring in the polynomial (degree of non-zero constant is 0; zero polynomial degree is undefined).' },
      { term: 'Zero of Polynomial', detail: 'A real number c is a zero of polynomial p(x) if p(c) = 0.' },
      { term: 'Remainder Theorem', detail: 'If polynomial p(x) of degree ≥ 1 is divided by linear divisor (x − a), the remainder is precisely p(a).' },
      { term: 'Factor Theorem', detail: '(x − a) is a factor of polynomial p(x) if p(a) = 0.' },
      { term: 'Splitting the Middle Term', detail: 'For ax² + bx + c, find two numbers whose sum is b and product is a·c.' },
    ],
    importantPoints: [
      'A linear polynomial has at most 1 zero; a quadratic has at most 2 zeros; an n-degree polynomial has at most n zeros.',
      'Key Identity: (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx.',
      'Key Identity: x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx).',
      'If x + y + z = 0, then x³ + y³ + z³ = 3xyz.',
    ],
    formulas: [
      {
        name: 'Cubic Identity',
        expression: '(x + y)³ = x³ + y³ + 3xy(x + y) = x³ + 3x²y + 3xy² + y³',
        description: 'Expansion of cubic binomial.',
      },
      {
        name: 'Conditional Cubic Identity',
        expression: 'If x + y + z = 0, then x³ + y³ + z³ = 3xyz',
        description: 'Rapid mental evaluation identity.',
      },
    ],
    variables: [
      { symbol: 'p(x)', name: 'Polynomial Function', unit: 'expression', description: 'Polynomial in variable x.' },
      { symbol: 'deg', name: 'Degree', unit: 'integer', description: 'Highest exponent.' },
    ],
    examples: [
      {
        title: 'Factorising by Splitting Middle Term',
        scenario: 'Factorise: 12x² − 7x + 1',
        steps: ['We need two numbers p, q such that p + q = −7 and p × q = 12 × 1 = 12', 'The numbers are −3 and −4 (since −3 + −4 = −7 and −3 × −4 = 12)', 'Split middle term: 12x² − 4x − 3x + 1', 'Group terms: 4x(3x − 1) − 1(3x − 1)', 'Factor: (3x − 1)(4x − 1)'],
        answer: '(3x − 1)(4x − 1)',
      },
      {
        title: 'Using Conditional Identity',
        scenario: 'Evaluate without multiplying: (−12)³ + (7)³ + (5)³',
        steps: ['Check sum of bases: x + y + z = −12 + 7 + 5 = 0', 'Since x + y + z = 0, x³ + y³ + z³ = 3xyz', '= 3 × (−12) × 7 × 5 = −36 × 35 = −1260'],
        answer: '−1260',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the remainder when x³ + 3x² + 3x + 1 is divided by (x + 1).',
        hint: 'Use Remainder Theorem with x = −1: evaluate p(−1).',
        answer: '0  (p(−1) = (−1)³ + 3(−1)² + 3(−1) + 1 = −1 + 3 − 3 + 1 = 0; hence x+1 is an exact factor!)',
      },
    ],
    applications: [
      { icon: '📈', title: 'Economic Cost Curve Modeling', description: 'Cubic cost polynomials C(x) = ax³ + bx² + cx + d calculate marginal production expenses.' },
      { icon: '🎮', title: 'Computer Graphics Splines', description: 'Bezier curves in 3D animation software use cubic polynomial interpolation for smooth character motion.' },
    ],
    commonMistakes: [
      { wrong: 'Treating expressions with negative exponents like 2x² + 3x⁻¹ + 5 as polynomials.', right: 'In a polynomial, ALL exponents of variable x must strictly be non-negative integers (0, 1, 2, ...).' },
    ],
    didYouKnow: 'The Abel-Ruffini Theorem proved in 1799 that there is no general algebraic formula using radicals to solve general polynomial equations of degree 5 or higher!',
    keyTakeaway: 'Polynomials have degrees and zeros; Remainder and Factor theorems enable algebraic factorisation and evaluation.',
  },
  {
    id: 'c9-math-coordinate-geometry',
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Coordinate Geometry & Cartesian Plane',
    description: 'Explore Cartesian coordinate plane, x-axis (abscissa), y-axis (ordinate), origin, quadrants (I, II, III, IV), and plotting points.',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [3],
    tags: ['coordinate geometry', 'cartesian plane', 'abscissa', 'ordinate', 'quadrants', 'origin', 'x-axis', 'y-axis', 'plotting'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Describe the Cartesian plane formed by perpendicular number lines: horizontal x-axis and vertical y-axis intersecting at origin (0, 0)',
      'Identify the 4 quadrants (Quadrant I (+,+), II (−,+), III (−,−), IV (+,−))',
      'Define coordinates (x, y) where x is the abscissa and y is the ordinate',
      'Plot and read coordinates of points accurately in 2D coordinate space',
    ],
    overview:
      'Coordinate geometry, founded by French philosopher René Descartes, unites algebra and geometry by representing geometric points as ordered pairs of numbers (x, y) on a 2D Cartesian plane. Two perpendicular number lines divide the plane into four quadrants, allowing geometric curves to be analyzed through algebraic equations.',
    keyConcepts: [
      { term: 'Cartesian Plane', detail: 'A 2D plane defined by a horizontal number line (x-axis) and a vertical number line (y-axis) intersecting at the origin O(0, 0).' },
      { term: 'Abscissa', detail: 'The x-coordinate of a point representing its perpendicular distance from the y-axis.' },
      { term: 'Ordinate', detail: 'The y-coordinate of a point representing its perpendicular distance from the x-axis.' },
      { term: 'Ordered Pair (x, y)', detail: 'The unique coordinate pair specifying the location of a point (x-coordinate always written first).' },
      { term: 'Four Quadrants', detail: 'QI: (+, +); QII: (−, +); QIII: (−, −); QIV: (+, −).' },
    ],
    importantPoints: [
      'Any point lying on the x-axis has y-coordinate equal to 0: (x, 0).',
      'Any point lying on the y-axis has x-coordinate equal to 0: (0, y).',
      'Coordinates of the origin are (0, 0).',
      'The ordered pair (2, 3) is NOT the same point as (3, 2).',
    ],
    formulas: [
      {
        name: 'Point Coordinates',
        expression: 'P = (x, y) = (Abscissa, Ordinate)',
        description: 'Location in 2D Cartesian plane.',
      },
    ],
    variables: [
      { symbol: 'x', name: 'Abscissa', unit: 'units', description: 'Horizontal distance from y-axis.' },
      { symbol: 'y', name: 'Ordinate', unit: 'units', description: 'Vertical distance from x-axis.' },
    ],
    examples: [
      {
        title: 'Identifying Quadrants of Given Points',
        scenario: 'Determine the quadrants or axes where the following points lie: A(−3, 5), B(4, −2), C(−2, −4), D(5, 0), E(0, −6).',
        steps: ['A(−3, 5): x is negative, y is positive → Quadrant II', 'B(4, −2): x is positive, y is negative → Quadrant IV', 'C(−2, −4): both negative → Quadrant III', 'D(5, 0): y is 0 → Lies on positive X-axis', 'E(0, −6): x is 0 → Lies on negative Y-axis'],
        answer: 'A: QII, B: QIV, C: QIII, D: x-axis, E: y-axis',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the perpendicular distance of the point P(−4, 7) from the x-axis and from the y-axis?',
        hint: 'Distance from x-axis is |ordinate|; distance from y-axis is |abscissa|.',
        answer: 'Distance from x-axis = 7 units; Distance from y-axis = 4 units.',
      },
    ],
    applications: [
      { icon: '🗺️', title: 'GPS Latitude and Longitude', description: 'Global satellite navigation systems pinpoint geographical locations on Earth using spherical Cartesian coordinates.' },
      { icon: '🖥️', title: 'Digital Screen Pixels', description: 'Computer monitors and smartphones render graphics by addressing pixel color values at (x, y) coordinate coordinates.' },
    ],
    commonMistakes: [
      { wrong: 'Plotting the point (3, −2) by moving 3 units along the y-axis and −2 along the x-axis.', right: 'The first number is ALWAYS the horizontal x-coordinate, and the second is the vertical y-coordinate!' },
    ],
    didYouKnow: 'René Descartes reportedly invented Cartesian coordinates while lying in bed watching a fly crawl on the ceiling, realizing its position could be mapped by its distance from two intersecting walls!',
    keyTakeaway: 'The Cartesian plane maps 2D positions as ordered pairs (x, y) across four quadrants from the origin (0, 0).',
  },
  {
    id: 'c9-math-linear-equations-two-variables',
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Linear Equations in Two Variables',
    description: 'Master standard form ax + by + c = 0, finding infinitely many solutions, plotting linear straight-line graphs, and lines parallel to axes.',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [4],
    tags: ['linear equations', 'two variables', 'graph of linear equation', 'infinitely many solutions', 'straight line', 'ax+by+c=0'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Express linear equations in standard form: ax + by + c = 0 where a, b, c ∈ ℝ and a² + b² ≠ 0',
      'Explain why a linear equation in two variables has infinitely many solutions (ordered pairs)',
      'Plot the graphical representation of a linear equation as a straight line on the Cartesian plane',
      'Identify equations of lines parallel to coordinate axes: x = a (parallel to y-axis) and y = b (parallel to x-axis)',
    ],
    overview:
      'An equation of the form ax + by + c = 0, where a, b, and c are real numbers such that a and b are not both zero, is called a linear equation in two variables. Every point (x, y) whose coordinates satisfy the equation lies on a straight line, and conversely, every point on the line is a solution.',
    keyConcepts: [
      { term: 'Standard Linear Form', detail: 'ax + by + c = 0 where a, b, c are real constants and a, b are not simultaneously zero.' },
      { term: 'Solution of Equation', detail: 'An ordered pair of values (x, y) which, when substituted, makes LHS = RHS.' },
      { term: 'Infinitely Many Solutions', detail: 'A single linear equation in two variables has an infinite number of solution pairs corresponding to all points on its line.' },
      { term: 'Graph of Linear Equation', detail: 'The geometric plot of all solution pairs, which forms a continuous straight line in the 2D plane.' },
    ],
    importantPoints: [
      'Equation of the x-axis is y = 0; equation of the y-axis is x = 0.',
      'The graph of x = a is a vertical line parallel to the y-axis at distance a.',
      'The graph of y = b is a horizontal line parallel to the x-axis at distance b.',
      'Any line passing through the origin (0, 0) has the form y = mx (c = 0).',
    ],
    formulas: [
      {
        name: 'Standard Form',
        expression: 'ax + by + c = 0',
        description: 'Linear equation in two variables x and y.',
        rearranged: ['y = (−ax − c) ÷ b', 'x = (−by − c) ÷ a'],
      },
    ],
    variables: [
      { symbol: 'a, b', name: 'Coefficients', unit: 'real numbers', description: 'Coefficients of x and y.' },
      { symbol: 'c', name: 'Constant', unit: 'real number', description: 'Constant term.' },
    ],
    examples: [
      {
        title: 'Finding 3 Solutions for 2x + y = 7',
        scenario: 'Find three distinct solution pairs for the equation 2x + y = 7.',
        steps: ['Rearrange for y: y = 7 − 2x', 'Let x = 0: y = 7 − 2(0) = 7 ⇒ Solution (0, 7)', 'Let x = 1: y = 7 − 2(1) = 5 ⇒ Solution (1, 5)', 'Let x = 2: y = 7 − 2(2) = 3 ⇒ Solution (2, 3)'],
        answer: 'Solutions: (0, 7), (1, 5), (2, 3)',
      },
    ],
    practiceQuestions: [
      {
        question: 'If the point (3, 4) lies on the graph of the equation 3y = ax + 7, find the value of a.',
        hint: 'Substitute x = 3 and y = 4 into the equation.',
        answer: 'a = 5/3  (3(4) = a(3) + 7 ⇒ 12 = 3a + 7 ⇒ 3a = 5 ⇒ a = 5/3)',
      },
    ],
    applications: [
      { icon: '🚕', title: 'Taxi Fare Calculation Models', description: 'Fare equations (Fare = Base Charge + Rate × Kilometres) are modeled as linear two-variable relations (y = mx + c).' },
      { icon: '🌡️', title: 'Celsius-Fahrenheit Temperature Conversion', description: 'F = (9/5)C + 32 forms a linear two-variable line converting thermal scales.' },
    ],
    commonMistakes: [
      { wrong: 'A linear equation in two variables has only one unique single solution.', right: 'A single linear equation in two variables has an INFINITE number of solutions forming a straight line!' },
    ],
    didYouKnow: 'The temperature at which Celsius and Fahrenheit scales read the exact same numerical value is −40° (i.e., −40 °C = −40 °F)!',
    keyTakeaway: 'Linear equations ax + by + c = 0 have infinitely many solutions that form straight lines on the Cartesian plane.',
  },
  {
    id: 'c9-math-lines-and-angles',
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Lines and Angles: Axioms and Theorems',
    description: 'Master Linear Pair Axiom, vertically opposite angles theorem, parallel lines and transversal theorems, and triangle angle sum proofs.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [6],
    tags: ['geometry', 'lines and angles', 'axioms', 'theorems', 'linear pair', 'vertically opposite', 'alternate interior', 'consecutive interior', 'angle sum property'],
    simulationId: 'lines-angles',
    learningObjectives: [
      'Apply Euclid’s Axioms and the Linear Pair Axiom (adjacent angles on a straight line sum to 180°)',
      'Prove the Vertically Opposite Angles Theorem: When two lines intersect, vertically opposite angles are equal',
      'Apply Parallel Lines & Transversal Theorems (corresponding angles, alternate interior angles equal, consecutive interior angles supplementary)',
      'Prove that the sum of the angles of a triangle is 180° and use the exterior angle theorem in geometric proofs',
    ],
    overview:
      'Lines and angles constitute the foundational axiomatic framework of Euclidean deductive geometry. Starting from fundamental axioms (such as the Linear Pair Axiom), geometric theorems are rigorously proven regarding vertically opposite angles, transversal lines crossing parallel lines, and the angle sum of triangles.',
    keyConcepts: [
      { term: 'Axiom', detail: 'A self-evident mathematical statement assumed to be true without formal proof.' },
      { term: 'Theorem', detail: 'A mathematical proposition that has been proven true using logical deductive reasoning from axioms and established theorems.' },
      { term: 'Linear Pair Axiom', detail: 'If a ray stands on a line, then the sum of two adjacent angles so formed is 180°.' },
      { term: 'Alternate Interior Angles', detail: 'Non-adjacent interior angles on opposite sides of a transversal crossing two parallel lines (always equal).' },
      { term: 'Triangle Angle Sum Theorem', detail: 'The sum of the three interior angles of a triangle is always 180°.' },
    ],
    importantPoints: [
      'Theorem 6.1: If two lines intersect each other, then the vertically opposite angles are equal.',
      'Theorem 6.2: If a transversal intersects two parallel lines, then each pair of alternate interior angles is equal.',
      'Theorem 6.7: The sum of the angles of a triangle is 180° (proved by drawing a parallel line through a vertex).',
      'Theorem 6.8: If a side of a triangle is produced, then the exterior angle so formed is equal to the sum of the two interior opposite angles.',
    ],
    formulas: [
      {
        name: 'Linear Pair Sum',
        expression: '∠1 + ∠2 = 180°',
        description: 'Sum of adjacent angles on a straight line.',
      },
      {
        name: 'Exterior Angle Theorem',
        expression: '∠Ext = ∠Int_opp1 + ∠Int_opp2',
        description: 'Exterior angle equals sum of interior opposite angles.',
      },
    ],
    variables: [
      { symbol: '∠', name: 'Angle', unit: 'degrees (°)', description: 'Geometric angle measure.' },
    ],
    examples: [
      {
        title: 'Proof of Triangle Angle Sum Theorem',
        scenario: 'Prove that the sum of angles of triangle ABC is 180°.',
        steps: ['Given: Triangle ABC with angles ∠1, ∠2, ∠3', 'Construction: Draw line XAY through vertex A parallel to base BC', 'Since XAY || BC, ∠XAB = ∠2 (alternate interior angles) and ∠YAC = ∠3 (alternate interior angles)', 'XAY is a straight line, so ∠XAB + ∠1 + ∠YAC = 180°', 'Substitute: ∠2 + ∠1 + ∠3 = 180° ⇒ ∠1 + ∠2 + ∠3 = 180° (Proved!)'],
        answer: '∠A + ∠B + ∠C = 180°',
      },
    ],
    practiceQuestions: [
      {
        question: 'In a triangle ABC, ∠A = 50° and ∠B = 60°. If side BC is extended, what is the measure of the exterior angle at vertex C?',
        hint: 'Exterior angle equals sum of interior opposite angles: ∠A + ∠B.',
        answer: '110°  (50° + 60° = 110°)',
      },
    ],
    applications: [
      { icon: '🔭', title: 'Astronomical Parallax Measurement', description: 'Astronomers measure angles formed by Earth’s orbit around the Sun to calculate distances to nearby stellar constellations.' },
      { icon: '🏗️', title: 'Structural Roof Trusses', description: 'Triangular roof trusses utilize rigid angle sum geometry to support heavy roof loads without bending.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming any two angles that add to 180° automatically form a linear pair.', right: 'A linear pair requires angles to be ADJACENT sharing a common vertex and arm with non-common arms forming opposite rays.' },
    ],
    didYouKnow: 'Euclid of Alexandria compiled all classical geometric knowledge into the 13 books of "Elements" around 300 BCE, which served as the world’s primary mathematics textbook for over 2,000 years!',
    keyTakeaway: 'Deductive geometric proofs build from axioms to prove parallel angle equality, vertically opposite angles, and the 180° triangle sum.',
  },

  /* ------------------------------------------------ Class 9: Computer Science (5 Topics) */
  {
    id: 'c9-cs-computer-system-architecture',
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Computer System Architecture & Memory',
    description: 'Explore the Von Neumann architecture: CPU registers, ALU, Control Unit, System Bus, and cache memory hierarchy.',
    estimatedTime: 20,
    conceptId: 'computer-architecture',
    tags: ['von neumann', 'cpu', 'registers', 'alu', 'cache', 'system bus', 'memory hierarchy'],
    simulationId: 'search-visualizer',
    ncertChapters: [1],
    learningObjectives: [
      'Describe the fundamental Von Neumann architecture: CPU, Memory, and I/O connected by the System Bus.',
      'Explain the roles of registers (Program Counter, Accumulator, Instruction Register) during the Fetch-Decode-Execute cycle.',
      'Analyze the memory hierarchy: Registers → L1/L2/L3 Cache → RAM → SSD Storage in terms of speed, capacity, and cost.',
    ],
    overview:
      'Modern computers follow the Von Neumann architecture proposed in 1945, where programs and data share the same unified memory space. The CPU continuously runs the Fetch-Decode-Execute instruction cycle at billions of clock cycles per second.',
    keyConcepts: [
      { term: 'Fetch-Decode-Execute Cycle', detail: 'CPU fetches instruction from memory, decodes what operation to perform, and executes it in the ALU.' },
      { term: 'System Bus', detail: 'Address Bus (unidirectional), Data Bus (bidirectional), and Control Bus coordinating data transfer.' },
      { term: 'Cache Memory', detail: 'High-speed SRAM located directly on the CPU chip to store frequently accessed instructions and reduce RAM latency.' },
    ],
    importantPoints: [
      'Registers are the fastest storage in the entire computer, operating within fraction of a nanosecond.',
      'The Address Bus width determines the maximum amount of physical RAM the CPU can address (e.g. 64-bit = 18.4 quintillion bytes).',
    ],
    formulas: [
      { name: 'Max Addressable Memory', expression: 'Memory = 2^(Address Lines) Bytes', description: 'Address bus capacity limit.' },
    ],
    variables: [
      { symbol: 'ns', name: 'Latency', unit: 'nanoseconds', description: 'Memory access delay.' },
    ],
    examples: [
      {
        title: 'Tracing the Fetch-Decode-Execute Cycle',
        scenario: 'What happens when the CPU runs the instruction "ADD R1, R2"?',
        steps: [
          'Fetch: Instruction fetched from RAM into Instruction Register (IR)',
          'Decode: Control Unit decodes that this is an addition operation',
          'Execute: ALU adds values in registers R1 and R2 and stores result in Accumulator',
        ],
        answer: 'F-D-E Cycle completed in 1 clock cycle',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why is Cache memory placed between the CPU and RAM?',
        hint: 'Think about CPU processing speed vs RAM access latency.',
        answer: 'CPU clock speed is much faster than RAM; cache prevents the CPU from idling while waiting for slow memory fetches.',
      },
    ],
    applications: [
      { icon: '🖥️', title: 'Modern Multi-Core Processors', description: 'Modern processors (Intel Core, AMD Ryzen, Apple Silicon) contain dedicated per-core L1/L2 caches and a shared multi-megabyte L3 cache.' },
    ],
    commonMistakes: [
      { wrong: 'Thinking secondary SSD storage is directly accessed by the CPU execution unit.', right: 'The CPU only directly communicates with Registers, Cache, and RAM. Files on SSD must first be loaded into RAM.' },
    ],
    didYouKnow: 'John von Neumann, born in Budapest, was a polymath who made groundbreaking contributions to quantum mechanics, game theory, atomic bomb physics, and modern computer architecture!',
    keyTakeaway: 'The CPU executes instructions via the Fetch-Decode-Execute cycle over a tiered memory hierarchy.',
  },
  {
    id: 'c9-cs-selection-sort-traversals',
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Selection Sort & Array Traversals',
    description: 'Master Selection Sort: find the minimum element in the unsorted sub-array and place it at the beginning with 1 swap per pass.',
    estimatedTime: 20,
    conceptId: 'sorting-algorithms',
    tags: ['sorting', 'selection sort', 'minimum index', 'array traversal', 'comparisons', 'swaps'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [2],
    learningObjectives: [
      'Explain the Selection Sort mechanism: find minimum in unsorted portion and swap with index i.',
      'Recognize that Selection Sort performs exactly 1 swap per pass (n - 1 total swaps), even though it does O(n²) comparisons.',
      'Trace Selection Sort execution step-by-step on arbitrary arrays.',
    ],
    overview:
      'Selection Sort divides the array into a sorted partition on the left and an unsorted partition on the right. In each pass, it scans the unsorted subarray, identifies the minimum element, and swaps it into its correct position at the boundary.',
    keyConcepts: [
      { term: 'Minimum Index (minIdx)', detail: 'Pointer tracking the index of the smallest value encountered during the current unsorted scan.' },
      { term: 'Single Swap Per Pass', detail: 'Unlike Bubble Sort which swaps continuously, Selection Sort swaps at most ONCE per outer pass.' },
      { term: 'In-Place Sorting', detail: 'Sorts elements directly inside the original array memory without requiring extra allocation.' },
    ],
    importantPoints: [
      'Selection Sort always performs n(n - 1) / 2 comparisons, regardless of whether the initial array is random, sorted, or reversed.',
      'Selection Sort minimizes the number of memory write operations (at most n - 1 swaps), useful for flash memory with limited write endurance.',
    ],
    formulas: [
      { name: 'Selection Sort Comparisons', expression: 'Comparisons = n(n − 1) / 2', description: 'Always quadratic O(n²).' },
      { name: 'Max Swaps', expression: 'Swaps ≤ n − 1', description: 'Linear memory write efficiency.' },
    ],
    variables: [
      { symbol: 'n', name: 'Array Length', unit: 'items', description: 'Size of array.' },
      { symbol: 'minIdx', name: 'Minimum Index', unit: '0 to n-1', description: 'Index of smallest remaining element.' },
    ],
    examples: [
      {
        title: 'Tracing Selection Sort on [64, 25, 12, 22, 11]',
        scenario: 'Trace all passes of Selection Sort.',
        steps: [
          'Pass 1: Find min in [64, 25, 12, 22, 11] → 11. Swap with 64 → [11, 25, 12, 22, 64]',
          'Pass 2: Find min in [25, 12, 22, 64] → 12. Swap with 25 → [11, 12, 25, 22, 64]',
          'Pass 3: Find min in [25, 22, 64] → 22. Swap with 25 → [11, 12, 22, 25, 64]',
          'Pass 4: [25, 64] already in order → [11, 12, 22, 25, 64] (Sorted!)',
        ],
        answer: 'Sorted in 4 passes and 3 swaps',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the primary advantage of Selection Sort over Bubble Sort?',
        hint: 'Compare the number of swap write operations.',
        answer: 'Selection Sort performs at most n - 1 swaps (O(n) writes), whereas Bubble Sort can perform up to O(n²) swaps.',
      },
    ],
    applications: [
      { icon: '💾', title: 'EEPROM & Flash Memory Sorting', description: 'Used in embedded flash memory microcontrollers where electrical write wear must be strictly minimized.' },
    ],
    commonMistakes: [
      { wrong: 'Thinking Selection Sort terminates early on pre-sorted arrays.', right: 'Standard Selection Sort always scans the entire remaining unsorted partition to find the minimum, taking n(n-1)/2 comparisons even if already sorted.' },
    ],
    didYouKnow: 'Selection sort is the exact algorithm human bridge players use when manually sorting a hand of 13 playing cards from lowest to highest rank!',
    keyTakeaway: 'Selection sort repeatedly identifies the smallest remaining element and places it at the front with minimal swaps.',
  },
  {
    id: 'c9-cs-linear-vs-binary-efficiency',
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Linear vs Binary Search Efficiency',
    description: 'Compare O(n) linear search vs O(log n) binary search, analyzing comparison counters and algorithmic scalability.',
    estimatedTime: 20,
    conceptId: 'searching-algorithms',
    tags: ['search', 'linear search', 'binary search', 'big-o', 'complexity', 'logarithmic', 'efficiency'],
    simulationId: 'search-visualizer',
    ncertChapters: [3],
    learningObjectives: [
      'Compare time complexities: Linear Search O(n) vs Binary Search O(log₂ n).',
      'Explain how logarithmic scaling enables instantaneous search across billions of records.',
      'Understand the trade-off: Binary Search requires sorted data (sorting cost vs search frequency).',
    ],
    overview:
      'Search efficiency is critical in modern computer science. While Linear Search checks every record one-by-one, Binary Search repeatedly halves the search space. For 1 billion records, linear search takes up to 1,000,000,000 checks, while binary search takes at most 30 checks!',
    keyConcepts: [
      { term: 'Linear Growth O(n)', detail: 'Search time grows in direct 1:1 proportion with the number of items n.' },
      { term: 'Logarithmic Growth O(log n)', detail: 'Doubling the dataset size n only adds 1 single extra comparison step.' },
      { term: 'Sorting Trade-Off', detail: 'Sorting takes O(n log n) once, which is amortized over thousands of rapid O(log n) searches.' },
    ],
    importantPoints: [
      'Binary Search works because sorted data provides directional information: knowing target > mid guarantees target is in the right half.',
      'On 1 million items: Linear Search worst-case = 1,000,000 checks; Binary Search worst-case = 20 checks.',
    ],
    formulas: [
      { name: 'Binary Comparisons', expression: 'Steps = ⌈log₂ n⌉', description: 'Logarithmic growth curve.' },
    ],
    variables: [
      { symbol: 'n', name: 'Database Size', unit: 'records', description: 'Total records to search.' },
    ],
    examples: [
      {
        title: 'Comparing Search Work on 64 Items',
        scenario: 'How many maximum comparisons are needed for Linear vs Binary Search on a sorted array of 64 items?',
        steps: [
          'Linear Search: Worst case = n = 64 comparisons',
          'Binary Search: log₂(64) = 6 comparisons (since 2⁶ = 64)',
          'Binary search is over 10× faster!',
        ],
        answer: 'Linear: 64 checks | Binary: 6 checks',
      },
    ],
    practiceQuestions: [
      {
        question: 'If you double the size of a sorted list from 1,000 to 2,000 elements, how many additional comparisons will Binary Search need?',
        hint: 'Binary search halves the size each step.',
        answer: 'Exactly 1 additional comparison (since log₂(2000) = log₂(1000) + 1).',
      },
    ],
    applications: [
      { icon: '🌐', title: 'Google & Database Indexing', description: 'Search engines use B-Trees (generalized binary search trees) to locate web pages among trillions of indexed documents in milliseconds.' },
    ],
    commonMistakes: [
      { wrong: 'Sorting an unsorted list just to perform a single search.', right: 'If searching only ONCE, Linear Search O(n) is faster than Sorting O(n log n) + Binary Search.' },
    ],
    didYouKnow: 'If you searched all 8 billion humans on Earth using Binary Search, you would find any specific person in at most 33 comparisons!',
    keyTakeaway: 'Binary search delivers exponential speedup over linear search by discarding half the candidate space every step.',
  },
  {
    id: 'c9-cs-python-lists-sequences',
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Python Lists & Sequential Structures',
    description: 'Master mutable sequence collections in Python: zero-based indexing, negative indexing, slicing, append, pop, and iterations.',
    estimatedTime: 20,
    conceptId: 'python-programming',
    tags: ['python', 'lists', 'indexing', 'slicing', 'append', 'pop', 'sequences', 'arrays'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [4],
    learningObjectives: [
      'Create and manipulate Python lists containing heterogeneous data types.',
      'Access elements using positive (0 to n-1) and negative (-1 to -n) indexing.',
      'Use list slice notation list[start:stop:step] and methods (.append(), .pop(), .insert(), .remove()).',
    ],
    overview:
      'A list in Python is an ordered, mutable sequence of comma-separated items enclosed in square brackets []. Lists can grow or shrink dynamically and hold numbers, strings, or other nested lists.',
    keyConcepts: [
      { term: 'Zero-Based Indexing', detail: 'The first element is at index 0, the second at index 1, and the last at index n-1.' },
      { term: 'Negative Indexing', detail: 'Index -1 accesses the last element, -2 the second-to-last, moving backwards.' },
      { term: 'List Slicing [start:stop:step]', detail: 'Extracts a subarray from index start up to (but not including) stop.' },
    ],
    importantPoints: [
      'Lists are mutable: elements can be modified in-place (e.g. nums[0] = 99).',
      'len(my_list) returns the total number of items.',
      'my_list.append(x) adds element x to the very end in O(1) time.',
    ],
    formulas: [
      { name: 'Slice Subarray Length', expression: 'Length = stop − start (when step = 1)', description: 'Slice interval count.' },
    ],
    variables: [],
    examples: [
      {
        title: 'Python List Slicing',
        scenario: 'Given marks = [45, 78, 92, 60, 85], what is the output of marks[1:4] and marks[-1]?',
        steps: [
          'marks[1:4] takes indices 1, 2, 3: [78, 92, 60]',
          'marks[-1] takes the last element: 85',
        ],
        answer: 'marks[1:4] = [78, 92, 60] | marks[-1] = 85',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the result of numbers = [10, 20]; numbers.append(30); numbers.pop(0)?',
        hint: '.append adds to end; .pop(0) removes and returns element at index 0.',
        answer: '[20, 30] (10 was removed by pop(0)).',
      },
    ],
    applications: [
      { icon: '🛒', title: 'E-Commerce Shopping Carts', description: 'Online shopping carts use dynamic list data structures to add, remove, and update purchased items in real-time.' },
    ],
    commonMistakes: [
      { wrong: 'Accessing index len(list), causing an IndexError: list index out of range.', right: 'Valid indices range from 0 to len(list) - 1.' },
    ],
    didYouKnow: 'Python lists are implemented internally as dynamic over-allocated arrays in C (PyListObject) for fast append and index access!',
    keyTakeaway: 'Python lists provide flexible, mutable, ordered collections with powerful zero-based indexing and slice manipulation.',
  },
  {
    id: 'c9-cs-cyber-ethics-digital-society',
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Cyber Ethics, Privacy & Digital Law',
    description: 'Understand intellectual property rights, open source licenses, cybercrime, India\'s IT Act, and safe online behavior.',
    estimatedTime: 20,
    conceptId: 'cyber-security',
    tags: ['cyber ethics', 'intellectual property', 'copyright', 'open source', 'it act', 'privacy', 'cyber bullying'],
    simulationId: 'search-visualizer',
    ncertChapters: [5],
    learningObjectives: [
      'Understand Intellectual Property Rights (IPR), patents, trademarks, and copyright laws.',
      'Differentiate between proprietary software and Free & Open Source Software (FOSS / GNU GPL).',
      'Explain India’s Information Technology (IT) Act 2000 provisions on cyber harassment, hacking, and identity theft.',
    ],
    overview:
      'Cyber ethics refers to the moral code and legal framework governing the use of computers, the internet, and digital property. It protects creators against digital piracy and safeguards users against online exploitation.',
    keyConcepts: [
      { term: 'Intellectual Property (IP)', detail: 'Creations of the human mind: inventions, artistic works, software code, symbols, and names.' },
      { term: 'Plagiarism & Piracy', detail: 'Using someone else\'s work without attribution (plagiarism) or unauthorized copying and distribution of copyrighted software (piracy).' },
      { term: 'Open Source (FOSS)', detail: 'Software whose source code is freely available for anyone to inspect, modify, and enhance (e.g. Linux, Python).' },
      { term: 'Indian IT Act 2000', detail: 'Primary legislation in India dealing with cybercrime, electronic commerce, and digital signatures.' },
    ],
    importantPoints: [
      'Always attribute references, images, and code snippets borrowed from third parties.',
      'Creative Commons (CC) licenses permit flexible sharing under defined attribution terms.',
      'Hacking, spreading ransomware, and cyber harassment are serious criminal offenses punishable by law.',
    ],
    formulas: [],
    variables: [],
    examples: [
      {
        title: 'Identifying Plagiarism vs Fair Use',
        scenario: 'A student copies an entire Wikipedia article word-for-word into a project without quotation marks or citations. Is this acceptable?',
        steps: [
          'Copying text verbatim without credit is Plagiarism',
          'Proper approach: Paraphrase concepts in your own words and provide a formal reference citation',
        ],
        answer: 'Unethical Plagiarism: proper citation is required.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the main difference between proprietary software and open-source software?',
        hint: 'Can you view and modify the source code?',
        answer: 'Proprietary software (e.g. Windows) has closed source code; Open-source software (e.g. Linux) makes source code freely accessible to all.',
      },
    ],
    applications: [
      { icon: '⚖️', title: 'Digital Copyright & Streaming', description: 'Digital Rights Management (DRM) and watermarking protect music, movies, and video games from unauthorized piracy.' },
    ],
    commonMistakes: [
      { wrong: 'Believing that anything freely found on Google Images can be used without permission in commercial projects.', right: 'Most online images are copyrighted; you must verify usage licenses (Creative Commons / Public Domain).' },
    ],
    didYouKnow: 'Linus Torvalds released the Linux kernel as free open-source software in 1991; today, Linux runs 100% of the world\'s top 500 supercomputers and Android smartphones!',
    keyTakeaway: 'Respecting intellectual property and adhering to digital laws creates a safe, ethical, and trustworthy digital society.',
  },
]
