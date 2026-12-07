import type { Topic } from '../types'

export const class10Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 10 - PHYSICS (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c10-phy-light-reflection-refraction',
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Light – Reflection and Refraction',
    description: 'Master spherical mirrors (concave/convex), Mirror Formula, Snell’s Law of Refraction, refractive index, lens formula, and power of a lens.',
    estimatedTime: 22,
    conceptId: 'optics',
    ncertChapters: [10],
    tags: ['light', 'reflection', 'refraction', 'concave mirror', 'convex mirror', 'snell law', 'refractive index', 'lens formula', 'magnification', 'dioptre'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Construct ray diagrams for image formation by concave and convex spherical mirrors',
      'Apply the Mirror Formula: 1/f = 1/v + 1/u and Linear Magnification m = −v/u with Cartesian sign conventions',
      'State Snell’s Law of Refraction (sin i / sin r = constant) and calculate absolute/relative refractive indices',
      'Solve numerical problems using the Lens Formula: 1/f = 1/v − 1/u and calculate Power of a Lens: P = 1/f (in Dioptres)',
    ],
    overview:
      'Light exhibits wave-particle duality and travels along straight rays in uniform media. Spherical mirrors reflect light to form real or virtual images depending on object distance. When crossing between optical media of different optical densities, light refracts (bends) obeying Snell’s Law due to changes in propagation speed.',
    keyConcepts: [
      { term: 'Focal Length (f)', detail: 'The distance between the pole/optical centre and the principal focus: f = R / 2 for spherical mirrors.' },
      { term: 'Refractive Index (n)', detail: 'The ratio of speed of light in vacuum to speed in medium: n = c / v (determines optical bending power).' },
      { term: 'Snell’s Law', detail: 'The ratio of sine of angle of incidence to sine of angle of refraction is a constant: sin(i) / sin(r) = n₂ / n₁.' },
      { term: 'Lens Formula', detail: '1/f = 1/v − 1/u relating focal length f, image distance v, and object distance u.' },
      { term: 'Power of a Lens (P)', detail: 'The degree of convergence or divergence of light rays: P = 1 / f (in metres), measured in Dioptres (D).' },
    ],
    importantPoints: [
      'New Cartesian Sign Convention: Distances measured in the direction of incident light are positive; opposite are negative (u is always negative).',
      'Convex mirror always produces a virtual, erect, and diminished image (used as vehicle rear-view mirrors).',
      'Concave lens always produces a virtual, erect, and diminished image (P is negative).',
      'Power of a converging convex lens is positive (+D); power of a diverging concave lens is negative (−D).',
    ],
    formulas: [
      {
        name: 'Mirror Formula & Magnification',
        expression: '1/f = 1/v + 1/u  and  m = −v/u = h_i / h_o',
        description: 'Spherical mirror optics.',
      },
      {
        name: 'Lens Formula & Magnification',
        expression: '1/f = 1/v − 1/u  and  m = +v/u = h_i / h_o',
        description: 'Spherical lens optics.',
      },
      {
        name: 'Power of Lens',
        expression: 'P = 1 ÷ f(in metres)',
        description: 'Measured in Dioptres (D = m⁻¹).',
      },
    ],
    variables: [
      { symbol: 'u', name: 'Object Distance', unit: 'm or cm', description: 'Always negative in Cartesian convention.' },
      { symbol: 'v', name: 'Image Distance', unit: 'm or cm', description: 'Positive for real images in lenses; negative for virtual.' },
      { symbol: 'f', name: 'Focal Length', unit: 'm or cm', description: 'Positive for convex, negative for concave.' },
      { symbol: 'P', name: 'Lens Power', unit: 'Dioptre (D)', description: 'Optical converging/diverging strength.' },
    ],
    examples: [
      {
        title: 'Calculating Lens Image Position and Magnification',
        scenario: 'A convex lens of focal length 15 cm forms an image of a 2 cm tall object placed 30 cm in front of it. Find image position and size.',
        steps: ['f = +15 cm, u = −30 cm; Lens formula: 1/v = 1/f + 1/u', '1/v = 1/15 + 1/(−30) = (2 − 1)/30 = 1/30 ⇒ v = +30 cm', 'Magnification m = v / u = 30 / (−30) = −1', 'Image height h_i = m × h_o = −1 × 2 cm = −2 cm (real, inverted, same size)'],
        answer: 'Image at +30 cm behind lens, real, inverted, height 2 cm.',
      },
    ],
    practiceQuestions: [
      {
        question: 'A doctor prescribes a corrective lens of power −2.0 D. Find the focal length of the lens and identify whether it is converging or diverging.',
        hint: 'Use f = 1 / P.',
        answer: 'f = 1 / (−2.0) = −0.5 m = −50 cm; it is a diverging concave lens for myopia.',
      },
    ],
    applications: [
      { icon: '📷', title: 'DSLR Camera Lenses', description: 'Multi-element convex and concave lens groupings eliminate optical aberrations and focus sharp images onto digital CMOS sensors.' },
      { icon: '🔬', title: 'Compound Microscopes', description: 'Objective and eyepiece convex lenses combine magnifications (up to 1500x) to resolve cellular organelles.' },
    ],
    commonMistakes: [
      { wrong: 'Using the mirror formula 1/f = 1/v + 1/u for glass lenses.', right: 'Lenses use the MINUS sign: 1/f = 1/v − 1/u, while mirrors use the PLUS sign: 1/f = 1/v + 1/u!' },
    ],
    didYouKnow: 'Diamond has an extraordinarily high refractive index of 2.42 and a tiny critical angle of 24.4°, causing total internal reflection that creates its legendary sparkling fire!',
    keyTakeaway: 'Spherical mirrors and lenses form real or virtual images obeying mirror/lens formulas and Cartesian sign conventions.',
  },
  {
    id: 'c10-phy-human-eye-colourful-world',
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Human Eye and the Colourful World',
    description: 'Explore power of accommodation, vision defects (Myopia, Hypermetropia, Presbyopia), prism dispersion, atmospheric refraction (twinkling stars), and Tyndall scattering.',
    estimatedTime: 22,
    conceptId: 'optics',
    ncertChapters: [11],
    tags: ['human eye', 'accommodation', 'myopia', 'hypermetropia', 'presbyopia', 'dispersion', 'prism', 'atmospheric refraction', 'twinkling stars', 'scattering', 'tyndall'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Explain the mechanism of vision and Power of Accommodation of the eye lens via ciliary muscles',
      'Diagnose refractive defects of vision: Myopia (nearsightedness), Hypermetropia (farsightedness), Presbyopia, and their optical lens corrections',
      'Explain refraction of light through a triangular glass prism and dispersion into seven spectral colors (VIBGYOR)',
      'Explain atmospheric refraction phenomena: twinkling of stars, advanced sunrise and delayed sunset (by 2 minutes)',
      'Explain Rayleigh scattering of light: why the sky is blue and why the sun appears reddish at sunrise/sunset',
    ],
    overview:
      'The human eye is a natural optical instrument that uses a flexible crystalline lens to focus light onto the retina. Refractive vision defects (Myopia, Hypermetropia) are corrected using concave or convex spectacle lenses. Natural optical phenomena like rainbows, twinkling stars, and blue skies result from dispersion, atmospheric refraction, and Rayleigh scattering.',
    keyConcepts: [
      { term: 'Power of Accommodation', detail: 'The ability of the crystalline eye lens to adjust its focal length using ciliary muscles (least distance of distinct vision = 25 cm).' },
      { term: 'Myopia (Near-sightedness)', detail: 'A defect where near objects are seen clearly but distant objects appear blurred (image forms in front of retina; corrected by concave lens).' },
      { term: 'Hypermetropia (Far-sightedness)', detail: 'A defect where distant objects are clear but near objects are blurred (image forms behind retina; corrected by convex lens).' },
      { term: 'Atmospheric Refraction', detail: 'The continuous refraction of light passing through atmospheric air layers of varying optical densities and temperatures.' },
      { term: 'Rayleigh Scattering', detail: 'Scattering of light by air molecules where scattered intensity is inversely proportional to the 4th power of wavelength: I ∝ 1/λ⁴.' },
    ],
    importantPoints: [
      'Myopia is caused by excessive curvature of the cornea or elongation of the eyeball.',
      'Hypermetropia is caused by the eye lens focal length being too long or the eyeball being too short.',
      'Stars twinkle because continuous convective air turbulence shifts the apparent position of point light sources.',
      'Blue light has a short wavelength (~400 nm) and is scattered much more strongly than red light (~700 nm), making the daytime sky appear blue.',
    ],
    formulas: [
      {
        name: 'Rayleigh Scattering Law',
        expression: 'Scattered Intensity (I) ∝ 1 ÷ λ⁴',
        description: 'Shorter wavelengths scatter exponentially more.',
      },
    ],
    variables: [
      { symbol: 'λ', name: 'Wavelength', unit: 'nanometres (nm)', description: 'Blue ~400 nm, Red ~700 nm.' },
      { symbol: 'd_near', name: 'Near Point', unit: 'cm', description: 'Normal adult near point = 25 cm.' },
    ],
    examples: [
      {
        title: 'Why Stars Twinkle but Planets Do Not',
        scenario: 'Explain why distant stars twinkle in the night sky while closer planets shine with steady light.',
        steps: ['Stars are point-sized light sources trillions of kilometres away; atmospheric temperature fluctuations continuously shift their incoming ray paths', 'Planets are much closer and act as extended collections of millions of point sources', 'Fluctuations from different points average out to zero, giving steady illumination'],
        answer: 'Planets are extended sources whose individual point fluctuations average out.',
      },
    ],
    practiceQuestions: [
      {
        question: 'A myopic person cannot see objects clearly beyond 1.2 metres. What kind of corrective lens is required to restore normal distant vision?',
        hint: 'Object is at infinity (u = −∞) and virtual image must form at far point v = −1.2 m. Use 1/f = 1/v − 1/u.',
        answer: 'Concave lens with focal length f = −1.2 m (Power P = 1 / −1.2 = −0.83 D).',
      },
    ],
    applications: [
      { icon: '👓', title: 'Prescription Eyewear', description: 'Optometrists compute precise dioptre lens prescriptions to refocus retinal images for millions worldwide.' },
      { icon: '🚨', title: 'Red Danger Warning Signals', description: 'Red light has the longest visible wavelength, scattering least through fog and smoke to remain visible over maximum distances.' },
    ],
    commonMistakes: [
      { wrong: 'Myopia is corrected using convex magnifying glasses.', right: 'Myopia requires DIVERGING CONCAVE lenses to push the premature focal point back onto the retina!' },
    ],
    didYouKnow: 'Because of atmospheric refraction bending sunlight over the Earth’s horizon, our actual daylight period is extended by about 4 minutes every single day (2 min at sunrise + 2 min at sunset)!',
    keyTakeaway: 'The eye focuses via accommodation; defects are corrected with lenses; atmospheric refraction and scattering explain twinkling stars and blue skies.',
  },
  {
    id: 'c10-phy-electricity-ohms-law',
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Electricity, Ohm’s Law and Heating Effect',
    description: 'Master electric current (I = Q/t), potential difference (V = W/Q), Ohm’s Law (V = IR), resistivity (ρ), series/parallel resistors, and Joule heating (H = I²Rt).',
    estimatedTime: 22,
    conceptId: 'electricity',
    ncertChapters: [12],
    tags: ['electricity', 'current', 'potential difference', 'ohms law', 'resistance', 'resistivity', 'series', 'parallel', 'joule heating', 'electric power', 'kwh'],
    simulationId: 'ohms-law',
    learningObjectives: [
      'Define electric current (I = Q/t, Amperes) and electric potential difference (V = W/Q, Volts)',
      'State and experimentally verify Ohm’s Law: V = IR at constant temperature',
      'Explain factors affecting resistance (length, cross-sectional area, material resistivity ρ: R = ρL/A)',
      'Derive equivalent resistance for series (R_s = R₁ + R₂ + ...) and parallel (1/R_p = 1/R₁ + 1/R₂ + ...) circuits',
      'Apply Joule’s Law of Heating: H = I²Rt and calculate electric power P = VI = I²R = V²/R',
    ],
    overview:
      'Electricity powers modern civilization through the directional drift of free electrons driven by potential difference. Ohm’s Law establishes direct proportionality between voltage and current in metallic conductors. Resistances combine in series (increasing total resistance) or parallel (lowering total resistance). Flowing current dissipates electrical energy into heat according to Joule’s Law.',
    keyConcepts: [
      { term: 'Electric Current (I)', detail: 'The rate of flow of electric charges across a conductor cross-section: I = Q / t (Unit: Ampere, A = C/s).' },
      { term: 'Potential Difference (V)', detail: 'The work done in moving a unit positive charge between two points: V = W / Q (Unit: Volt, V = J/C).' },
      { term: 'Ohm’s Law', detail: 'The electric current flowing through a conductor is directly proportional to the potential difference across its ends at constant temperature: V = IR.' },
      { term: 'Resistivity (ρ)', detail: 'An intrinsic material property independent of dimensions: R = ρ·(L / A) (Unit: Ohm-metre, Ω·m).' },
      { term: 'Joule’s Heating Law', detail: 'Heat generated in a resistor: H = I²·R·t (proportional to current squared, resistance, and time).' },
    ],
    importantPoints: [
      'Ammeters (measure current) have very low resistance and are connected in SERIES in circuits.',
      'Voltmeters (measure voltage) have very high resistance and are connected in PARALLEL across components.',
      'In parallel circuits, every branch receives the full source voltage, and a failure in one branch does not break the others (standard domestic wiring).',
      'Alloys (like nichrome, manganin) have high resistivity and do not oxidize (burn) at high temperatures, ideal for heating elements.',
    ],
    formulas: [
      {
        name: 'Ohm’s Law',
        expression: 'V = I × R',
        description: 'Relates voltage, current, and resistance.',
        rearranged: ['I = V ÷ R', 'R = V ÷ I'],
      },
      {
        name: 'Resistivity Formula',
        expression: 'R = ρ × (L ÷ A)',
        description: 'Resistance in terms of length, area, and material resistivity.',
      },
      {
        name: 'Parallel Resistance',
        expression: '1 / R_p = 1/R₁ + 1/R₂ + 1/R₃',
        description: 'Reciprocal sum for parallel resistors.',
      },
      {
        name: 'Electric Power & Joule Heat',
        expression: 'P = V × I = I²R = V² ÷ R  and  H = I²Rt',
        description: 'Power dissipation and thermal heating.',
      },
    ],
    variables: [
      { symbol: 'V', name: 'Potential Difference', unit: 'Volt (V)', description: 'Voltage across conductor.' },
      { symbol: 'I', name: 'Current', unit: 'Ampere (A)', description: 'Flow rate of charge.' },
      { symbol: 'R', name: 'Resistance', unit: 'Ohm (Ω)', description: 'Opposition to charge flow.' },
      { symbol: 'P', name: 'Power', unit: 'Watt (W)', description: 'Electrical energy consumption rate.' },
    ],
    examples: [
      {
        title: 'Parallel vs Series Resistors Calculation',
        scenario: 'Two resistors of 6 Ω and 3 Ω are connected (a) in series, and (b) in parallel across a 12 V battery. Find total current in each case.',
        steps: ['(a) Series: R_s = 6 + 3 = 9 Ω; Current I = V / R = 12 / 9 = 1.33 A', '(b) Parallel: 1/R_p = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R_p = 2 Ω; Current I = 12 / 2 = 6.0 A'],
        answer: 'Series current = 1.33 A; Parallel current = 6.0 A',
      },
    ],
    practiceQuestions: [
      {
        question: 'An electric bulb is rated 220 V and 100 W. When operated on 110 V, what power will it consume?',
        hint: 'First find bulb resistance R = V² / P (remains constant), then calculate P_new = V_new² / R.',
        answer: '25 Watts  (R = 220² / 100 = 484 Ω; P_new = 110² / 484 = 12100 / 484 = 25 W)',
      },
    ],
    applications: [
      { icon: '🏠', title: 'Domestic Parallel Home Circuits', description: 'Ensures each household appliance operates independently at standard 220 V with its own switch.' },
      { icon: '🔌', title: 'Tungsten Incandescent Bulbs', description: 'High melting point (~3422 °C) allows tungsten filaments to glow white-hot without melting.' },
    ],
    commonMistakes: [
      { wrong: 'In a parallel circuit, total equivalent resistance is greater than the biggest individual resistor.', right: 'In a parallel circuit, total equivalent resistance is ALWAYS LESS than the smallest individual resistor!' },
    ],
    didYouKnow: 'Superconductors discovered by Heike Kamerlingh Onnes in 1911 lose 100% of their electrical resistance at cryogenic temperatures, allowing electrical currents to flow forever without energy loss!',
    keyTakeaway: 'Ohm’s Law governs electrical circuits (V = IR); parallel connections lower resistance and Joule heating powers thermal appliances.',
  },
  {
    id: 'c10-phy-magnetic-effects-electric-current',
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Magnetic Effects of Electric Current',
    description: 'Explore Oersted’s experiment, magnetic field lines, Right-Hand Thumb Rule, solenoid electromagnetism, Fleming’s Left-Hand Rule (electric motor), and electromagnetic induction.',
    estimatedTime: 22,
    conceptId: 'electricity',
    ncertChapters: [13],
    tags: ['magnetic field', 'magnetic field lines', 'solenoid', 'right hand thumb rule', 'flemings left hand rule', 'electric motor', 'electromagnetic induction', 'flemings right hand rule', 'generator', 'fuse'],
    simulationId: 'ohms-law',
    learningObjectives: [
      'Draw and interpret magnetic field lines around bar magnets and straight current-carrying conductors',
      'Apply Maxwell’s Right-Hand Thumb Rule to determine the direction of magnetic fields around conductors and coils',
      'Explain the uniform magnetic field inside a current-carrying Solenoid and how electromagnets are formed',
      'Apply Fleming’s Left-Hand Rule to explain force on a current-carrying conductor (Electric Motor principle)',
      'Explain Faraday’s Electromagnetic Induction and Fleming’s Right-Hand Rule (Electric Generator principle)',
    ],
    overview:
      'In 1820, Hans Christian Oersted discovered that an electric current produces a magnetic field around it. Magnetic field lines emerge from North poles and enter South poles in continuous closed loops. A current-carrying conductor placed in an external magnetic field experiences a mechanical force, providing the operating principle of electric motors.',
    keyConcepts: [
      { term: 'Magnetic Field (B)', detail: 'The vector region around a magnet or current-carrying wire where magnetic forces can be detected (Unit: Tesla, T).' },
      { term: 'Right-Hand Thumb Rule', detail: 'If you grasp a straight conductor with your right hand such that the thumb points in current direction, curled fingers point along magnetic field lines.' },
      { term: 'Solenoid', detail: 'A long cylindrical helical coil of many circular turns of insulated copper wire that creates a strong uniform magnetic field inside.' },
      { term: 'Fleming’s Left-Hand Rule', detail: 'Stretch Forefinger (Magnetic Field B), Centre finger (Current I), and Thumb (Mechanical Force F) perpendicularly: F = B·I·L.' },
      { term: 'Electromagnetic Induction', detail: 'The generation of an induced electric current in a closed circuit when exposed to a changing magnetic flux (Michael Faraday, 1831).' },
    ],
    importantPoints: [
      'Magnetic field lines never intersect each other (because at the intersection point, a compass needle would have to point in two directions simultaneously, which is impossible).',
      'Inside a solenoid, magnetic field lines are parallel straight lines, indicating a completely uniform magnetic field.',
      'An electric motor converts electrical energy into mechanical rotational kinetic energy using a split-ring commutator.',
      'Domestic AC (Alternating Current) in India alternates direction 100 times per second with a frequency of 50 Hz at 220 V.',
    ],
    formulas: [
      {
        name: 'Lorentz Magnetic Force',
        expression: 'F = B × I × L × sin(θ)',
        description: 'Force on a current-carrying wire in a magnetic field (maximum when θ = 90°).',
      },
    ],
    variables: [
      { symbol: 'B', name: 'Magnetic Field Strength', unit: 'Tesla (T)', description: 'Magnetic flux density.' },
      { symbol: 'F', name: 'Deflecting Force', unit: 'Newton (N)', description: 'Mechanical force generated.' },
    ],
    examples: [
      {
        title: 'Applying Fleming’s Left-Hand Rule',
        scenario: 'A proton beam travels horizontally toward the East and enters a vertical downward magnetic field. In which direction is the proton beam deflected?',
        steps: ['Current direction (positive proton flow) = East (Center finger points East)', 'Magnetic field = Downward (Forefinger points Down)', 'Thumb naturally points toward the North'],
        answer: 'Deflected toward the North.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does a compass needle get deflected when brought near a current-carrying copper wire?',
        hint: 'What does flowing current generate around a wire?',
        answer: 'Current flow creates a concentric magnetic field around the wire, which interacts with and deflects the magnetic needle.',
      },
    ],
    applications: [
      { icon: '🚄', title: 'Maglev Bullet Trains', description: 'Superconducting electromagnets levitate 500 km/h bullet trains above tracks, eliminating mechanical friction.' },
      { icon: '🏥', title: 'MRI Medical Scanners', description: 'Magnetic Resonance Imaging uses powerful 3-Tesla superconducting magnetic fields to visualize internal brain anatomy.' },
    ],
    commonMistakes: [
      { wrong: 'Using Fleming’s Left-Hand Rule for electric generators.', right: 'Fleming’s LEFT-hand rule is for Motors (Force output); Fleming’s RIGHT-hand rule is for Generators (Induced current output)!' },
    ],
    didYouKnow: 'Earth itself behaves like a gigantic bar magnet inclined at ~11.3° to its rotational axis, generating a magnetosphere that shields life from lethal cosmic solar winds!',
    keyTakeaway: 'Electric current generates magnetic fields (solenoid); magnetic fields exert forces on currents (motors) and changing fields induce currents (generators).',
  },
  {
    id: 'c10-phy-sources-of-energy',
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Sources of Energy: Conventional and Renewable',
    description: 'Compare fossil fuels, thermal/hydro power plants, biomass/biogas plants, wind energy, solar energy (photovoltaics), ocean energy, geothermal, and nuclear fission.',
    estimatedTime: 20,
    conceptId: 'heat',
    ncertChapters: [14],
    tags: ['energy sources', 'renewable', 'non-renewable', 'thermal power', 'hydro power', 'biogas', 'solar cell', 'wind farm', 'nuclear fission', 'geothermal'],
    simulationId: 'heat-transfer',
    learningObjectives: [
      'Classify energy sources into Conventional (fossil fuels, thermal, hydro) and Non-Conventional / Renewable (solar, wind, biomass, ocean, geothermal, nuclear)',
      'Describe the operation and ecological impacts of Hydroelectric dams and Thermal power plants',
      'Explain anaerobic digestion in a Dome-type Biogas Plant producing clean methane fuel and rich slurry manure',
      'Evaluate modern solar technologies (solar cookers, silicon photovoltaic cells) and nuclear fission energy (E = mc²)',
    ],
    overview:
      'Energy powers all technological and economic activities. Conventional sources like coal and petroleum are depleting rapidly and release polluting greenhouse gases. Transitioning to renewable clean alternatives, solar photovoltaic cells, wind turbine farms, hydroelectricity, biogas, and nuclear energy, is critical for sustainable development.',
    keyConcepts: [
      { term: 'Renewable Energy', detail: 'Energy harnessed from natural inexhaustible sources that regenerate continuously (solar, wind, hydro, geothermal).' },
      { term: 'Non-Renewable Energy', detail: 'Finite exhaustible fossil resources that take millions of years to form (coal, crude oil, natural gas).' },
      { term: 'Biogas (Gobar Gas)', detail: 'A clean combustible gas mixture (~75% methane) produced by anaerobic bacterial decomposition of animal dung and agricultural waste.' },
      { term: 'Solar Cell', detail: 'A semiconductor photovoltaic device (made of silicon) that converts solar sunlight photons directly into electrical voltage.' },
      { term: 'Nuclear Fission', detail: 'The splitting of a heavy atomic nucleus (Uranium-235) by a slow neutron, releasing immense thermal energy via mass defect: E = Δm·c².' },
    ],
    importantPoints: [
      'A good fuel has high calorific value, moderate ignition temperature, burns cleanly without toxic smoke or residue, and is economical.',
      'Hydroelectric power harnesses the gravitational potential energy of falling water to rotate electricity-generating turbines (renewable and non-polluting).',
      'Wind farms require a minimum sustained wind speed of 15 km/h to maintain turbine generator operations.',
      'Nuclear energy yields millions of times more energy per gram than coal, but requires strict radioactive waste disposal protocols.',
    ],
    formulas: [
      {
        name: 'Einstein Mass-Energy Equivalence',
        expression: 'E = Δm × c²',
        description: 'Nuclear energy released from mass defect (c = 3 × 10⁸ m/s).',
      },
    ],
    variables: [
      { symbol: 'E', name: 'Nuclear Energy', unit: 'Joule (J)', description: 'Energy liberated in fission.' },
      { symbol: 'Δm', name: 'Mass Defect', unit: 'kg', description: 'Mass lost during nuclear reaction.' },
    ],
    examples: [
      {
        title: 'Energy Yield from 1 kg Uranium vs 1 kg Coal',
        scenario: 'Compare the thermal energy released from complete nuclear fission of 1 kg of Uranium-235 versus combustion of 1 kg of coal.',
        steps: ['1 kg of coal yields ~30 MJ (3 × 10⁷ Joules) of thermal heat', '1 kg of Uranium-235 fission yields ~8 × 10¹³ Joules of energy', 'Nuclear fission releases roughly 2.5 million times more energy per kilogram than coal!'],
        answer: 'Uranium yields ~2.5 million times more energy per kg than coal.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What are the main advantages of a Biogas plant in rural agricultural communities?',
        hint: 'Think about fuel cleanliness, sanitation, and leftover slurry manure.',
        answer: 'Produces clean smokeless methane cooking fuel, safely disposes animal dung, and leaves behind nitrogen-rich organic agricultural fertilizer slurry.',
      },
    ],
    applications: [
      { icon: '☀️', title: 'Bhadla Solar Park', description: 'World’s largest solar park in Rajasthan spans 14,000 acres generating 2.25 Gigawatts of clean solar power.' },
      { icon: '💨', title: 'Offshore Wind Farms', description: 'Giant 150-metre wind turbines capture coastal marine winds to power coastal cities.' },
    ],
    commonMistakes: [
      { wrong: 'Hydroelectric power plants cause zero environmental or social disruptions.', right: 'Dams submerge vast forest ecosystems, displace local communities, and release methane from submerged decaying biomass.' },
    ],
    didYouKnow: 'The sunlight striking the Earth’s surface in just one single hour contains more energy than all human civilization consumes in an entire year!',
    keyTakeaway: 'Sustainable energy relies on replacing fossil fuels with solar, wind, hydro, biogas, and nuclear power.',
  },

  /* ========================================================================= */
  /* CLASS 10 - CHEMISTRY (5 Topics)                                           */
  /* ========================================================================= */
  {
    id: 'c10-chem-chemical-reactions-equations',
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Chemical Reactions and Equations',
    description: 'Master writing balanced chemical equations, reaction types (combination, decomposition, displacement, double displacement, redox), corrosion, and rancidity.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [1],
    tags: ['chemical equations', 'balancing', 'combination', 'decomposition', 'displacement', 'double displacement', 'precipitation', 'redox', 'oxidation', 'reduction', 'corrosion', 'rancidity'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Write and balance chemical equations by equating total atom counts of each element on LHS and RHS',
      'Identify and characterize the 5 major reaction types: Combination, Decomposition (thermal, electrolytic, photolytic), Displacement, Double Displacement (Precipitation), and Redox',
      'Define Oxidation (gain of oxygen / loss of electrons) and Reduction (loss of oxygen / gain of electrons)',
      'Explain everyday oxidation effects: corrosion of metals and rancidity of fat-rich foods (prevented by antioxidants/nitrogen flushing)',
    ],
    overview:
      'A chemical reaction involves the breaking of existing bonds in reactant molecules and the formation of new chemical bonds to produce distinct product substances. To satisfy the Law of Conservation of Mass, every chemical equation must be balanced with stoichiometric coefficients.',
    keyConcepts: [
      { term: 'Balanced Chemical Equation', detail: 'An equation where the number of atoms of each element is identical on both reactant and product sides.' },
      { term: 'Combination Reaction', detail: 'A reaction where two or more reactants combine to form a single product: CaO + H₂O → Ca(OH)₂ (slaking of lime).' },
      { term: 'Decomposition Reaction', detail: 'A reaction where a single compound breaks down into two or more simpler substances by heat (thermal), electricity (electrolytic), or light (photolytic).' },
      { term: 'Double Displacement (Precipitation)', detail: 'A reaction where two aqueous ionic compounds exchange ions to form an insoluble precipitate: Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl.' },
      { term: 'Redox Reaction', detail: 'A chemical reaction where simultaneous oxidation and reduction occur (e.g., CuO + H₂ → Cu + H₂O).' },
    ],
    importantPoints: [
      'Respiration is an exothermic chemical decomposition reaction: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy.',
      'Black and white photography utilizes photolytic decomposition of silver halides: 2AgCl ──(Sunlight)──> 2Ag + Cl₂.',
      'In a redox reaction: Substance oxidized loses electrons / gains oxygen; substance reduced gains electrons / loses oxygen.',
      'Potato chip bags are flushed with inert nitrogen gas to prevent oxidative rancidity of oils.',
    ],
    formulas: [
      {
        name: 'Precipitation Reaction',
        expression: 'Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ [White ppt] + 2NaCl(aq)',
        description: 'Double displacement forming insoluble barium sulphate.',
      },
      {
        name: 'Redox Reaction',
        expression: 'CuO + H₂ ──(Heat)──> Cu + H₂O',
        description: 'CuO is reduced to Cu; H₂ is oxidized to H₂O.',
      },
    ],
    variables: [
      { symbol: '(s), (l), (g), (aq)', name: 'State Symbols', unit: 'physical state', description: 'Solid, liquid, gas, aqueous solution.' },
    ],
    examples: [
      {
        title: 'Balancing the Combustion of Propane',
        scenario: 'Balance the unbalanced equation: C₃H₈ + O₂ → CO₂ + H₂O',
        steps: ['Carbon: 3 carbons on left → 3 CO₂ on right', 'Hydrogen: 8 hydrogens on left → 4 H₂O on right', 'Oxygen check: Right side has (3×2) + (4×1) = 6 + 4 = 10 oxygens → 5 O₂ on left', 'Balanced Equation: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O'],
        answer: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O',
      },
    ],
    practiceQuestions: [
      {
        question: 'Identify the substance oxidized and substance reduced in: Fe₂O₃ + 2Al → Al₂O₃ + 2Fe (Thermite reaction).',
        hint: 'Track which species gains oxygen and which loses oxygen.',
        answer: 'Al is oxidized (gains oxygen to form Al₂O₃); Fe₂O₃ is reduced (loses oxygen to form Fe).',
      },
    ],
    applications: [
      { icon: '🛤️', title: 'Thermite Railway Rail Welding', description: 'Highly exothermic displacement between Fe₂O₃ and Al produces molten liquid iron to weld broken train rails on site.' },
      { icon: '🥔', title: 'Nitrogen Food Packaging', description: 'Flushing snack packaging with unreactive N₂ prevents fat oxidation and keeps crisps fresh for months.' },
    ],
    commonMistakes: [
      { wrong: 'Balancing equations by altering chemical molecular subscript formulas: changing H₂O to H₂O₂.', right: 'NEVER alter subscripts; balance equations ONLY by placing stoichiometric coefficients in front of formulas!' },
    ],
    didYouKnow: 'The green patina coating on the copper Statue of Liberty is a layer of basic copper carbonate [CuCO₃·Cu(OH)₂] formed by slow atmospheric corrosion over decades!',
    keyTakeaway: 'Chemical equations must be balanced; reactions include combination, decomposition, displacement, double displacement, and redox.',
  },
  {
    id: 'c10-chem-acids-bases-salts',
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Acids, Bases and Salts & pH Scale',
    description: 'Master Arrhenius acid-base theory, pH scale (0–14), universal indicators, chlor-alkali process (NaOH, Cl₂, H₂), Bleaching Powder, Baking Soda, Washing Soda, and Plaster of Paris.',
    estimatedTime: 22,
    conceptId: 'matter',
    ncertChapters: [2],
    tags: ['acids', 'bases', 'salts', 'ph scale', 'hydronium ion', 'chlor-alkali', 'bleaching powder', 'baking soda', 'washing soda', 'plaster of paris', 'water of crystallization'],
    simulationId: 'ph-lab',
    learningObjectives: [
      'Define acids (H⁺ / H₃O⁺ ion producers) and bases (OH⁻ ion producers in aqueous solution)',
      'Explain the mathematical logarithmic pH scale: pH = −log₁₀[H⁺] (pH < 7 acidic, pH = 7 neutral, pH > 7 basic)',
      'Explain the industrial Chlor-Alkali process producing NaOH, Cl₂ gas (anode), and H₂ gas (cathode)',
      'Describe synthesis, chemical formulas, and uses of important commercial salts: Bleaching Powder (CaOCl₂), Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), and Plaster of Paris (CaSO₄·½H₂O)',
    ],
    overview:
      'Acids generate hydronium ions (H₃O⁺) in water, while bases generate hydroxide ions (OH⁻). The universal pH scale quantitatively measures hydrogen ion concentration. Commercial salts synthesized from common brine salt (NaCl) include sodium hydroxide, bleaching powder, baking soda, washing soda, and plaster of paris.',
    keyConcepts: [
      { term: 'Hydronium Ion (H₃O⁺)', detail: 'A hydrated hydrogen ion formed when an acid dissolves in water: HCl + H₂O → H₃O⁺ + Cl⁻.' },
      { term: 'pH Scale', detail: 'A scale from 0 to 14 measuring hydrogen ion concentration; each 1-unit drop represents a 10-fold increase in acidity.' },
      { term: 'Chlor-Alkali Process', detail: 'Electrolysis of concentrated brine solution: 2NaCl + 2H₂O ──(Electricity)──> 2NaOH + Cl₂ + H₂.' },
      { term: 'Baking Soda', detail: 'Sodium hydrogen carbonate (NaHCO₃), which releases CO₂ gas upon heating to make cakes spongy.' },
      { term: 'Plaster of Paris', detail: 'Calcium sulphate hemihydrate (CaSO₄·½H₂O), which sets into hard gypsum upon mixing with water.' },
    ],
    importantPoints: [
      'Tooth decay begins when mouth pH drops below 5.5 due to bacterial acid production from leftover sugar particles.',
      'Acid rain occurs when atmospheric precipitation has a pH lower than 5.6.',
      'Water of crystallization is the fixed number of water molecules chemically attached to each formula unit of a salt (e.g., CuSO₄·5H₂O, FeSO₄·7H₂O).',
      'Always add acid slowly to water with constant stirring; NEVER add water to concentrated acid (violently exothermic splash risk).',
    ],
    formulas: [
      {
        name: 'Plaster of Paris Hydration',
        expression: 'CaSO₄·½H₂O (Plaster of Paris) + 1½ H₂O → CaSO₄·2H₂O (Hard Gypsum)',
        description: 'Exothermic hardening reaction for bone fracture casts.',
      },
      {
        name: 'Bleaching Powder Synthesis',
        expression: 'Ca(OH)₂ (Dry Slaked Lime) + Cl₂ → CaOCl₂ (Bleaching Powder) + H₂O',
        description: 'Commercial bleaching powder manufacture.',
      },
    ],
    variables: [
      { symbol: 'pH', name: 'Potential of Hydrogen', unit: '0 to 14', description: 'Logarithmic acidity index.' },
      { symbol: '[H⁺]', name: 'Hydrogen Ion Molarity', unit: 'mol/L', description: 'Active acid concentration.' },
    ],
    examples: [
      {
        title: 'Action of Baking Powder in Cake Baking',
        scenario: 'Why is baking powder (mixture of NaHCO₃ and mild tartaric acid) used rather than pure baking soda alone?',
        steps: ['Baking soda (NaHCO₃) decomposes on heating to release CO₂ and basic sodium carbonate (Na₂CO₃)', 'Pure Na₂CO₃ tastes unpleasantly bitter and soapy', 'Tartaric acid neutralizes basic Na₂CO₃, eliminating bitterness while leaving fluffy CO₂ bubbles in cake'],
        answer: 'Tartaric acid neutralizes the bitter sodium carbonate produced by baking soda.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does dry HCl gas not change the color of dry blue litmus paper, but moist blue litmus paper turns red instantly?',
        hint: 'Can acids dissociate into H⁺ ions without water?',
        answer: 'Acids dissociate into H⁺/H₃O⁺ ions ONLY in the presence of water; dry gas lacks free ions and shows no acidic properties.',
      },
    ],
    applications: [
      { icon: '🦴', title: 'Orthopedic Fracture Casts', description: 'Plaster of Paris hardens into rigid gypsum around fractured limbs to immobilize healing bones.' },
      { icon: '🏊', title: 'Swimming Pool Disinfection', description: 'Bleaching powder (CaOCl₂) releases active chlorine to kill pathogenic algae and bacteria in public pools.' },
    ],
    commonMistakes: [
      { wrong: 'Diluting acid by pouring a beaker of cold water directly into concentrated sulfuric acid.', right: 'NEVER! Pour acid slowly down the glass rod into water with continuous stirring to dissipate high exothermic heat safely.' },
    ],
    didYouKnow: 'The stinging sensation from nettle plant leaves is caused by microscopic silica needles injecting methanoic (formic) acid into your skin, traditionally cured by rubbing basic dock plant leaves nearby!',
    keyTakeaway: 'Acids generate H⁺ and bases OH⁻; pH measures acidity on a logarithmic scale; chlor-alkali salts form essential industrial chemicals.',
  },
  {
    id: 'c10-chem-metals-and-nonmetals',
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Metals, Non-Metals and Metallurgy',
    description: 'Explore reactivity series, ionic compound formation (electron transfer, lattice properties), metallurgy extraction (roasting, calcination, thermite), and refining.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [3],
    tags: ['metals', 'non-metals', 'reactivity series', 'ionic bond', 'lattice energy', 'metallurgy', 'minerals', 'ores', 'roasting', 'calcination', 'electrolytic refining', 'corrosion'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Arrange elements in the Reactivity Series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > [H] > Cu > Hg > Ag > Au',
      'Explain ionic bond formation via electron transfer (e.g., NaCl, MgCl₂) and explain properties of ionic compounds (high melting points, brittleness, electrical conductivity in molten/aqueous state)',
      'Describe metallurgical extraction stages: Ore enrichment, Roasting (sulfide ores in excess air), Calcination (carbonate ores in limited air), and chemical reduction',
      'Describe Electrolytic Refining of impure copper using copper sulphate electrolyte',
    ],
    overview:
      'Metals have electropositive character, donating valence electrons to non-metals to form stable crystalline ionic compounds with high melting points. In metallurgy, naturally occurring mineral ores are extracted through concentration, calcination/roasting, thermal/electrochemical reduction, and electrolytic refining to yield pure commercial metals.',
    keyConcepts: [
      { term: 'Reactivity Series', detail: 'The vertical arrangement of metals in decreasing order of their chemical reactivity.' },
      { term: 'Ionic Bond', detail: 'Electrostatic force of attraction holding oppositely charged cations and anions formed by complete electron transfer.' },
      { term: 'Roasting', detail: 'Heating sulfide ores strongly in the presence of excess air to convert them into metal oxides (e.g., 2ZnS + 3O₂ → 2ZnO + 2SO₂).' },
      { term: 'Calcination', detail: 'Heating carbonate ores strongly in limited or absent air to expel carbon dioxide (e.g., ZnCO₃ ──(Heat)──> ZnO + CO₂).' },
      { term: 'Electrolytic Refining', detail: 'Purification of impure metal anode by dissolving into electrolyte and depositing pure metal onto cathode.' },
    ],
    importantPoints: [
      'Ionic compounds conduct electricity when molten or dissolved in water (free mobile ions), but NOT in the solid state.',
      'Highly reactive metals (K, Na, Ca, Mg, Al) are extracted by electrolytic reduction of their molten chlorides/oxides.',
      'Moderately reactive metals (Zn, Fe, Pb) are reduced from oxides using carbon (coke) reduction in blast furnaces.',
      'Anodizing is an electrochemical process that thickens the natural protective aluminum oxide layer on aluminum articles.',
    ],
    formulas: [
      {
        name: 'Ionic Magnesium Chloride Formation',
        expression: 'Mg (2,8,2) + 2 Cl (2,8,7) → Mg²⁺ [2,8] + 2 Cl⁻ [2,8,8] → MgCl₂',
        description: 'Complete electron transfer forming stable octets.',
      },
      {
        name: 'Roasting Reaction',
        expression: '2ZnS (Zinc Blende) + 3O₂ ──(Heat)──> 2ZnO + 2SO₂↑',
        description: 'Oxidation of sulfide ore.',
      },
    ],
    variables: [
      { symbol: 'T_m', name: 'Melting Point', unit: '°C', description: 'Ionic compounds have very high T_m (NaCl = 801 °C).' },
    ],
    examples: [
      {
        title: 'Electrolytic Refining of Copper',
        scenario: 'Explain the setup for refining blister copper containing impurities like gold, silver, and iron.',
        steps: ['Anode (+): Thick slab of impure blister copper', 'Cathode (−): Thin sheet of pure refined copper', 'Electrolyte: Acidified copper sulphate solution (CuSO₄ + H₂SO₄)', 'Current dissolves Cu from anode (Cu → Cu²⁺ + 2e⁻) and deposits pure Cu onto cathode', 'Precious insoluble impurities settle below anode as valuable Anode Mud (gold, silver)'],
        answer: 'Pure copper deposits on the cathode; precious metals form anode mud.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do ionic compounds have high melting and boiling points?',
        hint: 'Consider the strength of inter-ionic forces holding the crystal lattice together.',
        answer: 'Due to strong electrostatic forces of attraction between oppositely charged ions requiring immense thermal energy to break.',
      },
    ],
    applications: [
      { icon: '🏗️', title: 'Blast Furnace Steel Production', description: 'Extracts metallic iron from hematite ore (Fe₂O₃) using carbon monoxide reduction at 1500 °C.' },
      { icon: '🥫', title: 'Tin Plating of Food Cans', description: 'Electroplates non-toxic tin onto steel cans to prevent acidic food corrosion.' },
    ],
    commonMistakes: [
      { wrong: 'Calcination and roasting are identical processes that both require blowing excess oxygen gas.', right: 'Roasting is for SULFIDE ores in EXCESS air; Calcination is for CARBONATE ores in LIMITED/NO air!' },
    ],
    didYouKnow: 'Anode mud collected from commercial copper refining tanks contains enough precious recovered gold and platinum to pay for the entire electrical operating costs of the refinery!',
    keyTakeaway: 'Reactivity determines extraction metallurgy; electron transfer creates ionic lattices with high melting points.',
  },
  {
    id: 'c10-chem-carbon-and-compounds',
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Carbon and its Compounds & Functional Groups',
    description: 'Master covalent bonding, catenation, tetravalency, allotropes (diamond, graphite, fullerenes), homologous series, IUPAC nomenclature, combustion, esterification, and soaps.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [4],
    tags: ['carbon', 'covalent bond', 'allotropes', 'catenation', 'tetravalency', 'homologous series', 'hydrocarbons', 'functional groups', 'esterification', 'saponification', 'micelles', 'soaps'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Explain why carbon forms covalent bonds rather than C⁴⁺ or C⁴⁻ ions, and understand catenation and tetravalency',
      'Compare carbon allotropes: Diamond (tetrahedral sp³, hardest natural substance) and Graphite (hexagonal sheets with delocalized electrons, conductor)',
      'Identify saturated (alkanes) and unsaturated (alkenes, alkynes) hydrocarbons and homologous series (CH₂ increment)',
      'Recognize functional groups (alcohol −OH, aldehyde −CHO, ketone >C=O, carboxylic acid −COOH) and IUPAC naming',
      'Explain chemical reactions of ethanol and ethanoic acid (Esterification) and the cleansing action of soaps (micelles)',
    ],
    overview:
      'Carbon is unique in its ability to form millions of organic compounds due to its tetravalency (valency 4) and remarkable catenation (self-linking covalent chains). Carbon allotropes range from ultra-hard insulating diamond to slippery conductive graphite. Functional groups confer distinct chemical properties to organic molecules.',
    keyConcepts: [
      { term: 'Catenation', detail: 'The unique ability of carbon atoms to form strong covalent bonds with other carbon atoms, creating long linear, branched, or cyclic molecular chains.' },
      { term: 'Tetravalency', detail: 'Having four valence electrons, carbon shares four electron pairs to achieve a stable octet noble gas configuration.' },
      { term: 'Homologous Series', detail: 'A series of organic compounds having the same functional group and similar chemical properties where successive members differ by −CH₂− (14 u).' },
      { term: 'Esterification', detail: 'The reaction between a carboxylic acid and an alcohol in the presence of an acid catalyst to produce a sweet-smelling ester (used in perfumes): CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O.' },
      { term: 'Soap Micelle', detail: 'A spherical aggregate formed in water by soap molecules with hydrophobic hydrocarbon tails facing inward and hydrophilic ionic heads facing outward.' },
    ],
    importantPoints: [
      'Graphite conducts electricity because each carbon is bonded to only 3 others, leaving one delocalized free valence electron per atom.',
      'Saturated hydrocarbons (alkanes) undergo substitution reactions with chlorine in sunlight; unsaturated hydrocarbons undergo addition reactions with hydrogen (catalytic hydrogenation of vegetable oils).',
      'Saponification is the alkaline hydrolysis of vegetable oil esters with NaOH to produce soap and glycerol.',
      'Detergents are ammonium or sulfonate salts that do not form insoluble scum in hard water (unlike soaps).',
    ],
    formulas: [
      {
        name: 'General Alkane / Alkene / Alkyne Formulae',
        expression: 'Alkanes: CₙH₂ₙ₊₂  |  Alkenes: CₙH₂ₙ  |  Alkynes: CₙH₂ₙ₋₂',
        description: 'Hydrocarbon homologous series general formulae.',
      },
      {
        name: 'Esterification Reaction',
        expression: 'CH₃COOH (Ethanoic Acid) + C₂H₅OH (Ethanol) ──(Conc. H₂SO₄)──> CH₃COOC₂H₅ (Ethyl Ethanoate) + H₂O',
        description: 'Sweet-smelling ester synthesis.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Carbon Count', unit: 'integer', description: 'Number of carbon atoms in hydrocarbon.' },
    ],
    examples: [
      {
        title: 'Cleansing Action of Soap (Micelle Formation)',
        scenario: 'Explain how soap removes oily grease stains from clothes in water.',
        steps: ['Soap molecules (e.g., sodium stearate) have a hydrophobic hydrocarbon tail and a hydrophilic ionic head (COO⁻Na⁺)', 'In water with oily dirt, hydrophobic tails dissolve into the oil droplet while hydrophilic heads face the surrounding water', 'Forms spherical emulsion clusters called micelles', 'Rinsing with water washes away the suspended oil-trapped micelles easily'],
        answer: 'Micelles trap oily dirt inside their hydrophobic core and wash away in water.',
      },
    ],
    practiceQuestions: [
      {
        question: 'How can you distinguish experimentally between Ethanol and Ethanoic acid?',
        hint: 'Think about reacting with sodium hydrogen carbonate (baking soda).',
        answer: 'Add NaHCO₃: Ethanoic acid produces vigorous effervescence of CO₂ gas (which turns lime water milky); Ethanol shows no reaction.',
      },
    ],
    applications: [
      { icon: '🍬', title: 'Flavorings & Fragrance Esters', description: 'Synthetic esters replicate natural fruit aromas (banana, pineapple, strawberry) for food flavorings.' },
      { icon: '🧈', title: 'Hydrogenation of Vegetable Oil', description: 'Nickel catalyst adds hydrogen to unsaturated liquid vegetable oils to produce semi-solid vegetable ghee (vanaspati).' },
    ],
    commonMistakes: [
      { wrong: 'Soaps clean effectively in hard water containing dissolved calcium and magnesium salts.', right: 'Soaps react with Ca²⁺ and Mg²⁺ in hard water to form sticky insoluble white curds (scum); synthetic detergents are needed for hard water!' },
    ],
    didYouKnow: 'Buckminsterfullerene (C₆₀) is an allotrope of carbon named after architect Buckminster Fuller because its 60 carbon atoms form a soccer-ball cage resembling geodesic domes!',
    keyTakeaway: 'Carbon’s tetravalency and catenation create vast organic compounds categorized into homologous series and functional groups.',
  },
  {
    id: 'c10-chem-periodic-classification-properties',
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Periodic Classification of Elements',
    description: 'Study Dobereiner’s Triads, Newlands’ Octaves, Mendeleev’s Periodic Table, Modern Periodic Law (Moseley), and periodic property trends.',
    estimatedTime: 20,
    conceptId: 'mole',
    ncertChapters: [5],
    tags: ['periodic table', 'dobereiner', 'newlands', 'mendeleev', 'modern periodic law', 'atomic radius', 'valency', 'metallic character', 'electronegativity'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Trace historical classification: Dobereiner’s Triads, Newlands’ Law of Octaves, and Mendeleev’s Periodic Table',
      'State the Modern Periodic Law (Henry Moseley, 1913): Physical and chemical properties of elements are periodic functions of their Atomic Numbers (Z)',
      'Explain the layout of the Modern Periodic Table: 18 vertical Groups and 7 horizontal Periods',
      'Analyze periodic trends across periods (left to right) and down groups (top to bottom): Valency, Atomic Radius, Metallic / Non-metallic Character, and Electronegativity',
    ],
    overview:
      'The Modern Periodic Table organizes all 118 known chemical elements by increasing atomic number (Z). The electronic configuration of elements dictates their vertical Group (same valence electrons, similar chemical reactivity) and horizontal Period (same number of electron shells), yielding clear predictable periodic trends.',
    keyConcepts: [
      { term: 'Mendeleev’s Periodic Law', detail: 'Properties of elements are periodic functions of their atomic masses (predicted undiscovered elements: Eka-boron, Eka-aluminum, Eka-silicon).' },
      { term: 'Modern Periodic Law', detail: 'Properties of elements are periodic functions of their atomic numbers Z (Henry Moseley).' },
      { term: 'Groups and Periods', detail: '18 vertical columns (Groups) sharing valence configurations and 7 horizontal rows (Periods) sharing shell counts.' },
      { term: 'Atomic Radius Trend', detail: 'Decreases across a period (increasing nuclear charge pulls electrons tighter); increases down a group (new electron shells added).' },
      { term: 'Metallic Character', detail: 'Tendency to lose electrons (electropositivity): decreases across a period, increases down a group.' },
    ],
    importantPoints: [
      'Mendeleev left gaps in his 1869 table that accurately predicted the atomic masses and properties of Scandium, Gallium, and Germanium before their discovery.',
      'Valency first increases from 1 to 4 and then decreases to 0 across Period 2 and Period 3.',
      'Fluorine (F) is the most electronegative and chemically reactive non-metal; Francium/Cesium are the most electropositive metals.',
      'Noble gases (Group 18: He, Ne, Ar, Kr, Xe, Rn) have complete outer valence octets, making them unreactive.',
    ],
    formulas: [
      {
        name: 'Dobereiner’s Triad Rule',
        expression: 'Atomic Mass of Middle Element ≈ [Mass(1st) + Mass(3rd)] ÷ 2',
        description: 'Arithmetic mean of triad end members (e.g., Li=7, Na=23, K=39).',
      },
    ],
    variables: [
      { symbol: 'Z', name: 'Atomic Number', unit: 'integer', description: 'Fundamental basis of modern periodic classification.' },
      { symbol: 'r_atom', name: 'Atomic Radius', unit: 'picometres (pm)', description: '1 pm = 10⁻¹² m.' },
    ],
    examples: [
      {
        title: 'Explaining Atomic Size Trend Across Period 3',
        scenario: 'Explain why atomic radius decreases steadily from Sodium (Na: 186 pm) to Chlorine (Cl: 99 pm) in Period 3.',
        steps: ['Electrons are added to the exact same third shell (M-shell) across the period', 'Simultaneously, nuclear charge increases from +11 in Na to +17 in Cl', 'Stronger positive nuclear pull draws valence electrons closer to nucleus, shrinking atomic radius'],
        answer: 'Increased effective nuclear charge pulls electron shells closer inward.',
      },
    ],
    practiceQuestions: [
      {
        question: 'An element X has atomic number 17. Identify its Group, Period, Valency, and whether it is a metal or non-metal.',
        hint: 'Write electronic configuration: Z = 17 is 2, 8, 7.',
        answer: 'Group 17 (Halogens), Period 3, Valency = 1 (8 − 7), Non-metal (Chlorine).',
      },
    ],
    applications: [
      { icon: '🧪', title: 'Predictive Material Synthesis', description: 'Materials scientists use periodic group trends to substitute rare elements (e.g., gallium replacing silicon in high-speed semiconductors).' },
      { icon: '🔋', title: 'Lithium-Ion Battery Chemistry', description: 'Lithium (Group 1) has the lowest atomic weight and highest oxidation potential, maximizing battery energy density.' },
    ],
    commonMistakes: [
      { wrong: 'Mendeleev arranged elements by atomic number.', right: 'Mendeleev used ATOMIC MASS; it was Henry Moseley in 1913 who proved that ATOMIC NUMBER is the fundamental periodic property!' },
    ],
    didYouKnow: 'Element 101 was officially named Mendelevium (Md) in honor of Dmitri Mendeleev, the father of the periodic table!',
    keyTakeaway: 'The Modern Periodic Table organizes elements by atomic number, revealing periodic trends in atomic size, valency, and reactivity.',
  },

  /* ========================================================================= */
  /* CLASS 10 - BIOLOGY (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c10-bio-life-processes-nutrition-photosynthesis',
    classId: 'class-10',
    subjectId: 'biology',
    title: 'Life Processes: Nutrition and Photosynthesis',
    description: 'Study autotrophic nutrition, light/dark reactions of photosynthesis, human digestive system, digestive enzymes, and dental caries.',
    estimatedTime: 22,
    conceptId: 'photosynthesis',
    ncertChapters: [6],
    tags: ['life processes', 'nutrition', 'photosynthesis', 'chloroplast', 'stomata', 'guard cells', 'human digestion', 'pepsin', 'trypsin', 'bile', 'villi'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Describe the 3 core events of photosynthesis: Light absorption by chlorophyll, conversion to chemical energy and water photolysis, and CO₂ reduction to carbohydrates',
      'Explain the opening and closing mechanism of stomatal pores regulated by turgor pressure in guard cells',
      'Trace human digestion: salivary amylase (mouth), pepsin & HCl (stomach), bile emulsification (liver), trypsin & lipase (pancreas), intestinal peptidases',
      'Explain nutrient absorption via intestinal villi and microvilli into mesenteric blood capillaries and lacteals',
    ],
    overview:
      'Life processes are vital maintenance functions performed by living organisms to sustain life. Nutrition provides energy and raw materials. Green plants utilize autotrophic photosynthesis inside chloroplast thylakoids, while humans employ holozoic heterotrophic digestion in an elaborate alimentary canal equipped with specialized digestive enzymes.',
    keyConcepts: [
      { term: 'Autotrophic Nutrition', detail: 'Organisms synthesize inorganic CO₂ and H₂O into organic glucose using trapped sunlight energy.' },
      { term: 'Photolysis of Water', detail: 'The light-dependent splitting of water molecules: 2H₂O → 4H⁺ + 4e⁻ + O₂ (liberating oxygen gas).' },
      { term: 'Emulsification', detail: 'Bile salts breaking large insoluble lipid globules into microscopic droplets to multiply lipase enzymatic surface area.' },
      { term: 'Pepsin & Trypsin', detail: 'Proteolytic enzymes: pepsin acts in acidic stomach medium (pH ~1.5–2); trypsin acts in alkaline small intestine (pH ~8).' },
      { term: 'Lacteals', detail: 'Lymphatic capillaries inside intestinal villi specialized for absorbing digested fatty acids and glycerol.' },
    ],
    importantPoints: [
      'Desert plants take up CO₂ at night (stomata open to prevent daytime water loss) and synthesize an intermediate acid acted upon by sunlight during daytime.',
      'Mucus secreted by stomach gastric glands protects the delicate inner stomach lining from being eroded by concentrated hydrochloric acid.',
      'The length of the small intestine is longer in herbivores (to digest tough cellulose) and shorter in carnivores (meat digests easily).',
      'Dental caries (tooth decay) is caused by bacterial plaque fermenting sugars into acid that demineralizes protective enamel (calcium phosphate).',
    ],
    formulas: [
      {
        name: 'Photosynthesis Summary Equation',
        expression: '6CO₂ + 12H₂O ──(Sunlight / Chlorophyll)──> C₆H₁₂O₆ + 6O₂ + 6H₂O',
        description: 'Complete biochemical synthesis of glucose.',
      },
    ],
    variables: [
      { symbol: 'C₆H₁₂O₆', name: 'Glucose', unit: 'carbohydrate', description: 'Primary energy carbohydrate synthesized.' },
    ],
    examples: [
      {
        title: 'Role of Hydrochloric Acid in Stomach',
        scenario: 'What are the two vital functions performed by gastric HCl in human digestion?',
        steps: ['1. Kills ingested pathogenic bacteria and foodborne microbes', '2. Creates an acidic pH (~1.8) necessary to activate inactive pepsinogen into active protein-digesting pepsin enzyme'],
        answer: 'Kills pathogens and activates the enzyme pepsin.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are intestinal villi richly supplied with blood capillaries and lymphatic lacteals?',
        hint: 'What happens to digested amino acids, glucose, and fats?',
        answer: 'To absorb digested water-soluble nutrients directly into bloodstream capillaries, and fatty acids into lymphatic lacteals.',
      },
    ],
    applications: [
      { icon: '💊', title: 'Enzyme Replacement Therapy', description: 'Prescribes synthetic pancreatic lipase and protease capsules for patients with cystic fibrosis or chronic pancreatitis.' },
      { icon: '🌿', title: 'Greenhouse CO₂ Enrichment', description: 'Commercial greenhouse growers pump CO₂ gas to accelerate photosynthetic crop biomass accumulation.' },
    ],
    commonMistakes: [
      { wrong: 'Bile contains powerful digestive enzymes that chemically digest carbohydrates.', right: 'Bile contains ZERO digestive enzymes; it contains bile salts that mechanically emulsify fat globules and neutralize stomach acid!' },
    ],
    didYouKnow: 'The human liver is our largest internal organ, performing over 500 vital metabolic functions simultaneously including bile synthesis, glycogen storage, and toxin filtering!',
    keyTakeaway: 'Autotrophic photosynthesis synthesizes glucose from solar energy, while human digestion breaks food into absorbable nutrients via enzymes.',
  },
  {
    id: 'c10-bio-life-processes-respiration-circulation',
    classId: 'class-10',
    subjectId: 'biology',
    title: 'Life Processes: Respiration, Circulation and Excretion',
    description: 'Explore glucose breakdown pathways (mitochondria vs cytoplasm), human double circulation, blood pressure, lymph, and kidney nephron filtration.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [6],
    tags: ['respiration', 'glycolysis', 'krebs cycle', 'double circulation', 'heart', 'systole', 'diastole', 'blood pressure', 'lymph', 'nephron', 'dialysis', 'excretion'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Compare 3 glucose breakdown pathways: aerobic (mitochondria), anaerobic fermentation (yeast), and anaerobic muscle fatigue (lactic acid)',
      'Trace human pulmonary and systemic Double Circulation through the 4 heart chambers, valves, aorta, and vena cava',
      'Explain arterial blood pressure measurement using a Sphygmomanometer (120/80 mmHg systolic/diastolic)',
      'Describe urine formation in the human Kidney Nephron: Ultrafiltration, Selective Reabsorption (glucose, amino acids, water), and Tubular Secretion',
    ],
    overview:
      'Cellular respiration breaks down glucose via cytosolic glycolysis and mitochondrial oxidation to produce ATP. The 4-chambered human heart maintains double circulation, preventing mixing of oxygenated and deoxygenated blood. Kidneys filter metabolic nitrogenous wastes (urea) through millions of microscopic nephron filtration units.',
    keyConcepts: [
      { term: 'Glycolysis', detail: 'The universal cytoplasmic breakdown of 6-carbon glucose into 3-carbon pyruvate molecules yielding 2 ATP.' },
      { term: 'Double Circulation', detail: 'Blood passes through the human heart twice in one complete circuit: Pulmonary circulation (to lungs) and Systemic circulation (to body).' },
      { term: 'Sphygmomanometer', detail: 'A medical device measuring systolic blood pressure (~120 mmHg) and diastolic blood pressure (~80 mmHg).' },
      { term: 'Nephron', detail: 'The microscopic structural and functional filtration unit of the kidney consisting of Bowman’s capsule, glomerulus, and renal tubule.' },
      { term: 'Hemodialysis', detail: 'Artificial kidney filtration using semi-permeable cellulose tubes to remove toxic urea from blood in kidney failure patients.' },
    ],
    importantPoints: [
      'Separation of right and left sides of the heart allows a highly efficient supply of oxygen necessary for warm-blooded mammals to maintain constant body temperature.',
      'Alveoli in human lungs provide a massive surface area (~80 m²) for rapid oxygen-carbon dioxide gas diffusion.',
      'Initial glomerular filtrate volume in kidneys is ~180 Litres per day, but 99% is selectively reabsorbed, producing only 1 to 2 Litres of concentrated urine daily.',
      'Lymph (tissue fluid) is colorless blood plasma lacking RBCs that drains excess interstitial fluid and transports digested fats.',
    ],
    formulas: [
      {
        name: 'Aerobic Glucose Oxidation',
        expression: 'Glucose (6C) ──(Cytoplasm)──> Pyruvate (3C) ──(Mitochondria + O₂)──> 6CO₂ + 6H₂O + 38 ATP',
        description: 'Complete cellular energy release.',
      },
    ],
    variables: [
      { symbol: 'BP', name: 'Blood Pressure', unit: 'mmHg', description: 'Normal resting adult: 120/80 mmHg.' },
    ],
    examples: [
      {
        title: 'Trace of a Drop of Blood in Double Circulation',
        scenario: 'Trace the path of a deoxygenated blood drop from body tissues back to the tissues as oxygenated blood.',
        steps: ['Vena Cava → Right Atrium → Right Ventricle', 'Pulmonary Artery → Lungs (Oxygenation) → Pulmonary Vein', 'Left Atrium → Left Ventricle → Aorta → Body Tissues'],
        answer: 'Right heart → Lungs → Left heart → Systemic body tissues.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do walls of ventricles have much thicker muscular myocardium than atria?',
        hint: 'Where do ventricles have to pump blood compared to atria?',
        answer: 'Atria pump blood only into adjacent ventricles, while ventricles must generate high pressure to pump blood to lungs and distant body organs.',
      },
    ],
    applications: [
      { icon: '🩺', title: 'Hemodialysis Artificial Kidney', description: 'Life-saving dialysis machines filter toxic urea and balance electrolyte ions for patients with renal failure.' },
      { icon: '🫀', title: 'Echocardiography & ECG', description: 'Monitors cardiac electrical conduction signals and valvular blood flow dynamics.' },
    ],
    commonMistakes: [
      { wrong: 'Urine is formed purely as a simple direct drain without any nutrient reabsorption.', right: 'Nearly 99% of initial glomerular filtrate (all glucose, amino acids, essential salts, water) is SELECTIVELY REABSORBED back into blood capillaries!' },
    ],
    didYouKnow: 'Your two kidneys filter your entire blood volume of 5 litres more than 36 times every single day, processing over 180 litres of fluid!',
    keyTakeaway: 'Respiration generates ATP; double circulation efficiently delivers oxygen; kidney nephrons filter metabolic wastes to maintain homeostasis.',
  },
  {
    id: 'c10-bio-control-and-coordination',
    classId: 'class-10',
    subjectId: 'biology',
    title: 'Control and Coordination: Nervous & Endocrine Systems',
    description: 'Explore neurons, neuromuscular junctions, reflex arcs, human brain anatomy (forebrain, midbrain, hindbrain), plant tropisms, and endocrine hormones.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [7],
    tags: ['control coordination', 'neuron', 'synapse', 'reflex arc', 'brain', 'cerebrum', 'cerebellum', 'medulla', 'plant hormones', 'auxin', 'gibberellin', 'tropism', 'insulin', 'thyroxine'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Describe the structure of a neuron and transmission of electrochemical impulses across synaptic clefts via neurotransmitters',
      'Trace a Reflex Arc: Receptor → Sensory Neuron → Spinal Cord Relay → Motor Neuron → Effector Muscle',
      'Identify human brain divisions: Forebrain (cerebrum: thinking/memory), Midbrain, and Hindbrain (cerebellum: balance; medulla: involuntary vitals)',
      'Explain plant directional growth movements (Phototropism, Geotropism, Hydrotropism, Thigmotropism) regulated by Auxins',
      'Identify endocrine glands and hormones: Pituitary (Growth Hormone), Thyroid (Thyroxine/Iodine), Pancreas (Insulin/Diabetes), and Adrenal (Adrenaline)',
    ],
    overview:
      'Multicellular organisms coordinate bodily responses through two complementary systems: the rapid electrical Nervous System (brain, spinal cord, nerves) and the sustained chemical Endocrine System (hormones secreted into bloodstream). Plants coordinate growth using phytohormones (Auxin, Gibberellin, Cytokinin, Abscisic acid).',
    keyConcepts: [
      { term: 'Synapse', detail: 'The microscopic gap between the axon terminal of one neuron and the dendrite of the next across which neurotransmitters diffuse.' },
      { term: 'Reflex Action', detail: 'An automatic, extremely rapid, involuntary response to a sensory stimulus coordinated directly by the spinal cord without conscious brain delay.' },
      { term: 'Cerebrum', detail: 'The largest forebrain region responsible for voluntary actions, sensory perception, intelligence, conscious thought, and memory.' },
      { term: 'Cerebellum', detail: 'Hindbrain structure responsible for precision voluntary muscle coordination, posture, and body balance.' },
      { term: 'Auxin', detail: 'A plant hormone synthesized at shoot tips that diffuses to shaded sides, stimulating cell elongation toward light (Phototropism).' },
    ],
    importantPoints: [
      'Iodine is essential in diet for the thyroid gland to synthesize thyroxine hormone; iodine deficiency causes goitre (swollen neck).',
      'Insulin hormone secreted by the pancreas regulates blood glucose levels; deficiency causes Diabetes Mellitus.',
      'Adrenaline (the "fight or flight" hormone) increases heartbeat, breathing rate, and blood flow to muscles during emergencies.',
      'Abscisic Acid (ABA) is a plant growth inhibitor that promotes leaf wilting and seed dormancy during drought.',
    ],
    formulas: [
      {
        name: 'Reflex Arc Path',
        expression: 'Stimulus → Receptor → Sensory Neuron → Spinal Relay → Motor Neuron → Effector (Muscle)',
        description: 'Rapid protective neural circuit.',
      },
    ],
    variables: [
      { symbol: 'mg/dL', name: 'Blood Glucose Concentration', unit: 'mg/dL', description: 'Normal fasting blood sugar: 70–100 mg/dL.' },
    ],
    examples: [
      {
        title: 'Mechanism of Phototropism in Plants',
        scenario: 'Explain why the stem tip of a potted plant bends toward a sunny window.',
        steps: ['Sunlight illuminates one side of the growing shoot tip', 'Plant hormone Auxin synthesizes at the tip and diffuses to the shaded side', 'Higher auxin concentration on the shaded side causes cells there to elongate faster than on the illuminated side', 'Unequal growth bends the shoot tip toward the light source'],
        answer: 'Auxin accumulation on the shaded side causes asymmetric cell elongation, bending the stem toward light.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why is a reflex action routed through the spinal cord rather than waiting for conscious brain decision?',
        hint: 'Think about emergency survival time.',
        answer: 'Spinal reflex arcs operate in milliseconds to instantly withdraw limbs from extreme heat or pain, protecting tissues from severe damage before conscious brain processing.',
      },
    ],
    applications: [
      { icon: '💉', title: 'Insulin Injections for Type 1 Diabetes', description: 'Recombinant human insulin maintains glycemic control in diabetic patients lacking pancreatic beta cells.' },
      { icon: '🌾', title: 'Agricultural Phytohormones', description: 'Synthetic auxins and gibberellins induce seedless fruit development (parthenocarpy) in grapes and tomatoes.' },
    ],
    commonMistakes: [
      { wrong: 'Plant shoot bending toward light is caused by the light side growing faster.', right: 'The SHADED side grows faster due to auxin accumulation, pushing the stem curve toward the light!' },
    ],
    didYouKnow: 'Electrochemical nerve impulses travel along human myelinated nerve axons at speeds up to 120 metres per second (over 430 km/h)!',
    keyTakeaway: 'Nervous and endocrine systems coordinate body functions; auxins and plant hormones drive tropisms and developmental responses.',
  },
  {
    id: 'c10-bio-how-do-organisms-reproduce',
    classId: 'class-10',
    subjectId: 'biology',
    title: 'How Do Organisms Reproduce?: Plants and Humans',
    description: 'Explore asexual reproduction, sexual reproduction in flowering plants, human male/female reproductive systems, menstrual cycle, and contraception.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [8],
    tags: ['reproduction', 'dna copying', 'pollination', 'fertilization', 'embryo', 'flower parts', 'testes', 'ovaries', 'menstrual cycle', 'contraception', 'stds'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain the significance of DNA replication and natural variations in creating biological evolutionary diversity',
      'Describe sexual reproduction in angiosperm flowers: Double fertilization, seed and fruit formation',
      'Identify human male reproductive organs (testes, vas deferens, prostate, seminal vesicles) and female organs (ovaries, fallopian tubes/oviducts, uterus)',
      'Explain the female Menstrual Cycle, fertilization in the fallopian tube, implantation, and placenta nutrition',
      'Evaluate contraceptive methods: Barrier (condoms), Chemical (oral pills), IUDs (Copper-T), and Surgical (Vasectomy/Tubectomy)',
    ],
    overview:
      'Reproduction creates new individuals of a species, ensuring evolutionary continuity. In flowering plants, pollen tube growth delivers sperm nuclei for double fertilization forming a zygote and triploid endosperm. In humans, internal fertilization occurs in the oviduct, and the developing embryo is nourished via the placenta.',
    keyConcepts: [
      { term: 'DNA Copying', detail: 'The biochemical replication of genetic DNA during cell division, where slight biochemical inaccuracies introduce evolutionary variations.' },
      { term: 'Double Fertilization', detail: 'A unique angiosperm process where one male gamete fertilizes the egg (forming 2n zygote) and the second fuses with polar nuclei (forming 3n endosperm).' },
      { term: 'Placenta', detail: 'A specialized disc-like vascular organ embedded in the uterine wall providing glucose, oxygen, and waste exchange between mother and fetus.' },
      { term: 'Menstruation', detail: 'The monthly shedding of the thickened blood-rich uterine lining when fertilization does not take place (~28 day cycle).' },
      { term: 'Contraception', detail: 'Techniques preventing unwanted pregnancy and transmission of Sexually Transmitted Diseases (STDs like HIV/AIDS, Gonorrhea, Syphilis).' },
    ],
    importantPoints: [
      'Testes are located outside the abdominal cavity inside the scrotum because sperm formation requires a temperature 2–2.5 °C lower than normal body temperature.',
      'Fertilization takes place in the ampulla of the fallopian tube (oviduct).',
      'The surgical blocking of the vas deferens in males is called Vasectomy; blocking of fallopian tubes in females is called Tubectomy.',
      'Barrier methods (condoms) are the only contraceptives that simultaneously prevent pregnancy AND protect against STDs.',
    ],
    formulas: [
      {
        name: 'Double Fertilization Events',
        expression: 'Syngamy (Male Gamete + Egg → 2n Zygote) + Triple Fusion (Male Gamete + 2 Polar Nuclei → 3n Endosperm)',
        description: 'Flowering plant fertilization.',
      },
    ],
    variables: [
      { symbol: '2n', name: 'Diploid Zygote', unit: 'chromosomes', description: '46 chromosomes in humans.' },
      { symbol: 'n', name: 'Haploid Gamete', unit: 'chromosomes', description: '23 chromosomes in sperm/egg.' },
    ],
    examples: [
      {
        title: 'Function of the Placenta in Fetal Development',
        scenario: 'Explain how a developing human embryo receives nutrition and excretes wastes inside the mother’s womb.',
        steps: ['Placenta embeds into uterine wall with villi extending into maternal blood spaces', 'Provides a massive surface area for diffusion of glucose and oxygen from mother to embryo', 'Embryo’s metabolic waste products (urea, CO₂) diffuse across placenta into maternal blood for excretion'],
        answer: 'Placenta provides nutrient/gas diffusion and eliminates fetal wastes.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What happens to the unfertilized egg and the thickened uterine lining if fertilization does not occur?',
        hint: 'Think about the menstrual cycle.',
        answer: 'The thickened blood-vessel-rich uterine lining breaks down and is discharged through the vagina along with the degenerated egg as menstrual flow.',
      },
    ],
    applications: [
      { icon: '🏥', title: 'Prenatal Ultrasound & Care', description: 'Monitors fetal growth, placental health, and amniotic fluid volume throughout pregnancy.' },
      { icon: '🛡️', title: 'Public Reproductive Health Programs', description: 'Promotes contraceptive awareness, maternal healthcare, and prevention of STDs.' },
    ],
    commonMistakes: [
      { wrong: 'Fertilization and embryo development occur inside the ovary.', right: 'Fertilization occurs in the FALLOPIAN TUBE (oviduct); the fertilized zygote then travels to implant and develop inside the UTERUS (womb)!' },
    ],
    didYouKnow: 'The human placenta contains over 50 kilometres of microscopic blood capillaries packed into an organ weighing just 500 grams!',
    keyTakeaway: 'Reproduction transmits genetic DNA; flowering plants use double fertilization, and humans utilize internal fertilization and placenta support.',
  },
  {
    id: 'c10-bio-heredity-and-evolution',
    classId: 'class-10',
    subjectId: 'biology',
    title: 'Heredity and Evolution: Mendelian Genetics',
    description: 'Master Gregor Mendel’s pea experiments (Monohybrid & Dihybrid crosses), Laws of Inheritance (Dominance, Segregation, Independent Assortment), and sex determination.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [9],
    tags: ['heredity', 'mendel', 'monohybrid cross', 'dihybrid cross', 'alleles', 'dominant', 'recessive', 'phenotype', 'genotype', 'punnett square', 'sex determination'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain how inherited traits are transmitted from parents to offspring via gene alleles on chromosomes',
      'Analyze Mendel’s Monohybrid Cross (TT × tt) deriving the 3:1 phenotypic ratio and 1:2:1 genotypic ratio in F₂ generation',
      'Analyze Mendel’s Dihybrid Cross (RRYY × rryy) deriving the 9:3:3:1 independent assortment ratio in F₂ generation',
      'Explain the Law of Dominance, Law of Segregation (Purity of Gametes), and Law of Independent Assortment',
      'Diagram chromosomal sex determination in humans (50% XX female, 50% XY male determined solely by the father’s sperm)',
    ],
    overview:
      'Heredity is the transmission of genetically determined characteristics from parents to progeny. Gregor Johann Mendel, the Father of Genetics, uncovered the fundamental laws of inheritance through breeding experiments on garden peas (Pisum sativum), demonstrating that traits are inherited as discrete particulate units (genes/alleles).',
    keyConcepts: [
      { term: 'Gene / Allele', detail: 'A functional unit of DNA heredity located on chromosomes; alternative forms of a gene are called alleles (e.g., T for tall, t for dwarf).' },
      { term: 'Dominant Trait', detail: 'An allele that expresses its phenotypic trait even in the presence of an alternative recessive allele (e.g., TT or Tt produces tall plants).' },
      { term: 'Recessive Trait', detail: 'An allele that is expressed ONLY when present in homozygous double dose (e.g., tt produces dwarf plants).' },
      { term: 'Phenotype vs Genotype', detail: 'Phenotype is the observable physical appearance (e.g., Tall vs Dwarf); Genotype is the exact genetic makeup (e.g., TT, Tt, tt).' },
      { term: 'Law of Segregation', detail: 'During gamete formation, the two alleles of a gene pair segregate cleanly so that each gamete receives only one allele.' },
    ],
    importantPoints: [
      'Mendel chose garden pea (Pisum sativum) because it has distinct contrasting traits, a short life cycle, and can be easily cross-pollinated or self-pollinated.',
      'F₁ generation from TT × tt produces 100% heterozygous tall plants (Tt).',
      'Self-pollinating F₁ (Tt × Tt) gives F₂ generation: Phenotypic ratio = 3 Tall : 1 Dwarf; Genotypic ratio = 1 TT : 2 Tt : 1 tt.',
      'Mendel’s Dihybrid cross proves that traits for seed shape (Round/Wrinkled) and seed color (Yellow/Green) inherit completely independently of each other (9:3:3:1).',
    ],
    formulas: [
      {
        name: 'Monohybrid F₂ Ratios',
        expression: 'Phenotypic = 3 Dominant : 1 Recessive  |  Genotypic = 1 Homozygous Dominant (TT) : 2 Heterozygous (Tt) : 1 Homozygous Recessive (tt)',
        description: 'Standard Mendelian monohybrid cross ratios.',
      },
      {
        name: 'Dihybrid F₂ Ratio',
        expression: 'F₂ Phenotypic Ratio = 9 (R_Y_) : 3 (R_yy) : 3 (rrY_) : 1 (rryy)',
        description: 'Independent assortment dihybrid cross ratio.',
      },
    ],
    variables: [
      { symbol: 'T, t', name: 'Alleles for Plant Height', unit: 'gene locus', description: 'T = Tall (dominant), t = Dwarf (recessive).' },
      { symbol: 'R, r', name: 'Alleles for Seed Shape', unit: 'gene locus', description: 'R = Round (dominant), r = Wrinkled (recessive).' },
      { symbol: 'Y, y', name: 'Alleles for Seed Color', unit: 'gene locus', description: 'Y = Yellow (dominant), y = Green (recessive).' },
    ],
    examples: [
      {
        title: 'Mendel’s Monohybrid Cross (TT × tt)',
        scenario: 'Cross a pure-breeding tall pea plant (TT) with a pure-breeding dwarf plant (tt). Show F₁ and F₂ generations using a Punnett square.',
        steps: ['Gametes: Parent 1 produces T; Parent 2 produces t', 'F₁ Generation: All Tt (100% Tall phenotype)', 'Selfing F₁ (Tt × Tt): Gametes are T (50%) and t (50%)', 'Punnett Square: TT (25%), Tt (50%), tt (25%)', 'Phenotype: 3 Tall (TT, Tt, Tt) : 1 Dwarf (tt) (3:1 ratio)'],
        answer: 'F₁: 100% Tall; F₂: 3 Tall : 1 Dwarf (1 TT : 2 Tt : 1 tt).',
      },
    ],
    practiceQuestions: [
      {
        question: 'A cross between a red-flowered plant (RR) and white-flowered plant (rr) produces all red flowers in F₁. What percentage of F₂ will have white flowers upon self-pollination?',
        hint: 'Use standard monohybrid cross F₂ genotypic ratio (1 RR : 2 Rr : 1 rr).',
        answer: '25% (1/4th) will be white-flowered (rr).',
      },
    ],
    applications: [
      { icon: '🌾', title: 'Agricultural Crop Hybridization', description: 'Combines pest-resistance and high-yield alleles into elite commercial crop seed strains.' },
      { icon: '🧬', title: 'Clinical Genetic Counseling', description: 'Calculates Mendelian carrier recurrence risks for hereditary conditions like cystic fibrosis and thalassemia.' },
    ],
    commonMistakes: [
      { wrong: 'In the F₁ cross TT × tt, the dwarf trait is completely destroyed and lost forever.', right: 'The recessive "t" allele is NOT destroyed; it is merely masked by dominant "T" and reappears cleanly in 25% of F₂ offspring!' },
    ],
    didYouKnow: 'Gregor Mendel conducted his groundbreaking pea plant genetics experiments over 8 years (1856–1863) in the garden of St. Thomas’s Abbey in Brno, cultivating over 28,000 individual pea plants!',
    keyTakeaway: 'Mendel’s laws of dominance, segregation, and independent assortment explain how alleles determine inherited traits and genetic ratios.',
  },

  /* ========================================================================= */
  /* CLASS 10 - MATHEMATICS (5 Topics)                                         */
  /* ========================================================================= */
  {
    id: 'c10-math-real-numbers',
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Real Numbers: Fundamental Theorem of Arithmetic',
    description: 'Master Euclid’s Division Lemma, Fundamental Theorem of Arithmetic (prime factorisation), HCF & LCM relation, and proving irrationality of √2, √3, √5.',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [1],
    tags: ['real numbers', 'euclid division lemma', 'fundamental theorem of arithmetic', 'prime factorisation', 'hcf', 'lcm', 'irrationality proof', 'contradiction'],
    simulationId: 'lines-angles',
    learningObjectives: [
      'State Euclid’s Division Lemma: a = bq + r (0 ≤ r < b) and compute HCF of large integers',
      'State the Fundamental Theorem of Arithmetic: Every composite number can be uniquely expressed as a product of primes',
      'Calculate HCF and LCM using prime factorisation and verify: HCF(a, b) × LCM(a, b) = a × b',
      'Prove that numbers like √2, √3, √5, and (3 + 2√5) are irrational using the Method of Contradiction',
    ],
    overview:
      'The real number system ℝ forms the bedrock of arithmetic and algebra. The Fundamental Theorem of Arithmetic guarantees that every positive composite integer has a unique prime factorization. The method of proof by contradiction mathematically proves that roots of non-square integers (like √2, √5) are strictly irrational numbers.',
    keyConcepts: [
      { term: 'Euclid’s Division Lemma', detail: 'Given positive integers a and b, there exist unique integers q and r such that a = bq + r, where 0 ≤ r < b.' },
      { term: 'Fundamental Theorem of Arithmetic', detail: 'Every composite number can be factored uniquely as a product of prime powers, apart from the order of factors.' },
      { term: 'HCF & LCM Relation', detail: 'For any two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b.' },
      { term: 'Proof by Contradiction', detail: 'Assuming the opposite of what is to be proven (e.g., assuming √2 is rational as p/q) and logically deriving an impossible contradiction.' },
    ],
    importantPoints: [
      'HCF is the product of the smallest power of each common prime factor involved in the numbers.',
      'LCM is the product of the greatest power of each prime factor involved in the numbers.',
      'The decimal expansion of a rational number p/q terminates if and only if the prime factorization of q is of the form 2ⁿ · 5ᵐ (where n, m are non-negative integers).',
      'If a prime p divides a², then p divides a (where a is a positive integer).',
    ],
    formulas: [
      {
        name: 'HCF-LCM Product Formula',
        expression: 'HCF(a, b) × LCM(a, b) = a × b',
        description: 'Valid for any two positive integers a and b.',
        rearranged: ['LCM(a, b) = (a × b) ÷ HCF(a, b)', 'HCF(a, b) = (a × b) ÷ LCM(a, b)'],
      },
    ],
    variables: [
      { symbol: 'a, b', name: 'Positive Integers', unit: 'ℤ⁺', description: 'Numbers for factorisation.' },
    ],
    examples: [
      {
        title: 'Proving √5 is Irrational',
        scenario: 'Prove by contradiction that √5 is an irrational number.',
        steps: ['Assume the contrary: √5 is rational, so √5 = a/b where a, b are coprime integers (b ≠ 0)', 'Squaring both sides: 5 = a² / b² ⇒ a² = 5b²', 'Since 5 divides a², 5 must divide a (let a = 5c)', 'Substitute: (5c)² = 5b² ⇒ 25c² = 5b² ⇒ b² = 5c²', 'Since 5 divides b², 5 must divide b', 'Thus 5 is a common factor of both a and b, contradicting that a and b are coprime!', 'Hence our assumption was false: √5 is strictly irrational.'],
        answer: '√5 is proven irrational by contradiction.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Given that HCF(306, 657) = 9, find LCM(306, 657).',
        hint: 'Use LCM = (a × b) / HCF.',
        answer: '22,338  [(306 × 657) / 9 = 34 × 657 = 22,338]',
      },
    ],
    applications: [
      { icon: '🔐', title: 'RSA Public-Key Cryptography', description: 'Modern cybersecurity encryption protects credit cards by factoring massive 2048-bit composite numbers into two huge prime factors.' },
      { icon: '⚙️', title: 'Gear Train Teeth Synchronization', description: 'Engineers calculate the LCM of gear teeth counts to determine cyclic revolution synchronization.' },
    ],
    commonMistakes: [
      { wrong: 'The formula HCF(a,b,c) × LCM(a,b,c) = a × b × c holds true for THREE numbers.', right: 'HCF × LCM = a × b holds ONLY for TWO numbers, NOT for three or more numbers!' },
    ],
    didYouKnow: 'Carl Friedrich Gauss first rigorously proved the Fundamental Theorem of Arithmetic in his 1801 masterpiece "Disquisitiones Arithmeticae" at the age of 24!',
    keyTakeaway: 'The Fundamental Theorem of Arithmetic establishes unique prime factorisation; HCF × LCM = a × b and square roots of primes are irrational.',
  },
  {
    id: 'c10-math-polynomials',
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Polynomials: Zeros and Coefficients',
    description: 'Explore geometric parabolas of quadratic polynomials, relationship between zeros and coefficients (α+β = −b/a, αβ = c/a), and cubic polynomials.',
    estimatedTime: 20,
    conceptId: 'quadratic',
    ncertChapters: [2],
    tags: ['polynomials', 'quadratic', 'zeros', 'parabola', 'sum of zeros', 'product of zeros', 'alpha beta', 'coefficients', 'cubic polynomial'],
    simulationId: 'quadratic-explorer',
    learningObjectives: [
      'Interpret the geometric meaning of zeros of a polynomial as x-intercepts where the graph crosses the x-axis',
      'Derive and verify the relationship between zeros and coefficients of a quadratic polynomial ax² + bx + c: Sum (α + β = −b/a) and Product (α·β = c/a)',
      'Construct a quadratic polynomial given its sum and product of zeros: k[x² − (α+β)x + αβ]',
      'Analyze cubic polynomial relationships: α+β+γ = −b/a, αβ+βγ+γα = c/a, αβγ = −d/a',
    ],
    overview:
      'The zeros of a polynomial p(x) correspond geometrically to the x-coordinates of the points where its graph intersects the x-axis. A quadratic polynomial graph forms a U-shaped parabola. For any quadratic ax² + bx + c with zeros α and β, Vieta’s formulas link roots directly to algebraic coefficients.',
    keyConcepts: [
      { term: 'Quadratic Parabola', detail: 'The U-shaped graph of y = ax² + bx + c, opening upward if a > 0 and opening downward if a < 0.' },
      { term: 'Sum of Zeros (α + β)', detail: 'For ax² + bx + c, the sum of roots is α + β = −b / a = −(Coefficient of x) / (Coefficient of x²).' },
      { term: 'Product of Zeros (α·β)', detail: 'For ax² + bx + c, the product of roots is α·β = c / a = (Constant term) / (Coefficient of x²).' },
      { term: 'Quadratic from Zeros', detail: 'A quadratic with roots α and β is given by p(x) = k · [x² − (α + β)x + αβ] where k ≠ 0.' },
    ],
    importantPoints: [
      'A polynomial of degree n intersects the x-axis at most n times, having at most n real zeros.',
      'If the parabola does not touch or intersect the x-axis at all, the quadratic has zero real zeros (complex roots).',
      'For a cubic polynomial ax³ + bx² + cx + d: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.',
    ],
    formulas: [
      {
        name: 'Quadratic Zero-Coefficient Relations',
        expression: 'α + β = −b ÷ a  and  α × β = c ÷ a',
        description: 'Sum and product of quadratic roots.',
      },
      {
        name: 'Quadratic Construction Formula',
        expression: 'p(x) = x² − (Sum of Zeros)x + (Product of Zeros)',
        description: 'Constructs quadratic polynomial from given roots.',
      },
    ],
    variables: [
      { symbol: 'α, β', name: 'Zeros / Roots', unit: 'real numbers', description: 'Values where p(x) = 0.' },
      { symbol: 'a, b, c', name: 'Coefficients', unit: 'real numbers', description: 'ax² + bx + c (a ≠ 0).' },
    ],
    examples: [
      {
        title: 'Verifying Zeros and Coefficients',
        scenario: 'Find the zeros of the quadratic polynomial x² + 7x + 10 and verify the relationship with coefficients.',
        steps: ['Factorise: x² + 5x + 2x + 10 = (x + 5)(x + 2)', 'Zeros: α = −2, β = −5', 'Sum of zeros = (−2) + (−5) = −7; Formula: −b/a = −7/1 = −7 (Verified!)', 'Product of zeros = (−2) × (−5) = 10; Formula: c/a = 10/1 = 10 (Verified!)'],
        answer: 'Zeros are −2 and −5; relations verified.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find a quadratic polynomial whose sum and product of zeros are ¼ and −1 respectively.',
        hint: 'Use p(x) = k[x² − (Sum)x + (Product)].',
        answer: '4x² − x − 4  (with k = 4: 4[x² − ¼x − 1] = 4x² − x − 4)',
      },
    ],
    applications: [
      { icon: '🌉', title: 'Suspension Bridge Parabolic Cables', description: 'Golden Gate and bridge suspension cables follow quadratic parabolic polynomial curves under uniform deck loads.' },
      { icon: '📡', title: 'Satellite Parabolic Dish Antennas', description: 'Reflects incoming parallel radio signals to the parabolic focal point where the receiver horn is mounted.' },
    ],
    commonMistakes: [
      { wrong: 'Writing the sum of zeros as +b/a instead of −b/a.', right: 'Sum of zeros is ALWAYS negative: α + β = −b/a!' },
    ],
    didYouKnow: 'French mathematician François Viète first discovered the universal algebraic formulas linking the roots of a polynomial directly to its coefficients in 1591!',
    keyTakeaway: 'Quadratic roots α and β connect to coefficients via α+β = −b/a and αβ = c/a, forming parabolic curves.',
  },
  {
    id: 'c10-math-quadratic-equations',
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Quadratic Equations & The Quadratic Formula',
    description: 'Master standard form ax² + bx + c = 0, factorisation method, quadratic formula (Sridharacharya’s formula), and discriminant nature of roots (D > 0, D = 0, D < 0).',
    estimatedTime: 22,
    conceptId: 'quadratic',
    ncertChapters: [4],
    tags: ['quadratic equations', 'quadratic formula', 'discriminant', 'nature of roots', 'sridharacharya', 'factorisation', 'word problems', 'b2-4ac'],
    simulationId: 'quadratic-explorer',
    learningObjectives: [
      'Define standard quadratic equations: ax² + bx + c = 0 where a, b, c ∈ ℝ and a ≠ 0',
      'Solve quadratic equations by factorisation (splitting the middle term)',
      'Derive and apply the Quadratic Formula: x = [−b ± √(b² − 4ac)] / 2a (Sridharacharya’s Rule)',
      'Evaluate the Discriminant D = b² − 4ac to determine the nature of roots (two distinct real, two equal real, or no real roots)',
      'Model and solve multi-step real-world word problems (speed/distance, age, geometry, work-time)',
    ],
    overview:
      'A quadratic equation in variable x is an equation of the second degree: ax² + bx + c = 0. Ancient Indian mathematician Sridharacharya derived the universal Quadratic Formula. The Discriminant D = b² − 4ac characterizes the nature of roots without solving the full equation.',
    keyConcepts: [
      { term: 'Standard Quadratic Equation', detail: 'ax² + bx + c = 0 where a, b, c are real numbers and a ≠ 0.' },
      { term: 'Discriminant (D)', detail: 'The quantity D = b² − 4ac that determines the nature of the roots.' },
      { term: 'Two Distinct Real Roots', detail: 'Occurs when D = b² − 4ac > 0 (two different real solutions).' },
      { term: 'Two Equal Real Roots', detail: 'Occurs when D = b² − 4ac = 0 (repeated root: x = −b / 2a).' },
      { term: 'No Real Roots', detail: 'Occurs when D = b² − 4ac < 0 (no real solutions; complex roots).' },
    ],
    importantPoints: [
      'The Quadratic Formula: x = [−b ± √(b² − 4ac)] / (2a).',
      'If a quadratic equation has real equal roots, set D = b² − 4ac = 0 to solve for unknown parameter k.',
      'Always reject physically impossible solutions (negative time, negative lengths, negative speeds) in word problems.',
    ],
    formulas: [
      {
        name: 'Quadratic Formula (Sridharacharya)',
        expression: 'x = [−b ± √(b² − 4ac)] ÷ 2a',
        description: 'Universal analytical solution for quadratic roots.',
      },
      {
        name: 'Discriminant Formula',
        expression: 'D = b² − 4ac',
        description: 'Determines root nature: D > 0 (2 distinct real), D = 0 (2 equal real), D < 0 (no real).',
      },
    ],
    variables: [
      { symbol: 'D', name: 'Discriminant', unit: 'real number', description: 'b² − 4ac.' },
      { symbol: 'x', name: 'Roots / Solutions', unit: 'values', description: 'Values satisfying ax² + bx + c = 0.' },
    ],
    examples: [
      {
        title: 'Solving via Quadratic Formula',
        scenario: 'Solve for x: 2x² − 7x + 3 = 0',
        steps: ['Identify coefficients: a = 2, b = −7, c = 3', 'Compute Discriminant D = b² − 4ac = (−7)² − 4(2)(3) = 49 − 24 = 25 > 0 (Two real roots)', 'Apply Formula: x = [−(−7) ± √25] / (2 × 2) = (7 ± 5) / 4', 'Root 1: (7 + 5) / 4 = 12 / 4 = 3', 'Root 2: (7 − 5) / 4 = 2 / 4 = ½'],
        answer: 'x = 3 or x = ½',
      },
      {
        title: 'Speed-Distance Train Word Problem',
        scenario: 'A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.',
        steps: ['Let original speed be s km/h', 'Time taken = 360 / s hours; New time = 360 / (s + 5) hours', 'Equation: 360/s − 360/(s + 5) = 1', '360[(s + 5 − s) / s(s + 5)] = 1 ⇒ 360(5) = s² + 5s ⇒ s² + 5s − 1800 = 0', 'Factorise: (s + 45)(s − 40) = 0 ⇒ s = 40 (since speed cannot be negative)'],
        answer: 'Speed of the train = 40 km/h',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the values of k for which the equation 2x² + kx + 3 = 0 has two equal real roots.',
        hint: 'Set Discriminant D = b² − 4ac = 0.',
        answer: 'k = ±2√6  (k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±√24 = ±2√6)',
      },
    ],
    applications: [
      { icon: '🚀', title: 'Ballistics & Projectile Trajectories', description: 'Calculates maximum flight altitude, flight duration, and target landing coordinates for artillery and rockets.' },
      { icon: '💼', title: 'Corporate Profit Maximization', description: 'Finds product pricing that maximizes revenue along quadratic demand curves.' },
    ],
    commonMistakes: [
      { wrong: 'Forgetting the denominator 2a in the quadratic formula: x = −b ± √(b²−4ac).', right: 'The entire numerator [−b ± √(b² − 4ac)] must be divided by 2a!' },
    ],
    didYouKnow: 'Indian mathematician Sridharacharya (c. 870–930 CE) was the first to eliminate the linear term by multiplying by 4a, establishing the famous quadratic formula used globally today!',
    keyTakeaway: 'The quadratic formula x = [−b ± √(b²−4ac)]/2a solves any quadratic, with root nature determined by D = b² − 4ac.',
  },
  {
    id: 'c10-math-introduction-to-trigonometry',
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Introduction to Trigonometry & Identities',
    description: 'Master right-angle trigonometric ratios (sin, cos, tan, cosec, sec, cot), specific angle values (0°, 30°, 45°, 60°, 90°), and Pythagorean trigonometric identities.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [8],
    tags: ['trigonometry', 'sine', 'cosine', 'tangent', 'cosecant', 'secant', 'cotangent', 'trigonometric identities', 'sin2+cos2=1', 'unit circle'],
    simulationId: 'unit-circle',
    learningObjectives: [
      'Define the 6 trigonometric ratios for an acute angle in a right triangle: sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj',
      'Derive and evaluate exact trigonometric values for standard angles: 0°, 30°, 45°, 60°, and 90°',
      'Prove and apply the fundamental Pythagorean Trigonometric Identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ',
      'Prove complex trigonometric identities by algebraic manipulation of LHS to equal RHS',
    ],
    overview:
      'Trigonometry (from Greek trigonon "triangle" + metron "measure") studies relationships between side lengths and angles of triangles. The six trigonometric ratios (sine, cosine, tangent, cosecant, secant, cotangent) are defined on right-angled triangles and satisfy fundamental Pythagorean identities.',
    keyConcepts: [
      { term: 'Sine (sin θ)', detail: 'Ratio of Opposite Side to Hypotenuse: sin θ = Perpendicular / Hypotenuse.' },
      { term: 'Cosine (cos θ)', detail: 'Ratio of Adjacent Side to Hypotenuse: cos θ = Base / Hypotenuse.' },
      { term: 'Tangent (tan θ)', detail: 'Ratio of Opposite Side to Adjacent Side: tan θ = sin θ / cos θ = Perpendicular / Base.' },
      { term: 'Reciprocal Ratios', detail: 'cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ = cos θ/sin θ.' },
      { term: 'Pythagorean Identity', detail: 'sin²θ + cos²θ = 1, valid for all angles 0° ≤ θ ≤ 90°.' },
    ],
    importantPoints: [
      'Values of sin θ and cos θ never exceed 1 (since hypotenuse is the longest side of a right triangle).',
      'Standard angle values:',
      '• sin 0° = 0, sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1.',
      '• cos 0° = 1, cos 30° = √3/2, cos 45° = 1/√2, cos 60° = ½, cos 90° = 0.',
      '• tan 0° = 0, tan 30° = 1/√3, tan 45° = 1, tan 60° = √3, tan 90° = undefined.',
      'Identity 2: 1 + tan²θ = sec²θ  (or sec²θ − tan²θ = 1).',
      'Identity 3: 1 + cot²θ = cosec²θ  (or cosec²θ − cot²θ = 1).',
    ],
    formulas: [
      {
        name: 'Fundamental Pythagorean Identities',
        expression: 'sin²θ + cos²θ = 1  |  1 + tan²θ = sec²θ  |  1 + cot²θ = cosec²θ',
        description: 'Core trigonometric identities.',
      },
      {
        name: 'Quotient & Reciprocal Relations',
        expression: 'tan θ = sin θ ÷ cos θ  and  cot θ = cos θ ÷ sin θ',
        description: 'Ratio relations.',
      },
    ],
    variables: [
      { symbol: 'θ', name: 'Acute Angle', unit: 'degrees (°)', description: 'Angle measured in right triangle.' },
    ],
    examples: [
      {
        title: 'Proving an Algebraic Trigonometric Identity',
        scenario: 'Prove that: (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan²θ + cot²θ',
        steps: ['Expand LHS: (sin²θ + 2sinθ·cosecθ + cosec²θ) + (cos²θ + 2cosθ·secθ + sec²θ)', 'Recall sinθ·cosecθ = 1 and cosθ·secθ = 1', '= (sin²θ + cos²θ) + 2(1) + 2(1) + cosec²θ + sec²θ', '= 1 + 2 + 2 + (1 + cot²θ) + (1 + tan²θ) using identities', '= 1 + 4 + 1 + cot²θ + 1 + tan²θ = 7 + tan²θ + cot²θ = RHS (Proved!)'],
        answer: 'LHS = RHS = 7 + tan²θ + cot²θ',
      },
    ],
    practiceQuestions: [
      {
        question: 'Evaluate: (sin 30° + tan 45° − cosec 60°) / (sec 30° + cos 60° + cot 45°)',
        hint: 'Substitute exact values: sin 30° = 1/2, tan 45° = 1, cosec 60° = 2/√3, sec 30° = 2/√3, cos 60° = 1/2, cot 45° = 1.',
        answer: '(43 − 24√3) / 11',
      },
    ],
    applications: [
      { icon: '🏔️', title: 'Heights & Distances Theodolite Surveying', description: 'Surveyors calculate heights of Mt. Everest and tall monuments without climbing using angle of elevation tangents.' },
      { icon: '📡', title: 'Radar & Acoustic Signal Processing', description: 'Decomposes complex sound and electromagnetic waves into pure sine and cosine Fourier harmonics.' },
    ],
    commonMistakes: [
      { wrong: 'Writing sin(A + B) = sin A + sin B as if sine were distributive algebra.', right: 'sin(A + B) is a functional composite, NOT multiplication: sin(A + B) = sin A cos B + cos A sin B!' },
    ],
    didYouKnow: 'The word "sine" originated from the Sanskrit word "jya" (bowstring) used by Aryabhata in 499 CE, translated into Arabic as "jiba", and later misread by Latin scholars as "sinus" (bay/fold)!',
    keyTakeaway: 'Trigonometric ratios define triangle relationships; Pythagorean identities (sin²θ+cos²θ=1) simplify and prove geometric expressions.',
  },
  {
    id: 'c10-math-coordinate-geometry',
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Coordinate Geometry: Distance, Section and Area',
    description: 'Master 2D Distance Formula, Section Formula for internal division (m₁:m₂), midpoint formula, collinearity, and Area of a Triangle formula.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [7],
    tags: ['coordinate geometry', 'distance formula', 'section formula', 'midpoint', 'centroid', 'collinear', 'area of triangle', 'cartesian'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Apply the Distance Formula: d = √[(x₂ − x₁)² + (y₂ − y₁)²] to find distances between two points in the Cartesian plane',
      'Apply the Section Formula to find coordinates of a point dividing a line segment in ratio m₁ : m₂ internally',
      'Use the Midpoint Formula: ((x₁+x₂)/2, (y₁+y₂)/2) and Centroid of a triangle formula',
      'Calculate the Area of a Triangle given its 3 vertex coordinates and test for point collinearity (Area = 0)',
    ],
    overview:
      'Coordinate geometry algebraically analyzes geometric figures on the 2D Cartesian plane. The Distance Formula calculates the Euclidean distance between any two points using Pythagoras theorem. The Section Formula determines the exact coordinates dividing a line segment in a given ratio m₁:m₂.',
    keyConcepts: [
      { term: 'Distance Formula', detail: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²] derived directly from the Pythagorean theorem.' },
      { term: 'Section Formula', detail: 'Coordinates of point P dividing line joining A(x₁, y₁) and B(x₂, y₂) in ratio m₁ : m₂ is P = ((m₁x₂ + m₂x₁)/(m₁+m₂), (m₁y₂ + m₂y₁)/(m₁+m₂)).' },
      { term: 'Midpoint Formula', detail: 'The midpoint coordinates M = ((x₁ + x₂) / 2, (y₁ + y₂) / 2).' },
      { term: 'Centroid of Triangle', detail: 'The point of concurrency of medians: G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).' },
      { term: 'Area of Triangle Formula', detail: 'Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; Area = 0 implies the 3 points are collinear.' },
    ],
    importantPoints: [
      'Distance of a point P(x, y) from the origin O(0, 0) is simply √(x² + y²).',
      'To prove 3 points are collinear, either show that Distance(AB) + Distance(BC) = Distance(AC), or prove Area(ΔABC) = 0.',
      'Area is always taken as positive absolute value.',
    ],
    formulas: [
      {
        name: 'Distance Formula',
        expression: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]',
        description: 'Distance between (x₁, y₁) and (x₂, y₂).',
      },
      {
        name: 'Section Formula',
        expression: 'P(x, y) = ([m₁x₂ + m₂x₁] ÷ [m₁ + m₂],  [m₁y₂ + m₂y₁] ÷ [m₁ + m₂])',
        description: 'Internal division in ratio m₁ : m₂.',
      },
      {
        name: 'Area of Triangle from Coordinates',
        expression: 'Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|',
        description: 'Area of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃).',
      },
    ],
    variables: [
      { symbol: '(x, y)', name: 'Coordinates', unit: 'Cartesian pair', description: 'Location on 2D grid.' },
      { symbol: 'm₁ : m₂', name: 'Division Ratio', unit: 'ratio', description: 'Internal segment ratio.' },
    ],
    examples: [
      {
        title: 'Applying Section Formula',
        scenario: 'Find the coordinates of the point which divides the join of (−1, 7) and (4, −3) in the ratio 2 : 3 internally.',
        steps: ['x₁ = −1, y₁ = 7; x₂ = 4, y₂ = −3; m₁ = 2, m₂ = 3', 'x = [m₁x₂ + m₂x₁] / (m₁ + m₂) = [2(4) + 3(−1)] / (2 + 3) = [8 − 3] / 5 = 5 / 5 = 1', 'y = [m₁y₂ + m₂y₁] / (m₁ + m₂) = [2(−3) + 3(7)] / (2 + 3) = [−6 + 21] / 5 = 15 / 5 = 3', 'Point P = (1, 3)'],
        answer: 'Coordinates = (1, 3)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the value of k if the points A(2, 3), B(4, k), and C(6, −3) are collinear.',
        hint: 'Set Area of Triangle = 0: x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) = 0.',
        answer: 'k = 0  [2(k − (−3)) + 4(−3 − 3) + 6(3 − k) = 0 ⇒ 2k + 6 − 24 + 18 − 6k = 0 ⇒ −4k = 0 ⇒ k = 0]',
      },
    ],
    applications: [
      { icon: '🤖', title: 'Robotics Inverse Kinematics', description: 'Calculates actuator joint angles to navigate robotic arm endpoints precisely to target coordinates.' },
      { icon: '🗺️', title: 'Land Parcel GIS Cadastral Surveys', description: 'Computes exact plot boundary land areas from GPS boundary corner coordinates.' },
    ],
    commonMistakes: [
      { wrong: 'Inverting coordinates in section formula: using m₁x₁ + m₂x₂.', right: 'm₁ multiplies the OPPOSITE point coordinate x₂: m₁x₂ + m₂x₁!' },
    ],
    didYouKnow: 'The Distance Formula in 2D Cartesian geometry is the algebraic realization of the 2,500-year-old Pythagorean theorem applied to right triangles formed by horizontal and vertical coordinate axes!',
    keyTakeaway: 'Distance, section, and triangle area formulas enable exact algebraic calculation of lengths, divisions, and areas on the 2D Cartesian plane.',
  },

  /* ------------------------------------------------ Class 10: Computer Science (5 Topics) */
  {
    id: 'c10-cs-insertion-sort-mechanics',
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Insertion Sort: Growing Sorted Partitions',
    description: 'Learn how Insertion Sort builds a sorted list element by element, inserting each new item into its proper sorted slot.',
    estimatedTime: 20,
    conceptId: 'sorting-algorithms',
    tags: ['sorting', 'insertion sort', 'sorted partition', 'linear comparisons', 'adaptive'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [1],
    learningObjectives: [
      'Explain how Insertion Sort shifts elements rightward to insert the key into its sorted slot.',
      'Understand why Insertion Sort is adaptive: running in O(n) linear time on nearly-sorted data.',
      'Trace step-by-step insertions on integer arrays.',
    ],
    overview:
      'Insertion Sort works similarly to how people sort playing cards in their hands. It maintains a growing sorted subarray on the left. For each unsorted element (the key), it shifts larger sorted elements to the right until finding the key\'s correct slot.',
    keyConcepts: [
      { term: 'Key Element', detail: 'The active element being inserted into the already-sorted left partition.' },
      { term: 'Shift Operation', detail: 'Copying element A[j] to A[j+1] to create space for the incoming key.' },
      { term: 'Adaptive Sorting', detail: 'An algorithm whose time complexity drops significantly when input data is already mostly sorted.' },
    ],
    importantPoints: [
      'Best-case time complexity is O(n) with 0 swaps when the list is already sorted.',
      'Worst-case occurs when the array is in reverse order, taking n(n - 1) / 2 comparisons and shifts (O(n²)).',
      'Insertion Sort is highly efficient for small arrays (n < 50) and live streaming data.',
    ],
    formulas: [
      { name: 'Insertion Best Case', expression: 'T_best = O(n)', description: 'Single comparison per element when already sorted.' },
      { name: 'Insertion Worst Case', expression: 'T_worst = O(n²)', description: 'Quadratic comparisons and shifts on reversed arrays.' },
    ],
    variables: [
      { symbol: 'key', name: 'Key Element', unit: 'value', description: 'Item currently being placed.' },
      { symbol: 'j', name: 'Inner Scan Pointer', unit: 'index', description: 'Scans sorted partition from right to left.' },
    ],
    examples: [
      {
        title: 'Tracing Insertion Sort on [12, 11, 13, 5, 6]',
        scenario: 'Insert key = 11 into sorted partition [12].',
        steps: [
          'Initial sorted partition: [12]',
          'Key = 11: 12 > 11 ⇒ Shift 12 right → [_, 12, 13, 5, 6]',
          'Insert 11 at index 0 → [11, 12, 13, 5, 6]',
          'Key = 13: 12 < 13 ⇒ No shift needed → [11, 12, 13, 5, 6]',
        ],
        answer: 'Sorted partition grows smoothly on left',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does Python\'s built-in sort (Timsort) use Insertion Sort for small list chunks?',
        hint: 'Consider overhead, cache locality, and performance on small n.',
        answer: 'Insertion Sort has minimal overhead, excellent CPU cache locality, and runs in linear O(n) time on pre-sorted data chunks.',
      },
    ],
    applications: [
      { icon: '🃏', title: 'Card Games & Live Data Streams', description: 'Used to maintain real-time sorted high-score leaderboards as new individual scores arrive one by one.' },
    ],
    commonMistakes: [
      { wrong: 'Confusing shifting elements with swapping.', right: 'Insertion sort shifts elements rightward sequentially and places the key into the vacant spot, rather than multiple pairwise swaps.' },
    ],
    didYouKnow: 'Tim Peters invented Timsort in 2002 by combining Merge Sort with Insertion Sort; today it is the default sorting algorithm in Python, Java, and Android!',
    keyTakeaway: 'Insertion sort builds a sorted array element by element, achieving optimal O(n) performance on nearly-sorted lists.',
  },
  {
    id: 'c10-cs-time-complexity-big-o',
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Algorithm Complexity & Big-O Analysis',
    description: 'Understand asymptotic Big-O notation: evaluate constant O(1), logarithmic O(log n), linear O(n), and quadratic O(n²) growth rates.',
    estimatedTime: 20,
    conceptId: 'computational-complexity',
    tags: ['big-o', 'time complexity', 'space complexity', 'asymptotic', 'efficiency', 'growth rate'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [2],
    learningObjectives: [
      'Define Big-O notation as the mathematical measurement of how algorithm runtime scales with input size n.',
      'Rank common time complexities: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).',
      'Analyze loop nesting: single loops give O(n), while nested double loops give O(n²).',
    ],
    overview:
      'Big-O notation describes the upper bound of an algorithm\'s runtime or memory consumption as the input size n approaches infinity. It ignores hardware speed and constant factors to focus purely on algorithmic scalability.',
    keyConcepts: [
      { term: 'O(1) Constant Time', detail: 'Execution time remains identical regardless of input size (e.g. array index lookup A[0]).' },
      { term: 'O(log n) Logarithmic Time', detail: 'Execution time increases by 1 step every time the input size doubles (e.g. Binary Search).' },
      { term: 'O(n) Linear Time', detail: 'Execution time grows in direct 1:1 proportion with input size (e.g. Linear Search, single loop).' },
      { term: 'O(n²) Quadratic Time', detail: 'Execution time quadruples when input size doubles (e.g. nested loops in Bubble/Selection/Insertion Sort).' },
    ],
    importantPoints: [
      'When calculating Big-O, drop constant multipliers and lower-order terms: O(3n² + 5n + 100) simplifies to O(n²).',
      'Space Complexity measures the auxiliary memory required by the algorithm in addition to input storage.',
    ],
    formulas: [
      { name: 'Complexity Hierarchy', expression: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)', description: 'Efficiency ranking from fastest to slowest.' },
    ],
    variables: [
      { symbol: 'n', name: 'Input Size', unit: 'items', description: 'Number of input elements processed.' },
      { symbol: 'O(f(n))', name: 'Asymptotic Bound', unit: 'order of growth', description: 'Upper bound on execution steps.' },
    ],
    examples: [
      {
        title: 'Analyzing Nested Loop Complexity',
        scenario: 'What is the Big-O time complexity of: for i in range(n): for j in range(n): print(i, j)?',
        steps: [
          'Outer loop runs n times',
          'Inner loop runs n times for every outer loop iteration',
          'Total operations = n × n = n²',
        ],
        answer: 'Time Complexity = O(n²) (Quadratic)',
      },
    ],
    practiceQuestions: [
      {
        question: 'An algorithm takes 100 operations for n = 10 and 10,000 operations for n = 100. What is its likely Big-O time complexity?',
        hint: 'Notice that multiplying n by 10 multiplied operations by 100 (10²).',
        answer: 'O(n²) Quadratic Time Complexity.',
      },
    ],
    applications: [
      { icon: '🚀', title: 'High-Frequency Financial Trading', description: 'Stock exchange matching engines optimize core order-matching algorithms to run in strict O(1) constant time under microsecond latency.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming an algorithm is fast just because it runs quickly on a small test input of n = 5.', right: 'Big-O measures behavior as n grows to thousands or millions of elements.' },
    ],
    didYouKnow: 'An O(2ⁿ) exponential algorithm on just n = 100 items would take more steps than the number of seconds since the Big Bang!',
    keyTakeaway: 'Big-O notation evaluates how algorithms scale, distinguishing efficient logarithmic and linear solutions from slow quadratic methods.',
  },
  {
    id: 'c10-cs-binary-search-tree-logic',
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Divide-and-Conquer Binary Search Trees',
    description: 'Explore hierarchical tree structures: root, parent, child, leaf nodes, and the Binary Search Tree (BST) ordering property.',
    estimatedTime: 20,
    conceptId: 'data-structures',
    tags: ['bst', 'tree', 'binary search tree', 'root', 'leaf', 'inorder', 'divide and conquer'],
    simulationId: 'search-visualizer',
    ncertChapters: [3],
    learningObjectives: [
      'Define a tree data structure: root, edges, parent, child, and leaf nodes.',
      'Explain the Binary Search Tree (BST) property: left subtree < root < right subtree.',
      'Perform tree traversals (In-order, Pre-order, Post-order) and understand that in-order traversal yields sorted data.',
    ],
    overview:
      'A Binary Search Tree (BST) is a hierarchical non-linear data structure where each node has at most two children. The left subtree contains only nodes with keys smaller than the parent, while the right subtree contains only keys greater than the parent.',
    keyConcepts: [
      { term: 'Root Node', detail: 'The topmost node of the tree with no parent.' },
      { term: 'Leaf Node', detail: 'A terminal node at the bottom of the tree with zero children.' },
      { term: 'BST Property', detail: 'For any node X: all nodes in left subtree < X, and all nodes in right subtree > X.' },
      { term: 'In-Order Traversal', detail: 'Left → Root → Right; visits all BST nodes in ascending sorted numerical order.' },
    ],
    importantPoints: [
      'Searching a balanced BST takes O(log n) time, halving search branches at each depth level.',
      'An unbalance degenerate tree (skewed into a straight line) degrades to slow O(n) performance.',
    ],
    formulas: [
      { name: 'Balanced BST Height', expression: 'Height h = ⌊log₂ n⌋', description: 'Tree height for n balanced nodes.' },
    ],
    variables: [
      { symbol: 'h', name: 'Tree Height', unit: 'levels', description: 'Maximum depth from root to leaf.' },
    ],
    examples: [
      {
        title: 'Searching for Key = 42 in BST with Root = 50',
        scenario: 'How does BST search navigate to find 42 starting at root 50?',
        steps: [
          'Compare 42 with root 50: 42 < 50 ⇒ Navigate to LEFT child (say 30)',
          'Compare 42 with 30: 42 > 30 ⇒ Navigate to RIGHT child',
          'Found node 42!',
        ],
        answer: 'Located in 2 branch decisions without inspecting right subtree of 50.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What sequence of numbers is produced by performing an In-Order traversal on a valid Binary Search Tree?',
        hint: 'In-order visits Left, then Root, then Right.',
        answer: 'A strictly ascending, sorted sequence of all numbers.',
      },
    ],
    applications: [
      { icon: '🌳', title: 'File System Directories & Routers', description: 'Operating system folder hierarchies and internet IP routing tables use tree structures for instantaneous path lookups.' },
    ],
    commonMistakes: [
      { wrong: 'Thinking any binary tree is a Binary Search Tree.', right: 'A BST must strictly maintain the ordering property: all left descendants < root < all right descendants.' },
    ],
    didYouKnow: 'Self-balancing trees (AVL trees and Red-Black trees) automatically rotate their branches during insertions to guarantee O(log n) operations!',
    keyTakeaway: 'Binary Search Trees organize data hierarchically, enabling fast O(log n) search, insertion, and sorted retrieval.',
  },
  {
    id: 'c10-cs-modular-functions-recursion',
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Modular Python Functions & Recursion',
    description: 'Write reusable modular Python functions: def keyword, parameters, return values, variable scope, and recursive self-calling functions.',
    estimatedTime: 20,
    conceptId: 'python-programming',
    tags: ['functions', 'def', 'parameters', 'return', 'scope', 'recursion', 'base case', 'call stack'],
    simulationId: 'search-visualizer',
    ncertChapters: [4],
    learningObjectives: [
      'Define reusable Python functions using def, arguments, and return statements.',
      'Differentiate between local scope (inside function) and global scope (accessible everywhere).',
      'Understand recursion as a function that calls itself with a terminating base case.',
    ],
    overview:
      'Functions are named blocks of reusable code designed to perform a single logical task. Modularity reduces duplication, simplifies debugging, and improves software readability. Recursion is an elegant technique where a function solves a problem by calling smaller instances of itself.',
    keyConcepts: [
      { term: 'Function Definition', detail: 'Syntax: def function_name(param1, param2): ... return result.' },
      { term: 'Base Case', detail: 'The termination condition in a recursive function that stops further recursive calls.' },
      { term: 'Call Stack', detail: 'The system memory stack that keeps track of active function invocations and local return addresses.' },
    ],
    importantPoints: [
      'Functions execute only when called by their identifier: result = calculate_area(10, 5).',
      'Variables created inside a function are local to that function and destroyed upon return.',
      'A recursive function without a base case will cause a RecursionError (stack overflow).',
    ],
    formulas: [
      { name: 'Recursive Factorial', expression: 'n! = n × (n − 1)!  (with base case 0! = 1)', description: 'Recursive definition.' },
    ],
    variables: [],
    examples: [
      {
        title: 'Recursive Factorial Function in Python',
        scenario: 'Trace def factorial(n): if n == 1: return 1 else: return n * factorial(n-1) for n = 3.',
        steps: [
          'Call factorial(3) → returns 3 × factorial(2)',
          'Call factorial(2) → returns 2 × factorial(1)',
          'Call factorial(1) → hits Base Case, returns 1',
          'Unwinding stack: 2 × 1 = 2 ⇒ 3 × 2 = 6',
        ],
        answer: 'Returns 6',
      },
    ],
    practiceQuestions: [
      {
        question: 'What happens if a recursive function forgets to include a base case?',
        hint: 'The function will keep calling itself indefinitely.',
        answer: 'It runs forever until the computer runs out of stack memory, throwing a RecursionError: maximum recursion depth exceeded.',
      },
    ],
    applications: [
      { icon: '🧩', title: 'Fractals & Graphical Rendering', description: 'Snowflake curves (Koch snowflake), tree generation in video games, and directory tree scanning all use recursive algorithms.' },
    ],
    commonMistakes: [
      { wrong: 'Confusing print() with return.', right: 'print() merely displays text on screen; return delivers computed data back to the calling code for further processing.' },
    ],
    didYouKnow: 'The "Tower of Hanoi" mathematical puzzle can be solved in just 4 lines of recursive Python code!',
    keyTakeaway: 'Modular functions enable code reuse, and recursive functions solve self-similar sub-problems with elegant base cases.',
  },
  {
    id: 'c10-cs-sql-relational-queries',
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Structured Query Language (SQL) Data Queries',
    description: 'Learn SQL database queries: SELECT, FROM, WHERE, ORDER BY, aggregate functions (COUNT, SUM, AVG), and data filtering.',
    estimatedTime: 20,
    conceptId: 'databases-and-sql',
    tags: ['sql', 'database', 'select', 'where', 'order by', 'queries', 'rdbms', 'aggregate'],
    simulationId: 'search-visualizer',
    ncertChapters: [5],
    learningObjectives: [
      'Write standard SQL SELECT queries to retrieve specific columns from database tables.',
      'Filter records using WHERE clauses with comparison (=, >, <, !=) and logical (AND, OR) operators.',
      'Sort query results using ORDER BY (ASC / DESC) and compute aggregate metrics (COUNT, AVG, SUM, MAX, MIN).',
    ],
    overview:
      'Structured Query Language (SQL) is the international standard declarative language used to query, filter, update, and manage relational databases across all major database engines (MySQL, PostgreSQL, SQLite, Oracle).',
    keyConcepts: [
      { term: 'SELECT statement', detail: 'Specifies which columns to retrieve: SELECT Name, Marks FROM Students.' },
      { term: 'WHERE clause', detail: 'Filters rows matching a condition: WHERE Marks >= 90 AND City = "Delhi".' },
      { term: 'ORDER BY clause', detail: 'Sorts output records: ORDER BY Marks DESC (highest to lowest).' },
      { term: 'Aggregate Functions', detail: 'COUNT(*) counts rows; AVG(Marks) computes average; SUM(Fees) calculates totals.' },
    ],
    importantPoints: [
      'SQL keywords are case-insensitive (SELECT is the same as select), but uppercase is convention.',
      'SELECT * retrieves every column in the table.',
      'String and date literals in SQL must be enclosed in single or double quotes (e.g. \'Science\').',
    ],
    formulas: [
      { name: 'Standard SQL Query Structure', expression: 'SELECT columns FROM table WHERE condition ORDER BY column ASC/DESC;', description: 'Declarative query syntax.' },
    ],
    variables: [],
    examples: [
      {
        title: 'Writing an SQL Query to Find Top Students',
        scenario: 'Write an SQL query to retrieve names of students in Class 10 who scored more than 80 marks, ordered from highest to lowest.',
        steps: [
          'SELECT StudentName, Marks',
          'FROM Students',
          'WHERE Class = 10 AND Marks > 80',
          'ORDER BY Marks DESC;',
        ],
        answer: 'Returns filtered, sorted list of top performers',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which SQL clause is used to sort the result set in descending alphabetical or numerical order?',
        hint: 'Combine ORDER BY with a 4-letter keyword.',
        answer: 'ORDER BY column_name DESC.',
      },
    ],
    applications: [
      { icon: '🏦', title: 'Global Banking & ATM Networks', description: 'Every time an ATM dispenses cash, an SQL transaction queries the user balance: SELECT Balance FROM Accounts WHERE AccountNo = ?; and updates records.' },
    ],
    commonMistakes: [
      { wrong: 'Using WHERE after ORDER BY in the query structure.', right: 'SQL follows strict clause order: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.' },
    ],
    didYouKnow: 'SQL was originally developed at IBM in the early 1970s under the acronym SEQUEL (Structured English QUEry Language)!',
    keyTakeaway: 'SQL enables precise, high-speed data querying, filtering, and aggregation across millions of relational database records.',
  },
]
