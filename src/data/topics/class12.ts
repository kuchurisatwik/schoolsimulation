import type { Topic } from '../types'

export const class12Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 12 - PHYSICS (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c12-phy-electric-charges-and-fields',
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Electric Charges and Fields: Coulomb’s & Gauss’s Laws',
    description: 'Master quantization of charge, Coulomb’s Inverse-Square Law (vector form), electric dipole moment, electric flux, and Gauss’s Law applications.',
    estimatedTime: 22,
    conceptId: 'forces',
    ncertChapters: [1],
    tags: ['electrostatics', 'coulomb law', 'electric field', 'dipole moment', 'electric flux', 'gauss law', 'permittivity', 'linear charge density'],
    simulationId: 'coulomb-field',
    learningObjectives: [
      'State Coulomb’s Law in vector form: F = (1 / 4πε₀) · (q₁q₂ / r²) r̂ and define the SI unit Coulomb',
      'Calculate electric field intensity E = F/q from point charges, continuous charge distributions, and electric dipoles (axial and equatorial fields)',
      'Define Electric Flux: Φ_E = ∮ E · dA = E·A·cos(θ)',
      'State and apply Gauss’s Law (∮ E · dA = q_enclosed / ε₀) to calculate electric fields of an infinitely long wire, infinite plane sheet, and thin spherical shell',
    ],
    overview:
      'Electrostatics investigates forces, fields, and potentials arising from static electric charges. Coulomb’s Law governs the inverse-square electrostatic force between point charges. Carl Friedrich Gauss formulated Gauss’s Law, which relates the total electric flux penetrating any closed Gaussian surface to the net enclosed charge.',
    keyConcepts: [
      { term: 'Quantization of Charge', detail: 'Electric charge exists as integral multiples of elementary charge e: q = ±n·e (e = 1.602 × 10⁻¹⁹ C).' },
      { term: 'Coulomb’s Law', detail: 'F = (1 / 4πε₀) · (q₁q₂ / r²) where 1 / 4πε₀ = 8.988 × 10⁹ N·m²/C².' },
      { term: 'Electric Dipole Moment (p)', detail: 'A pair of equal and opposite charges separated by distance 2a: p = q · 2a (directed from negative to positive charge).' },
      { term: 'Electric Flux (Φ_E)', detail: 'The total number of electric field lines passing normally through a given surface: Φ_E = ∮ E · dA.' },
      { term: 'Gauss’s Law', detail: 'The net outward electric flux through any closed Gaussian surface equals 1/ε₀ times the total charge enclosed: ∮ E · dA = q_enclosed / ε₀.' },
    ],
    importantPoints: [
      'Electric field lines originate from positive charges and terminate on negative charges, never forming closed loops.',
      'Electric field inside a hollow charged spherical conducting shell is identically ZERO (electrostatic shielding).',
      'Field due to an infinitely long straight wire of linear charge density λ: E = λ / (2πε₀r).',
      'Field due to an infinite thin plane sheet of surface charge density σ: E = σ / (2ε₀) (independent of distance r).',
    ],
    formulas: [
      {
        name: 'Coulomb’s Law',
        expression: 'F = (1 ÷ 4πε₀) × (|q₁ × q₂| ÷ r²)',
        description: 'Electrostatic force between point charges.',
      },
      {
        name: 'Gauss’s Law',
        expression: 'Φ_E = ∮ E · dA = q_enclosed ÷ ε₀',
        description: 'Flux through any closed Gaussian surface.',
      },
      {
        name: 'Infinite Wire Electric Field',
        expression: 'E = λ ÷ (2πε₀ × r)',
        description: 'Radial field from linear charge density λ.',
      },
    ],
    variables: [
      { symbol: 'ε₀', name: 'Permittivity of Free Space', unit: '8.854 × 10⁻¹² C²/(N·m²)', description: 'Vacuum dielectric constant.' },
      { symbol: 'q', name: 'Electric Charge', unit: 'Coulomb (C)', description: 'Quantity of electrostatic charge.' },
      { symbol: 'E', name: 'Electric Field Intensity', unit: 'N/C or V/m', description: 'Force per unit test charge.' },
    ],
    examples: [
      {
        title: 'Force Between Two Alpha Particles',
        scenario: 'Calculate the electrostatic repulsive force between two alpha particles (charge q = +2e each) separated by distance r = 3.2 × 10⁻¹⁵ m.',
        steps: ['q₁ = q₂ = 2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ C; r = 3.2 × 10⁻¹⁵ m', 'F = (9 × 10⁹) × (3.2 × 10⁻¹⁹)² / (3.2 × 10⁻¹⁵)²', 'F = 9 × 10⁹ × [(3.2 × 10⁻¹⁹) / (3.2 × 10⁻¹⁵)]² = 9 × 10⁹ × (10⁻⁴)² = 9 × 10⁹ × 10⁻⁸ = 90 N'],
        answer: 'Repulsive Force F = 90 Newtons',
      },
    ],
    practiceQuestions: [
      {
        question: 'An infinite line charge produces an electric field of 9 × 10⁴ N/C at a distance of 2 cm (0.02 m). Calculate the linear charge density λ.',
        hint: 'Use E = λ / (2πε₀r) ⇒ λ = 2πε₀rE = rE / (2k).',
        answer: '0.1 μC/m (10⁻⁷ C/m)  [(0.02 × 9 × 10⁴) / (2 × 9 × 10⁹) = 1800 / (1.8 × 10¹⁰) = 10⁻⁷ C/m]',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Faraday Cage Electrostatic Shielding', description: 'Metal car bodies act as Gaussian surfaces protecting passengers from lightning strikes by keeping the interior electric field at zero.' },
      { icon: '🖨️', title: 'Laser Printer Photoreceptor Drums', description: 'High-voltage corona wires deposit precise electrostatic charges on semiconductor drums to attract toner particles.' },
    ],
    commonMistakes: [
      { wrong: 'Electric field lines can form continuous closed loops like magnetic field lines.', right: 'Electrostatic field lines NEVER form closed loops because electrostatic fields are conservative!' },
    ],
    didYouKnow: 'Charles-Augustin de Coulomb used a sensitive torsion balance in 1785 to measure forces of less than a ten-thousandth of a gram, discovering the inverse-square electrostatic law!',
    keyTakeaway: 'Coulomb’s law describes pairwise electrostatic forces; Gauss’s law computes electric fields from surface charge symmetries.',
  },
  {
    id: 'c12-phy-electrostatic-potential-capacitance',
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Electrostatic Potential and Capacitance',
    description: 'Master electric potential V = q / 4πε₀r, equipotential surfaces, parallel plate capacitors (C = κε₀A/d), series/parallel combinations, and stored energy (½CV²).',
    estimatedTime: 22,
    conceptId: 'forces',
    ncertChapters: [2],
    tags: ['electrostatic potential', 'potential difference', 'equipotential surface', 'capacitance', 'dielectrics', 'dielectric constant', 'polarization', 'stored energy', 'van de graaff'],
    simulationId: 'coulomb-field',
    learningObjectives: [
      'Define electrostatic potential V(r) = W/q = q / (4πε₀r) and calculate potential due to a point charge and electric dipole',
      'Explain Equipotential Surfaces and prove that electric field lines are always perpendicular to equipotential surfaces (E = −dV/dr)',
      'Derive capacitance of a parallel plate capacitor: C = ε₀A / d and C = κε₀A / d with dielectric medium',
      'Calculate equivalent capacitance in series (1/C_s = Σ 1/C_i) and parallel (C_p = Σ C_i) networks',
      'Derive energy stored in a charged capacitor: U = ½CV² = ½Q²/C = ½QV and energy density u = ½ε₀E²',
    ],
    overview:
      'Electrostatic potential is the work done per unit positive charge in bringing a test charge from infinity to a point in an electric field. Capacitors store electrostatic potential energy in the electric field between conductive plates separated by a dielectric insulator. Introducing a dielectric of constant κ increases capacitance by κ times.',
    keyConcepts: [
      { term: 'Electric Potential (V)', detail: 'The scalar electrostatic work per unit charge: V = (1 / 4πε₀) · (q / r) (Unit: Volt, V = J/C).' },
      { term: 'Potential Gradient', detail: 'The relationship between field and potential: E = −dV / dr (field points in the direction of steepest potential decrease).' },
      { term: 'Capacitance (C)', detail: 'The ratio of stored charge to potential difference: C = Q / V (Unit: Farad, F = C/V).' },
      { term: 'Dielectric Constant (κ or ε_r)', detail: 'The ratio of capacitance with dielectric to capacitance in vacuum: κ = C / C₀.' },
      { term: 'Energy Density (u)', detail: 'The electrostatic energy stored per unit volume of electric field: u = ½ ε₀ E² (Unit: J/m³).' },
    ],
    importantPoints: [
      'No work is done in moving a test charge between any two points lying on the same Equipotential Surface.',
      'Electric potential inside a charged conducting sphere is uniform and equal to its value at the surface: V = q / (4πε₀R).',
      'Inserting a dielectric slab (constant κ) while the capacitor remains connected to a battery keeps voltage V constant while charge Q increases to κQ₀.',
      'Inserting a dielectric after disconnecting the battery keeps charge Q constant while voltage drops to V₀/κ and stored energy decreases.',
    ],
    formulas: [
      {
        name: 'Parallel Plate Capacitance',
        expression: 'C = (κ × ε₀ × A) ÷ d',
        description: 'Capacitance with dielectric of constant κ.',
      },
      {
        name: 'Stored Electrostatic Energy',
        expression: 'U = ½ × C × V² = Q² ÷ (2C) = ½ × Q × V',
        description: 'Energy stored in electric field.',
      },
      {
        name: 'Electric Potential from Point Charge',
        expression: 'V = (1 ÷ 4πε₀) × (q ÷ r)',
        description: 'Scalar electrostatic potential.',
      },
    ],
    variables: [
      { symbol: 'C', name: 'Capacitance', unit: 'Farad (F)', description: 'Charge storage capacity.' },
      { symbol: 'κ', name: 'Dielectric Constant', unit: 'dimensionless', description: 'Relative permittivity.' },
      { symbol: 'U', name: 'Stored Energy', unit: 'Joule (J)', description: 'Electrostatic field energy.' },
    ],
    examples: [
      {
        title: 'Dielectric Insertion with Disconnected Battery',
        scenario: 'A 900 pF parallel plate capacitor is charged to 100 V by a battery and then disconnected. A dielectric slab of κ = 3 is inserted between the plates. Find final voltage and stored energy.',
        steps: ['Initial charge Q = C₀ · V₀ = 900 × 10⁻¹² F × 100 V = 9 × 10⁻⁸ C', 'Initial energy U₀ = ½ C₀ V₀² = ½ (900 × 10⁻¹²)(100)² = 4.5 × 10⁻⁶ J = 4.5 μJ', 'Battery disconnected → Charge Q remains constant (9 × 10⁻⁸ C)', 'New capacitance C = κ · C₀ = 3 × 900 pF = 2700 pF', 'New voltage V = V₀ / κ = 100 / 3 = 33.33 V', 'New stored energy U = U₀ / κ = 4.5 μJ / 3 = 1.5 μJ'],
        answer: 'Voltage drops to 33.3 V; Stored energy decreases to 1.5 μJ.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Three capacitors of capacitances 2 pF, 3 pF, and 4 pF are connected in parallel. What is the total capacitance and the charge on each capacitor when connected across a 100 V supply?',
        hint: 'In parallel, C_p = C₁ + C₂ + C₃ and Q_i = C_i · V.',
        answer: 'Total C_p = 9 pF; Q₁ = 200 pC, Q₂ = 300 pC, Q₃ = 400 pC.',
      },
    ],
    applications: [
      { icon: '⚡', title: 'Cardiac Defibrillator Paddles', description: 'Discharges a massive 360-Joule pulse from a 32-μF high-voltage capacitor across patient chest to reset cardiac fibrillation.' },
      { icon: '📱', title: 'Capacitive Touchscreens', description: 'Human finger touch alters local electrostatic grid capacitance, detecting touch coordinate positions.' },
    ],
    commonMistakes: [
      { wrong: 'Equipotential surfaces can intersect each other.', right: 'Equipotential surfaces CAN NEVER intersect (because at the intersection point, two different potentials would exist simultaneously)!' },
    ],
    didYouKnow: 'Ewald Georg von Kleist and Pieter van Musschenbroek invented the Leyden Jar in 1745, the world’s very first capacitor, storing electrostatic charge in a water-filled glass jar wrapped in tin foil!',
    keyTakeaway: 'Electrostatic potential measures field work; capacitors store electrostatic energy proportional to plate area and dielectric constant.',
  },
  {
    id: 'c12-phy-current-electricity',
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Current Electricity: Drift Velocity & Kirchhoff’s Rules',
    description: 'Master electron drift velocity (v_d = eEτ/m), current density (j = σE), internal resistance, Kirchhoff’s Junction & Loop Rules, and Wheatstone Bridge condition.',
    estimatedTime: 22,
    conceptId: 'electricity',
    ncertChapters: [3],
    tags: ['current electricity', 'drift velocity', 'relaxation time', 'current density', 'internal resistance', 'emf', 'kirchhoff rules', 'wheatstone bridge', 'meter bridge', 'potentiometer'],
    simulationId: 'ohms-law',
    learningObjectives: [
      'Derive electron drift velocity v_d = −eEτ/m and establish microscopic Ohm’s Law: j = σE = n·e·v_d',
      'Distinguish terminal cell voltage V = E − Ir from open-circuit electromotive force (EMF, E)',
      'Apply Kirchhoff’s First Rule (Junction Rule: ΣI = 0) and Second Rule (Loop Rule: ΣΔV = 0) to complex multi-loop circuits',
      'Derive the null balance condition for a Wheatstone Bridge: P / Q = R / S and apply to a Metre Bridge',
    ],
    overview:
      'Current in metallic conductors results from the directed drift of free electrons under an applied electric field superimposed upon rapid random thermal collisions. Kirchhoff’s conservation rules analyze complex multi-loop circuits where simple series-parallel reduction fails. The Wheatstone Bridge enables precision null-deflection resistance measurements.',
    keyConcepts: [
      { term: 'Drift Velocity (v_d)', detail: 'The average steady velocity acquired by free conduction electrons along a conductor opposite to the electric field: v_d = eEτ / m (order of ~10⁻⁴ m/s).' },
      { term: 'Relaxation Time (τ)', detail: 'The average time interval between two successive collisions of a conduction electron with lattice metal ions.' },
      { term: 'Electromotive Force (EMF, E)', detail: 'The maximum potential difference between the terminals of a cell when no current is drawn (open circuit).' },
      { term: 'Kirchhoff’s Junction Rule', detail: 'The algebraic sum of currents entering any circuit junction is zero (Conservation of Electric Charge): Σ I_in = Σ I_out.' },
      { term: 'Kirchhoff’s Loop Rule', detail: 'The algebraic sum of changes in potential around any closed circuit loop is zero (Conservation of Energy): Σ ΔV = 0.' },
    ],
    importantPoints: [
      'Even though drift velocity is tiny (~1 mm/s), light switches turn bulbs on instantly because the electric field propagates through the wire at nearly the speed of light (~3 × 10⁸ m/s).',
      'When charging a secondary cell, terminal voltage exceeds EMF: V = E + Ir.',
      'Wheatstone bridge sensitivity is maximum when all four branch resistances (P, Q, R, S) are nearly equal.',
      'A Potentiometer draws zero current at null point, measuring true EMF with infinite input impedance.',
    ],
    formulas: [
      {
        name: 'Drift Velocity & Current Relation',
        expression: 'I = n × e × A × v_d  and  v_d = (e × E × τ) ÷ m',
        description: 'Relates macroscopic current to microscopic electron drift.',
      },
      {
        name: 'Cell Terminal Voltage',
        expression: 'V = E − I × r',
        description: 'Terminal voltage with internal resistance r.',
      },
      {
        name: 'Wheatstone Bridge Balance Condition',
        expression: 'P ÷ Q = R ÷ S',
        description: 'Null deflection condition in galvanometer.',
      },
    ],
    variables: [
      { symbol: 'v_d', name: 'Drift Velocity', unit: 'm/s', description: 'Average electron drift speed.' },
      { symbol: 'n', name: 'Free Electron Density', unit: 'electrons/m³', description: 'Conduction electron density (~8.5 × 10²⁸ m⁻³ in Cu).' },
      { symbol: 'r', name: 'Internal Resistance', unit: 'Ohm (Ω)', description: 'Internal resistance of chemical cell.' },
    ],
    examples: [
      {
        title: 'Applying Kirchhoff’s Loop Rule',
        scenario: 'A circuit has two batteries E₁ = 6 V (r₁ = 1 Ω) and E₂ = 12 V (r₂ = 2 Ω) connected in parallel across an external load R = 5 Ω. Find the current through load R.',
        steps: ['Let current from E₁ be I₁ and from E₂ be I₂; Current through R is I = I₁ + I₂', 'Loop 1: 6 − I₁(1) − (I₁ + I₂)5 = 0 ⇒ 6I₁ + 5I₂ = 6', 'Loop 2: 12 − I₂(2) − (I₁ + I₂)5 = 0 ⇒ 5I₁ + 7I₂ = 12', 'Multiply Eq 1 by 7 and Eq 2 by 5: 42I₁ + 35I₂ = 42; 25I₁ + 35I₂ = 60', 'Subtract: 17I₁ = −18 ⇒ I₁ = −1.06 A; I₂ = (12 − 5(−1.06)) / 7 = 2.47 A', 'Total current I = I₁ + I₂ = −1.06 + 2.47 = 1.41 A'],
        answer: 'Current through load R = 1.41 A',
      },
    ],
    practiceQuestions: [
      {
        question: 'In a Wheatstone bridge network, P = 10 Ω, Q = 20 Ω, R = 15 Ω, and S = 30 Ω. What is the current flowing through the galvanometer connected between the bridge junctions?',
        hint: 'Check if P/Q = R/S.',
        answer: '0 Amperes (Null current, because 10/20 = 15/30 = 0.5; bridge is perfectly balanced!).',
      },
    ],
    applications: [
      { icon: '🌉', title: 'Strain Gauge Wheatstone Bridges', description: 'Measures microscopic structural strain (down to 1 microstrain) on aircraft wings and suspension bridge steel cables.' },
      { icon: '🔋', title: 'Battery Management Systems (BMS)', description: 'Calculates internal cell resistance (r) and State of Charge (SoC) in electric vehicle battery packs.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming electrons accelerate continuously faster and faster without limit along a wire.', right: 'Electrons reach a constant average DRIFT VELOCITY because continuous collisions with lattice ions dissipate acquired kinetic energy!' },
    ],
    didYouKnow: 'Gustav Kirchhoff formulated his fundamental Circuit Laws in 1845 while still an undergraduate university student at the University of Königsberg at the age of 21!',
    keyTakeaway: 'Drift velocity links microscopic charges to current; Kirchhoff’s rules and Wheatstone bridges solve complex electrical networks.',
  },
  {
    id: 'c12-phy-ray-optics-optical-instruments',
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Ray Optics: Lens Maker’s Formula & Optical Instruments',
    description: 'Master refraction at spherical surfaces, Lens Maker’s Formula (1/f = (n−1)(1/R₁ − 1/R₂)), combination of lenses, Compound Microscope, and Astronomical Telescope.',
    estimatedTime: 22,
    conceptId: 'optics',
    ncertChapters: [9],
    tags: ['ray optics', 'lens maker formula', 'combination of lenses', 'total internal reflection', 'critical angle', 'compound microscope', 'astronomical telescope', 'magnifying power'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Derive refraction at spherical surfaces: n₂/v − n₁/u = (n₂ − n₁) / R',
      'Derive the Lens Maker’s Formula: 1/f = (n − 1) · [1/R₁ − 1/R₂] and calculate equivalent focal length for thin lenses in contact: 1/f = 1/f₁ + 1/f₂',
      'Explain Total Internal Reflection (TIR) and optical fiber light transmission (sin θ_c = 1 / n)',
      'Construct ray diagrams and calculate magnifying power for a Compound Microscope: m = (v_o / u_o) · (1 + D / f_e)',
      'Construct ray diagrams and calculate magnifying power for an Astronomical Telescope: m = f_o / f_e and tube length L = f_o + f_e in normal adjustment',
    ],
    overview:
      'Ray optics utilizes rectilinear propagation and refraction geometry to design precision optical instruments. The Lens Maker’s Formula designs custom prescription lenses by selecting refractive indices and surface curvatures. Compound microscopes combine objective and eyepiece lenses for high biological magnification, while astronomical telescopes gather distant celestial light.',
    keyConcepts: [
      { term: 'Lens Maker’s Formula', detail: 'Relates focal length f to refractive index n and radii of curvature R₁, R₂: 1/f = (n − 1) · (1/R₁ − 1/R₂).' },
      { term: 'Total Internal Reflection (TIR)', detail: 'Complete reflection of light back into a denser medium when angle of incidence exceeds critical angle: sin(i_c) = n₂ / n₁.' },
      { term: 'Compound Microscope', detail: 'Two convex lenses: short focal length Objective lens forms real enlarged image, Eyepiece forms final magnified virtual image.' },
      { term: 'Astronomical Telescope', detail: 'Refracting telescope with large aperture Objective (f_o) and small Eyepiece (f_e); Magnifying power m = f_o / f_e.' },
      { term: 'Reflecting Telescope (Cassegrain)', detail: 'Uses a large parabolic primary concave mirror instead of objective lens, eliminating chromatic and spherical aberrations.' },
    ],
    importantPoints: [
      'Optical fibers transmit data at light speed via repetitive Total Internal Reflection inside high-index silica glass cores.',
      'When two thin lenses of powers P₁ and P₂ are placed in contact, net power is additive: P_net = P₁ + P₂.',
      'Astronomical telescope tube length in normal adjustment (image at infinity) is L = f_o + f_e.',
      'Reflecting telescopes have zero chromatic aberration because reflection is completely independent of light wavelength.',
    ],
    formulas: [
      {
        name: 'Lens Maker’s Formula',
        expression: '1 ÷ f = (n − 1) × (1 ÷ R₁ − 1 ÷ R₂)',
        description: 'Relates focal length to surface radii of curvature.',
      },
      {
        name: 'Compound Microscope Magnification',
        expression: 'm = (v_o ÷ |u_o|) × (1 + D ÷ f_e)  [at near point D = 25 cm]',
        description: 'Total optical magnification.',
      },
      {
        name: 'Astronomical Telescope Magnification',
        expression: 'm = f_o ÷ f_e  and  Tube Length L = f_o + f_e',
        description: 'Normal adjustment at infinity.',
      },
    ],
    variables: [
      { symbol: 'f_o, f_e', name: 'Objective and Eyepiece Focal Lengths', unit: 'cm or m', description: 'f_o = Objective, f_e = Eyepiece.' },
      { symbol: 'R₁, R₂', name: 'Radii of Curvature', unit: 'cm', description: 'Curvature radii of lens faces.' },
      { symbol: 'D', name: 'Least Distance of Distinct Vision', unit: '25 cm', description: 'Standard near point.' },
    ],
    examples: [
      {
        title: 'Applying Lens Maker’s Formula for Equiconvex Lens',
        scenario: 'A biconvex lens is made of glass of refractive index n = 1.5 with both faces having radius of curvature R = 20 cm. Find its focal length in air.',
        steps: ['R₁ = +20 cm (convex face); R₂ = −20 cm (opposite convex face)', '1/f = (n − 1) × [1/R₁ − 1/R₂] = (1.5 − 1) × [1/20 − 1/(−20)]', '1/f = 0.5 × [1/20 + 1/20] = 0.5 × [2/20] = 0.5 × (1/10) = 1/20', 'f = +20 cm'],
        answer: 'Focal length f = +20 cm',
      },
    ],
    practiceQuestions: [
      {
        question: 'An astronomical telescope has an objective lens of focal length 140 cm and an eyepiece of focal length 5 cm. Find its magnifying power and tube length in normal adjustment.',
        hint: 'm = f_o / f_e and L = f_o + f_e.',
        answer: 'Magnifying power m = 28; Tube length L = 145 cm.',
      },
    ],
    applications: [
      { icon: '🌐', title: 'Transatlantic Fiber Optic Cables', description: 'Transmits petabits of internet data across oceans via total internal reflection inside subsea silica fiber cores.' },
      { icon: '🔭', title: 'James Webb Space Telescope (JWST)', description: 'Uses a 6.5-metre gold-coated beryllium primary mirror to image the first galaxies formed after the Big Bang.' },
    ],
    commonMistakes: [
      { wrong: 'In Lens Maker’s Formula for a biconvex lens, using R₁ = +20 and R₂ = +20.', right: 'The second surface curves in the OPPOSITE direction, so R₂ is NEGATIVE: R₂ = −20 cm!' },
    ],
    didYouKnow: 'Submarine optical communication cables span over 1.4 million kilometres beneath the world’s oceans, carrying 99% of all global international internet traffic via total internal reflection!',
    keyTakeaway: 'Lens Maker’s Formula designs custom optical lenses; microscopes and telescopes combine multi-lens arrays for high magnification.',
  },
  {
    id: 'c12-phy-wave-optics-interference',
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Wave Optics: Huygens’ Principle & Interference',
    description: 'Master wave fronts, Huygens’ wave construction, Young’s Double Slit Experiment (YDSE), fringe width (β = λD/d), single slit diffraction, and polarization.',
    estimatedTime: 22,
    conceptId: 'optics',
    ncertChapters: [10],
    tags: ['wave optics', 'huygens principle', 'wavefront', 'interference', 'coherent sources', 'young double slit', 'fringe width', 'diffraction', 'brewster law'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Define Wavefronts (spherical, cylindrical, planar) and use Huygens’ Principle of secondary wavelets to verify laws of reflection and refraction',
      'Explain the conditions for sustained constructive (bright) and destructive (dark) interference using Coherent Sources',
      'Derive fringe width in Young’s Double Slit Experiment: β = λ·D / d and calculate fringe shifts',
      'Analyze Fraunhofer Single Slit Diffraction: central maximum angular width θ = 2λ / a and intensity distribution',
    ],
    overview:
      'Wave optics treats light as an electromagnetic transverse wave. Christiaan Huygens proposed that every point on a wavefront acts as a secondary spherical wavelet source. Thomas Young proved the wave nature of light in 1801 with the Double Slit Experiment (YDSE), demonstrating constructive and destructive interference fringes.',
    keyConcepts: [
      { term: 'Wavefront', detail: 'The continuous locus of all medium particles oscillating in the exact same phase of vibration.' },
      { term: 'Coherent Sources', detail: 'Two light sources emitting waves of the exact same frequency, wavelength, and constant zero phase difference.' },
      { term: 'Constructive Interference', detail: 'Waves meet in phase (Path Difference Δx = n·λ) producing maximum intensity (Bright Fringe).' },
      { term: 'Destructive Interference', detail: 'Waves meet in opposite phase (Path Difference Δx = (2n − 1)·λ/2) producing zero intensity (Dark Fringe).' },
      { term: 'Fringe Width (β)', detail: 'The spatial separation between two consecutive bright or two consecutive dark fringes: β = λ·D / d.' },
    ],
    importantPoints: [
      'In YDSE, all interference fringes are of equal width β and equal peak brightness.',
      'In Single Slit Diffraction, the central maximum is TWICE as wide as secondary maxima (width = 2λD/a), and intensity falls off rapidly.',
      'If YDSE apparatus is immersed in water (refractive index n), fringe width shrinks to β′ = β / n because wavelength decreases to λ / n.',
      'Brewster’s Law: When light is incident at Brewster polarizing angle i_p, reflected ray is 100% plane-polarized and perpendicular to refracted ray: tan(i_p) = n.',
    ],
    formulas: [
      {
        name: 'YDSE Fringe Width',
        expression: 'β = (λ × D) ÷ d',
        description: 'Separation between adjacent interference fringes.',
        rearranged: ['λ = (β × d) ÷ D'],
      },
      {
        name: 'Path Difference Conditions',
        expression: 'Constructive: Δx = n·λ  |  Destructive: Δx = (2n − 1)·(λ ÷ 2)',
        description: 'Criteria for bright and dark interference fringes.',
      },
      {
        name: 'Brewster’s Polarizing Law',
        expression: 'tan(i_p) = n',
        description: 'Angle of complete polarization by reflection.',
      },
    ],
    variables: [
      { symbol: 'λ', name: 'Wavelength', unit: 'nm or m', description: 'Monochromatic light wavelength.' },
      { symbol: 'd', name: 'Slit Separation', unit: 'mm', description: 'Distance between double slits.' },
      { symbol: 'D', name: 'Screen Distance', unit: 'metres (m)', description: 'Distance from slits to projection screen.' },
      { symbol: 'β', name: 'Fringe Width', unit: 'mm or m', description: 'Width of one interference fringe.' },
    ],
    examples: [
      {
        title: 'Calculating Fringe Width in YDSE',
        scenario: 'In a YDSE experiment, the slits are separated by 0.28 mm (2.8 × 10⁻⁴ m) and the screen is placed 1.4 m away. If yellow light of wavelength 600 nm (6 × 10⁻⁷ m) is used, find the fringe width.',
        steps: ['d = 2.8 × 10⁻⁴ m, D = 1.4 m, λ = 6.0 × 10⁻⁷ m', 'Formula: β = (λ × D) / d', 'β = (6.0 × 10⁻⁷ × 1.4) / (2.8 × 10⁻⁴) = (8.4 × 10⁻⁷) / (2.8 × 10⁻⁴) = 3.0 × 10⁻³ m = 3.0 mm'],
        answer: 'Fringe width β = 3.0 mm',
      },
    ],
    practiceQuestions: [
      {
        question: 'What happens to the interference fringes in a Young’s Double Slit experiment if monochromatic light is replaced by white sunlight?',
        hint: 'White light is a mixture of all VIBGYOR wavelengths.',
        answer: 'The central fringe is pure white; all surrounding fringes appear colored (with violet closest and red furthest due to λ_violet < λ_red).',
      },
    ],
    applications: [
      { icon: '👓', title: 'Anti-Reflective Optical Coatings', description: 'Thin MgF₂ optical coatings create destructive interference for reflected light rays, transmitting 99.9% of light through camera lenses.' },
      { icon: '💿', title: 'Holographic Data Storage', description: 'Laser interference patterns recorded on photopolymer crystals reconstruct 3D holographic wavefronts.' },
    ],
    commonMistakes: [
      { wrong: 'In single-slit diffraction, all fringes have equal brightness and equal width like YDSE.', right: 'In diffraction, the CENTRAL maximum is twice as wide and MUCH brighter than faint secondary diffraction fringes!' },
    ],
    didYouKnow: 'Thomas Young’s 1801 double-slit experiment dealt the decisive death blow to Newton’s classical corpuscular particle theory of light, proving light is fundamentally a wave!',
    keyTakeaway: 'Huygens’ wavelets explain wave propagation; Young’s Double Slit Experiment produces interference fringes governed by β = λD/d.',
  },

  /* ========================================================================= */
  /* CLASS 12 - CHEMISTRY (5 Topics)                                           */
  /* ========================================================================= */
  {
    id: 'c12-chem-solutions-concentration-colligative',
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Solutions: Raoult’s Law & Colligative Properties',
    description: 'Master Henry’s Law, Raoult’s Law (ideal vs non-ideal solutions, azeotropes), 4 Colligative Properties (ΔP, ΔT_b, ΔT_f, π), and Van ’t Hoff Factor (i).',
    estimatedTime: 22,
    conceptId: 'mole',
    ncertChapters: [2],
    tags: ['solutions', 'raoult law', 'henry law', 'ideal solutions', 'azeotropes', 'colligative properties', 'elevation in boiling point', 'depression in freezing point', 'osmotic pressure', 'van t hoff factor'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Apply Henry’s Law (p = K_H · χ) for gas solubility in liquids (scuba diving bends, soda carbonation)',
      'State Raoult’s Law for volatile liquid mixtures (p_A = p°_A · χ_A) and distinguish positive vs negative deviations from ideality',
      'Derive the 4 Colligative Properties: Relative Lowering of Vapor Pressure, Boiling Point Elevation (ΔT_b = i·K_b·m), Freezing Point Depression (ΔT_f = i·K_f·m), and Osmotic Pressure (π = i·CRT)',
      'Calculate abnormal molar masses and degree of dissociation (α) / association using Van ’t Hoff factor i',
    ],
    overview:
      'Solutions are homogeneous mixtures whose vapor pressure obeys Raoult’s Law. Colligative properties depend solely on the number of solute particles present in solution, completely independent of their chemical identity. The Van ’t Hoff factor i corrects colligative calculations for ionic electrolytes that dissociate or associate in solution.',
    keyConcepts: [
      { term: 'Raoult’s Law', detail: 'For a solution of volatile liquids, the partial vapor pressure of each component is directly proportional to its mole fraction: p_A = p°_A · χ_A.' },
      { term: 'Colligative Property', detail: 'A solution property depending only on the ratio of solute particle count to solvent particle count (not solute chemical nature).' },
      { term: 'Ebullioscopic Constant (K_b)', detail: 'The molal boiling point elevation constant characteristic of the solvent: ΔT_b = i · K_b · m.' },
      { term: 'Cryoscopic Constant (K_f)', detail: 'The molal freezing point depression constant: ΔT_f = i · K_f · m (K_f for water = 1.86 K·kg/mol).' },
      { term: 'Van ’t Hoff Factor (i)', detail: 'Ratio of observed colligative property to calculated normal property: i = 1 + (n − 1)α for dissociation.' },
    ],
    importantPoints: [
      'Osmotic pressure (π = iCRT) is the preferred colligative method for measuring molar masses of biological polymers and proteins (measurable at room temperature with high sensitivity).',
      'Azeotropes are binary liquid mixtures boiling at constant temperature without change in vapor composition (cannot be separated by fractional distillation).',
      'Ethanol + Acetone shows POSITIVE deviation from Raoult’s Law (intermolecular H-bonds weaken, vapor pressure rises).',
      'Chloroform + Acetone shows NEGATIVE deviation (new intermolecular H-bonds form, vapor pressure drops).',
    ],
    formulas: [
      {
        name: 'Osmotic Pressure & Freezing Point',
        expression: 'π = i × C × R × T  and  ΔT_f = i × K_f × m',
        description: 'Colligative property formulas with Van ’t Hoff factor i.',
      },
      {
        name: 'Van ’t Hoff Dissociation Factor',
        expression: 'i = 1 + (n − 1) × α',
        description: 'n = ions per formula unit; α = degree of dissociation.',
      },
    ],
    variables: [
      { symbol: 'i', name: 'Van ’t Hoff Factor', unit: 'ratio', description: 'Particle multiplication factor.' },
      { symbol: 'π', name: 'Osmotic Pressure', unit: 'atm or bar', description: 'Pressure to halt osmosis.' },
      { symbol: 'K_f', name: 'Molal Depression Constant', unit: 'K·kg/mol', description: '1.86 for water.' },
    ],
    examples: [
      {
        title: 'Calculating Freezing Point of Antifreeze Solution',
        scenario: '45 g of ethylene glycol (C₂H₆O₂, M = 62 g/mol) is mixed with 600 g of water (K_f = 1.86 K·kg/mol). Calculate the freezing point depression ΔT_f and freezing point.',
        steps: ['Moles of glycol n = 45 g / 62 g/mol = 0.7258 mol', 'Molality m = 0.7258 mol / 0.600 kg = 1.2097 mol/kg', 'Glycol is non-electrolyte (i = 1): ΔT_f = K_f · m = 1.86 × 1.2097 = 2.25 K', 'Freezing Point = 0 °C − 2.25 °C = −2.25 °C (270.9 K)'],
        answer: 'Freezing point = −2.25 °C (270.9 K)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Calculate the Van ’t Hoff factor (i) for a 100% dissociated solution of Potassium Sulphate (K₂SO₄).',
        hint: 'K₂SO₄ dissociates into 2 K⁺ + 1 SO₄²⁻ (n = 3 ions). For α = 1: i = 1 + (3 − 1)(1).',
        answer: 'i = 3.0',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Automotive Radiator Antifreeze', description: 'Ethylene glycol added to engine coolant depresses freezing point below −30 °C to prevent winter engine block cracking.' },
      { icon: '🌊', title: 'Reverse Osmosis (RO) Desalination', description: 'Applying hydrostatic pressure greater than seawater osmotic pressure (π > 27 atm) across polyamide membranes produces pure drinking water.' },
    ],
    commonMistakes: [
      { wrong: 'Forgetting the Van ’t Hoff factor i when calculating colligative properties of ionic salts like NaCl or CaCl₂.', right: 'For ionic salts, you MUST multiply by i (e.g., i ≈ 2 for NaCl, i ≈ 3 for CaCl₂) because ions dissociate into multiple particles!' },
    ],
    didYouKnow: 'Jacobus Henricus van ’t Hoff won the very first Nobel Prize in Chemistry in 1901 for discovering the laws of chemical dynamics and osmotic pressure in solutions!',
    keyTakeaway: 'Raoult’s Law models vapor pressures; the 4 colligative properties depend on solute particle numbers corrected by Van ’t Hoff factor i.',
  },
  {
    id: 'c12-chem-electrochemistry-nernst-equation',
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Electrochemistry: Nernst Equation & Galvanic Cells',
    description: 'Master Daniell galvanic cells (E°_cell = E°_cathode − E°_anode), Nernst Equation, Gibbs energy (ΔG° = −nFE°), Kohlrausch’s Law, and Faraday’s Laws of Electrolysis.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [3],
    tags: ['electrochemistry', 'galvanic cell', 'nernst equation', 'emf', 'gibbs free energy', 'conductivity', 'kohlrausch law', 'faraday laws', 'lead storage battery', 'fuel cell'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Construct Galvanic Cells (Daniell Cell: Zn|Zn²⁺ || Cu²⁺|Cu) and calculate Standard Cell EMF: E°_cell = E°_cathode − E°_anode',
      'Apply the Nernst Equation to calculate cell potential at non-standard ion concentrations and temperatures: E_cell = E°_cell − (0.0591/n) log(Q)',
      'Relate cell potential to Gibbs Free Energy (ΔG° = −nFE°_cell) and Equilibrium Constant K_c',
      'Apply Kohlrausch’s Law of Independent Migration of Ions to calculate limiting molar conductivity (Λ°_m) of weak electrolytes',
      'Solve electrolysis stoichiometry problems using Faraday’s First and Second Laws (m = Z·I·t = (M/nF)·I·t)',
    ],
    overview:
      'Electrochemistry investigates the interconversion of chemical energy and electrical energy. Galvanic cells (voltaic cells) harness spontaneous redox reactions to produce electric current. The Nernst Equation calculates electrode potentials under non-standard concentration conditions, connecting cell voltage directly to thermodynamic Gibbs free energy.',
    keyConcepts: [
      { term: 'Standard Electrode Potential (E°)', detail: 'Potential of an electrode measured relative to the Standard Hydrogen Electrode (SHE, E° = 0.00 V) at 298 K and 1 M concentration.' },
      { term: 'Nernst Equation', detail: 'E_cell = E°_cell − (RT / nF) · ln(Q) = E°_cell − (0.0591 / n) · log₁₀(Q) at 298 K.' },
      { term: 'Gibbs Free Energy (ΔG°)', detail: 'Thermodynamic maximum electrical work: ΔG° = −n·F·E°_cell (spontaneous if E°_cell > 0 and ΔG° < 0).' },
      { term: 'Kohlrausch’s Law', detail: 'The limiting molar conductivity of an electrolyte is the sum of the individual limiting ionic conductivities of its cations and anions: Λ°_m = ν₊λ°₊ + ν₋λ°₋.' },
      { term: 'Faraday’s Constant (F)', detail: 'The total electric charge carried by one mole of electrons: 1 F ≈ 96,485 C/mol ≈ 96,500 C/mol.' },
    ],
    importantPoints: [
      'In Galvanic cells: Anode is NEGATIVE (oxidation: Zn → Zn²⁺ + 2e⁻); Cathode is POSITIVE (reduction: Cu²⁺ + 2e⁻ → Cu).',
      'A salt bridge (agar-agar with KCl/KNO₃) maintains electrical neutrality by ion migration without mixing solutions.',
      'Lead Storage Battery discharges as: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O (recharged by applying external reverse DC voltage).',
      'H₂-O₂ Fuel Cells produce electricity with > 70% thermodynamic efficiency emitting only clean water vapor.',
    ],
    formulas: [
      {
        name: 'Nernst Equation at 298 K',
        expression: 'E_cell = E°_cell − (0.0591 ÷ n) × log₁₀([Anode Ions] ÷ [Cathode Ions])',
        description: 'Cell potential at non-standard concentrations.',
      },
      {
        name: 'Gibbs Energy & Equilibrium',
        expression: 'ΔG° = −n × F × E°_cell = −2.303 × R × T × log₁₀(K_c)',
        description: 'Thermodynamic relationships.',
      },
      {
        name: 'Faraday’s Electrolysis Law',
        expression: 'm = (M × I × t) ÷ (n × F)',
        description: 'Mass of metal deposited by current I in time t.',
      },
    ],
    variables: [
      { symbol: 'E_cell', name: 'Cell Potential', unit: 'Volt (V)', description: 'Electromotive force.' },
      { symbol: 'n', name: 'Electrons Transferred', unit: 'integer', description: 'Moles of electrons in balanced redox equation.' },
      { symbol: 'F', name: 'Faraday Constant', unit: '96,500 C/mol', description: 'Charge of 1 mole electrons.' },
    ],
    examples: [
      {
        title: 'Nernst Equation for Daniell Cell',
        scenario: 'Calculate EMF of Daniell cell: Zn | Zn²⁺(0.1 M) || Cu²⁺(0.01 M) | Cu at 298 K. Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V.',
        steps: ['E°_cell = E°_cathode − E°_anode = +0.34 − (−0.76) = +1.10 V; n = 2', 'Q = [Zn²⁺] / [Cu²⁺] = 0.1 / 0.01 = 10', 'E_cell = E°_cell − (0.0591 / 2) × log₁₀(10) = 1.10 − 0.02955 × (1) = 1.0704 V'],
        answer: 'E_cell = 1.07 V',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many Coulombs of electric charge are required to reduce 1 mole of Al³⁺ ions to metallic Aluminum Al?',
        hint: 'Al³⁺ + 3e⁻ → Al requires 3 moles of electrons; Q = 3F.',
        answer: '289,500 Coulombs  (3 × 96,500 C = 289,500 C).',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Electric Vehicle Lithium-Ion Batteries', description: 'Nernst equilibrium intercalation of Li⁺ ions between graphite anode and LiCoO₂ cathode powers Tesla vehicles.' },
      { icon: '🚀', title: 'Apollo Spacecraft H₂-O₂ Fuel Cells', description: 'Provided onboard electrical power and pure drinking water for astronauts landing on the Moon.' },
    ],
    commonMistakes: [
      { wrong: 'In standard cell potential E°_cell = E°_cathode − E°_anode, subtracting negative potentials without changing the double negative.', right: 'Watch the signs: 0.34 − (−0.76) = 0.34 + 0.76 = +1.10 V!' },
    ],
    didYouKnow: 'Walther Nernst was awarded the 1920 Nobel Prize in Chemistry for his work in thermochemistry and formulation of the Third Law of Thermodynamics and the Nernst Equation!',
    keyTakeaway: 'Galvanic cells convert chemical energy to electricity; the Nernst equation calculates potential from ion concentrations and Gibbs energy.',
  },
  {
    id: 'c12-chem-chemical-kinetics-rate-laws',
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Chemical Kinetics: Rate Laws & Arrhenius Equation',
    description: 'Master rate of reaction, rate laws, order vs molecularity, integrated rate equations (Zero and First Order), half-life (t_½), and Arrhenius activation energy.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [4],
    tags: ['chemical kinetics', 'rate law', 'order of reaction', 'molecularity', 'zero order', 'first order', 'half life', 'arrhenius equation', 'activation energy', 'collision theory'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Express average and instantaneous reaction rates: Rate = −d[R]/dt = +d[P]/dt',
      'Distinguish experimental Order of Reaction (can be zero, fractional, or negative) from theoretical Molecularity (integer)',
      'Derive and graph Integrated Rate Equations and Half-Life formulas for Zero Order (k = [R₀] − [R] / t; t_½ = [R₀]/2k) and First Order (k = 2.303/t log([R₀]/[R]); t_½ = 0.693/k)',
      'Apply the Arrhenius Equation: k = A·e^(−E_a/RT) and calculate Activation Energy from two-temperature rate constants: log(k₂/k₁) = (E_a / 2.303R) · [1/T₁ − 1/T₂]',
    ],
    overview:
      'Chemical kinetics investigates the rates of chemical reactions, reaction mechanisms, and the factors affecting them (concentration, temperature, catalysts). The rate law is determined experimentally. For first-order reactions, half-life is constant and independent of initial concentration. The Arrhenius equation models exponential rate acceleration with temperature.',
    keyConcepts: [
      { term: 'Order of Reaction', detail: 'The sum of the powers of concentration terms of reactants in the experimentally determined rate law: Rate = k [A]ˣ [B]ʸ (Order = x + y).' },
      { term: 'First-Order Integrated Rate Law', detail: 'k = (2.303 / t) · log₁₀([R]₀ / [R]) where [R]₀ is initial concentration and [R] is remaining concentration.' },
      { term: 'First-Order Half-Life (t_½)', detail: 't_½ = 0.693 / k (completely independent of initial reactant concentration [R]₀).' },
      { term: 'Arrhenius Equation', detail: 'k = A · e^(−E_a / RT) where A is frequency factor and E_a is activation energy.' },
      { term: 'Catalyst Mechanism', detail: 'A catalyst accelerates reaction rates by providing an alternative reaction pathway with lower Activation Energy (E_a).' },
    ],
    importantPoints: [
      'Radioactive nuclear decay follows exact First-Order chemical kinetics: N(t) = N₀ · e^(−λt).',
      'Zero-order reactions (e.g., decomposition of NH₃ on hot Pt catalyst at high pressure) proceed at constant speed: rate = k.',
      'A reaction rate roughly DOUBLES for every 10 °C rise in temperature due to an exponential surge in molecules possessing threshold activation energy.',
      'Pseudo-first-order reactions occur when one reactant is in vast excess (e.g., acid hydrolysis of ethyl acetate in water).',
    ],
    formulas: [
      {
        name: 'First-Order Rate & Half-Life',
        expression: 'k = (2.303 ÷ t) × log₁₀([R]₀ ÷ [R])  and  t_½ = 0.693 ÷ k',
        description: 'First order kinetics equations.',
      },
      {
        name: 'Arrhenius Two-Temperature Equation',
        expression: 'log₁₀(k₂ ÷ k₁) = (E_a ÷ [2.303 × R]) × ([T₂ − T₁] ÷ [T₁ × T₂])',
        description: 'Activation energy calculation from rate constants at T₁ and T₂.',
      },
    ],
    variables: [
      { symbol: 'k', name: 'Rate Constant', unit: 's⁻¹ (1st order) or mol/(L·s) (0 order)', description: 'Specific reaction rate.' },
      { symbol: 'E_a', name: 'Activation Energy', unit: 'kJ/mol', description: 'Minimum energy barrier to react.' },
      { symbol: 't_½', name: 'Half-Life', unit: 'seconds or min', description: 'Time for 50% reactant consumption.' },
    ],
    examples: [
      {
        title: 'First-Order Radioactive Decomposition Time',
        scenario: 'A first-order reaction has a rate constant k = 1.15 × 10⁻³ s⁻¹. How long will 5.0 g of this reactant take to reduce to 3.0 g?',
        steps: ['[R]₀ = 5.0 g, [R] = 3.0 g, k = 1.15 × 10⁻³ s⁻¹', 'Formula: t = (2.303 / k) × log₁₀([R]₀ / [R])', 't = (2.303 / 1.15 × 10⁻³) × log₁₀(5.0 / 3.0) = 2002.6 × log₁₀(1.667)', 't = 2002.6 × 0.2219 = 444.4 seconds'],
        answer: 'Time taken = 444.4 seconds (~7.4 minutes)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Show that for a first-order reaction, the time required for 99% completion is twice the time required for 90% completion.',
        hint: 'Use t = (2.303/k) log(100/1) for 99% and t = (2.303/k) log(100/10) for 90%.',
        answer: 't_99% = (2.303/k) log(100) = (2.303/k)(2); t_90% = (2.303/k) log(10) = (2.303/k)(1); hence t_99% = 2 × t_90% (Proved!).',
      },
    ],
    applications: [
      { icon: '⏳', title: 'Carbon-14 Archaeological Dating', description: 'First-order nuclear half-life of C-14 (t_½ = 5,730 years) determines age of ancient wooden artifacts and bones.' },
      { icon: '💊', title: 'Pharmacokinetics Drug Half-Life', description: 'Doctors calculate daily tablet dosage schedules based on first-order drug clearance half-life in human bloodstream.' },
    ],
    commonMistakes: [
      { wrong: 'Molecularity of a reaction can be zero or fractional like order of reaction.', right: 'Molecularity is the number of colliding reactant molecules in an elementary step and MUST be a positive integer (1, 2, 3); it can NEVER be zero or fractional!' },
    ],
    didYouKnow: 'Svante Arrhenius proposed his famous activation energy equation in 1889 by realizing that only high-energy molecular collisions with energy ≥ E_a can overcome the transition state barrier!',
    keyTakeaway: 'Reaction rates depend on concentration and temperature; first-order half-life is constant and the Arrhenius equation links rate to activation energy.',
  },
  {
    id: 'c12-chem-coordination-compounds',
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Coordination Compounds & Crystal Field Theory (CFT)',
    description: 'Master Werner’s coordination theory, ligands (denticity & chelates), IUPAC nomenclature, isomerism (structural & stereo), and Crystal Field Theory (octahedral Δ_o and tetrahedral Δ_t splitting).',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [9],
    tags: ['coordination compounds', 'werner theory', 'ligands', 'chelating ligand', 'iupac nomenclature', 'crystal field theory', 'cft', 'spectrochemical series', 'd-d transitions', 'isomerism'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Apply Werner’s Theory: primary ionizable valency (oxidation state) vs secondary non-ionizable valency (coordination number)',
      'Classify ligands by denticity (monodentate, bidentate like oxalate/en, polydentate EDTA⁴⁻, ambidentate NO₂⁻/SCN⁻) and explain the Chelate Effect',
      'Write systematic IUPAC names and chemical formulas for cationic, anionic, and neutral coordination complexes',
      'Explain Crystal Field Theory (CFT): splitting of degenerate d-orbitals into t_2g and e_g in octahedral fields (Δ_o) and explain colors due to d-d transitions',
    ],
    overview:
      'Coordination compounds contain a central transition metal atom or ion bound to surrounding electron-donating ions or molecules called ligands via coordinate covalent bonds. Crystal Field Theory (CFT) treats ligands as point charges that split degenerate d-orbitals into t_2g and e_g sets, explaining vivid complex colors, magnetic moments, and stability.',
    keyConcepts: [
      { term: 'Coordination Number', detail: 'The total number of ligand donor atoms directly bonded to the central metal ion (commonly 4 or 6).' },
      { term: 'Chelate Ligand', detail: 'A di- or polydentate ligand that binds via two or more donor atoms simultaneously, forming stable ring structures (e.g., [Co(en)₃]³⁺).' },
      { term: 'Ambidentate Ligand', detail: 'A ligand that can coordinate through either of two different donor atoms (e.g., −NO₂⁻ nitro vs −ONO⁻ nitrito; −SCN⁻ vs −NCS⁻).' },
      { term: 'Crystal Field Splitting (Δ_o)', detail: 'The energy gap between lower energy t_2g (d_xy, d_yz, d_xz) and higher energy e_g (d_x²-y², d_z²) orbitals in an octahedral complex.' },
      { term: 'Spectrochemical Series', detail: 'An experimental arrangement of ligands in order of increasing crystal field splitting power: I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO.' },
    ],
    importantPoints: [
      'Strong field ligands (CN⁻, CO) cause large Δ_o > Pairing Energy (P), forcing electrons to pair up to form low-spin diamagnetic complexes.',
      'Weak field ligands (F⁻, Cl⁻, H₂O) have Δ_o < P, resulting in high-spin paramagnetic complexes.',
      'The vivid colors of coordination complexes (e.g., blue [Cu(H₂O)₄]²⁺) arise from absorption of visible light triggering d-d electron transitions.',
      'EDTA⁴⁻ is a hexadentate chelating ligand used in medical lead poisoning therapy and water hardness estimation.',
    ],
    formulas: [
      {
        name: 'Spin-Only Magnetic Moment',
        expression: 'μ_s = √[n(n + 2)] Bohr Magnetons (BM)',
        description: 'n = number of unpaired d-electrons.',
      },
      {
        name: 'Tetrahedral vs Octahedral Splitting',
        expression: 'Δ_t = (4 ÷ 9) × Δ_o',
        description: 'Tetrahedral splitting is smaller than octahedral.',
      },
    ],
    variables: [
      { symbol: 'Δ_o', name: 'Octahedral Splitting Energy', unit: 'kJ/mol or cm⁻¹', description: 'Crystal field energy gap.' },
      { symbol: 'μ_s', name: 'Magnetic Moment', unit: 'Bohr Magneton (BM)', description: 'Paramagnetic strength.' },
    ],
    examples: [
      {
        title: 'IUPAC Naming of [Co(NH₃)₅Cl]Cl₂',
        scenario: 'Determine the oxidation state of Cobalt and write the IUPAC name for [Co(NH₃)₅Cl]Cl₂.',
        steps: ['Oxidation State: Co + 5(0) + 1(−1) + 2(−1) = 0 ⇒ Co = +3', 'Ligands: 5 ammine (NH₃) + 1 chlorido (Cl⁻), listed alphabetically', 'Cationic complex name: Pentaamminechloridocobalt(III)', 'Counter anion: chloride'],
        answer: 'Pentaamminechloridocobalt(III) chloride',
      },
    ],
    practiceQuestions: [
      {
        question: 'Calculate the spin-only magnetic moment of [Fe(H₂O)₆]²⁺ complex. (Atomic number of Fe = 26; H₂O is weak field ligand)',
        hint: 'Fe²⁺ is 3d⁶; with weak field H₂O, configuration is t_2g⁴ e_g² having n = 4 unpaired electrons. Use μ = √[n(n+2)].',
        answer: 'μ = √[4(4+2)] = √24 ≈ 4.90 Bohr Magnetons (BM).',
      },
    ],
    applications: [
      { icon: '💊', title: 'Cisplatin Anticancer Chemotherapy', description: 'Cis-[Pt(NH₃)₂Cl₂] cross-links DNA strands in cancer cells to treat ovarian and testicular carcinomas.' },
      { icon: '🩸', title: 'Hemoglobin & Chlorophyll Metal Complexes', description: 'Hemoglobin is an Fe²⁺ porphyrin complex transporting O₂; Chlorophyll is a Mg²⁺ porphyrin complex harvesting sunlight.' },
    ],
    commonMistakes: [
      { wrong: 'Listing ligands in order of their charge when writing IUPAC complex names.', right: 'Ligands MUST ALWAYS be written in strict ALPHABETICAL ORDER regardless of their charge!' },
    ],
    didYouKnow: 'Swiss chemist Alfred Werner synthesized and resolved optical enantiomers of purely inorganic cobalt complexes lacking any carbon atoms in 1911, proving coordination geometry and winning the 1913 Nobel Prize!',
    keyTakeaway: 'Coordination complexes bind ligands to transition metals; Crystal Field Theory explains d-orbital splitting, vivid colors, and magnetic properties.',
  },
  {
    id: 'c12-chem-haloalkanes-haloarenes-mechanisms',
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Haloalkanes and Haloarenes: SN1 vs SN2 Mechanisms',
    description: 'Master nucleophilic substitution mechanisms (SN1 unimolecular carbocation vs SN2 bimolecular backside attack with Walden inversion), chirality, optical activity, and elimination reactions.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [10],
    tags: ['organic chemistry', 'haloalkanes', 'haloarenes', 'sn1 mechanism', 'sn2 mechanism', 'carbocation', 'walden inversion', 'chirality', 'enantiomers', 'racemisation', 'zaitsev rule'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Compare the SN2 Mechanism (bimolecular, concerted one-step, backside nucleophilic attack, 100% Walden inversion; 1° > 2° > 3°) with the SN1 Mechanism (unimolecular, two-step, carbocation intermediate, racemisation; 3° > 2° > 1°)',
      'Explain Chirality, Asymmetric carbon centers, Enantiomers (non-superimposable mirror images), and Optical Activity using polarimeters',
      'Apply Zaitsev’s Rule for dehydrohalogenation elimination reactions (E2/E1 forming the more substituted alkene)',
      'Explain the low reactivity of Haloarenes (chlorobenzene) toward nucleophilic substitution due to resonance stabilization and sp² carbon hybridisation',
    ],
    overview:
      'Haloalkanes undergo nucleophilic substitution (S_N) where a nucleophile replaces a halide leaving group. S_N2 reactions proceed via a concerted single-step backside attack with complete stereochemical inversion (Walden Inversion), favored by primary halides. S_N1 reactions proceed via a planar carbocation intermediate yielding a racemic mixture, favored by tertiary halides.',
    keyConcepts: [
      { term: 'SN2 Mechanism', detail: 'Substitution Nucleophilic Bimolecular: One-step concerted mechanism with rate = k [Substrate] [Nucleophile], characterized by complete Walden inversion of configuration.' },
      { term: 'SN1 Mechanism', detail: 'Substitution Nucleophilic Unimolecular: Two-step mechanism via a planar carbocation intermediate with rate = k [Substrate], characterized by racemisation.' },
      { term: 'Chiral Carbon', detail: 'A sp³-hybridized carbon atom bonded to four entirely different atoms or groups, exhibiting non-superimposable mirror image enantiomerism.' },
      { term: 'Racemic Mixture', detail: 'An equimolar 50:50 mixture of two enantiomers showing zero net optical rotation due to mutual external compensation.' },
      { term: 'Zaitsev’s (Saytzeff) Rule', detail: 'In dehydrohalogenation elimination, the major alkene product is the one with the greater number of alkyl substituents attached to the double-bonded carbons.' },
    ],
    importantPoints: [
      'SN2 reactivity order: Methyl > 1° > 2° > 3° (governed by minimal steric hindrance).',
      'SN1 reactivity order: 3° > 2° > 1° > Methyl (governed by tertiary carbocation hyperconjugation stability).',
      'Polar protic solvents (H₂O, alcohol) favor SN1 by solvating carbocations; polar aprotic solvents (DMSO, acetone) favor SN2 by enhancing nucleophile reactivity.',
      'Chlorobenzene is unreactive toward nucleophilic substitution because the chlorine lone pair delocalizes via resonance, giving the C−Cl bond partial double bond character.',
    ],
    formulas: [
      {
        name: 'SN1 vs SN2 Kinetic Rate Laws',
        expression: 'SN2 Rate = k [R−X][Nu⁻]  |  SN1 Rate = k [R−X]',
        description: 'Bimolecular vs unimolecular rate laws.',
      },
    ],
    variables: [
      { symbol: '[R−X]', name: 'Alkyl Halide Substrate', unit: 'mol/L', description: 'Concentration of haloalkane.' },
      { symbol: '[Nu⁻]', name: 'Nucleophile', unit: 'mol/L', description: 'Attacking electron-rich species.' },
    ],
    examples: [
      {
        title: 'Comparing SN1 vs SN2 Hydrolysis of Butyl Chlorides',
        scenario: 'Explain why 1-chlorobutane reacts with aqueous KOH via SN2 while 2-chloro-2-methylpropane (tert-butyl chloride) reacts via SN1.',
        steps: ['1-chlorobutane is a primary (1°) halide with minimal steric hindrance, allowing backside OH⁻ attack in a single-step SN2 path', 'tert-butyl chloride is a tertiary (3°) halide where bulky methyl groups block backside attack', 'However, loss of Cl⁻ generates a stable 3° carbocation [(CH₃)₃C⁺] stabilized by 9 hyperconjugative structures, proceeding via SN1'],
        answer: 'Primary halide reacts via SN2 (low steric hindrance); tertiary halide reacts via SN1 (stable carbocation).',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which compound in each of the following pairs will react faster in an SN2 reaction with OH⁻: (a) CH₃Br or CH₃I, (b) (CH₃)₃CCl or CH₃Cl?',
        hint: '(a) Iodine is a better leaving group than Bromine; (b) Methyl halide has vastly lower steric hindrance than tertiary.',
        answer: '(a) CH₃I reacts faster (better I⁻ leaving group); (b) CH₃Cl reacts faster (minimal steric hindrance).',
      },
    ],
    applications: [
      { icon: '💊', title: 'Single-Enantiomer Drug Synthesis', description: 'Chiral synthesis of pharmaceutical drugs (e.g., S-Ibuprofen) avoids toxic inactive enantiomers (like Thalidomide disaster).' },
      { icon: '🛡️', title: 'Teflon & Fluorochemical Polymers', description: 'Polymerization of poly-halogenated monomers produces non-reactive heat-resistant Teflon (PTFE).' },
    ],
    commonMistakes: [
      { wrong: 'SN1 reactions produce 100% inverted stereochemical configuration.', right: 'SN2 produces 100% INVERSION; SN1 produces RACEMISATION (a 50:50 mixture of retention and inversion due to planar carbocations)!' },
    ],
    didYouKnow: 'Paul Walden discovered the stereochemical inversion of configuration in 1896 (Walden Inversion), where nucleophilic attack flips the 3D molecular bonds like an umbrella turning inside out in a storm!',
    keyTakeaway: 'Haloalkanes undergo nucleophilic substitution: SN2 occurs with Walden inversion (1° halides) and SN1 via carbocations (3° halides).',
  },

  /* ========================================================================= */
  /* CLASS 12 - BIOLOGY (5 Topics)                                             */
  /* ========================================================================= */
  {
    id: 'c12-bio-principles-of-inheritance-variation',
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Principles of Inheritance and Variation',
    description: 'Master Chromosomal Theory of Inheritance (Sutton & Boveri), Linkage and Recombination (T.H. Morgan in Drosophila), sex linkage, and human genetic disorders (Pedigree Analysis).',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [5],
    tags: ['genetics', 'chromosomal theory', 'morgan', 'drosophila', 'linkage', 'recombination', 'genetic mapping', 'pedigree analysis', 'hemophilia', 'sickle cell anemia', 'down syndrome'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain the Chromosomal Theory of Inheritance (Sutton and Boveri, 1902) aligning Mendelian genes with homologous chromosomes',
      'Analyze T.H. Morgan’s Drosophila melanogaster experiments demonstrating Linkage and Recombination frequency',
      'Construct and interpret human Pedigree Charts tracking autosomal and sex-linked traits across generations',
      'Analyze Mendelian genetic disorders (Hemophilia, Sickle-cell Anemia, Phenylketonuria, Thalassemia) and Chromosomal disorders (Down’s, Turner’s, Klinefelter’s syndromes)',
    ],
    overview:
      'Genetics investigates inheritance and variation across generations. Walter Sutton and Theodor Boveri noted that chromosome behavior parallels Mendelian gene segregation. Thomas Hunt Morgan proved that genes located close together on the same chromosome are linked and do not assort independently, establishing chromosome linkage maps.',
    keyConcepts: [
      { term: 'Chromosomal Theory of Inheritance', detail: 'Genes are located at specific linear loci on chromosomes, and homologous chromosome segregation during meiosis accounts for Mendelian inheritance.' },
      { term: 'Linkage', detail: 'The physical association of two or more genes located on the same chromosome that tend to be inherited together without independent assortment.' },
      { term: 'Recombination Frequency', detail: 'The percentage of recombinant offspring resulting from meiotic crossing over (1% recombination = 1 centimorgan map unit).' },
      { term: 'Sickle-Cell Anemia', detail: 'An autosomal recessive point mutation where GAG codon mutates to GUG, substituting Glutamic acid with Valine at position 6 of the β-globin chain.' },
      { term: 'Down’s Syndrome (Trisomy 21)', detail: 'A chromosomal aneuploidy caused by non-disjunction yielding an extra chromosome 21 (total 47 chromosomes).' },
    ],
    importantPoints: [
      'T.H. Morgan chose Drosophila (fruit fly) because it breeds easily in lab on simple synthetic medium, has a 2-week life cycle, and clear sex dimorphism.',
      'Hemophilia is an X-linked recessive bleeding disorder where males (XʰY) are affected and heterozygous females (XᴴXʰ) are asymptomatic carriers.',
      'Klinefelter’s Syndrome (47, XXY) causes sterile males with gynaecomastia; Turner’s Syndrome (45, X0) causes sterile females with rudimentary ovaries.',
      'Alfred Sturtevant used recombination frequencies between linked genes to construct the world’s first genetic chromosome map.',
    ],
    formulas: [
      {
        name: 'Recombination Frequency',
        expression: 'Recombination % = (Number of Recombinant Offspring ÷ Total Offspring) × 100',
        description: 'Calculates genetic distance in map units (centiMorgans).',
      },
    ],
    variables: [
      { symbol: 'cM', name: 'centiMorgan', unit: 'map unit', description: '1 cM = 1% meiotic recombination frequency.' },
    ],
    examples: [
      {
        title: 'Molecular Basis of Sickle-Cell Anemia',
        scenario: 'Explain the exact point mutation causing Sickle-Cell Anemia and why it causes RBC distortion under low oxygen.',
        steps: ['Single base substitution in DNA: CTC mutates to CAC on β-globin gene', 'mRNA transcription produces GUG codon instead of standard GAG', 'Translates into Valine (hydrophobic) instead of Glutamic acid (hydrophilic) at position 6 of β-globin', 'Under low oxygen tension, mutant HbS polymerizes into fibrous crystals, distorting round RBCs into rigid sickle shapes'],
        answer: 'GAG to GUG point mutation substitutes Glu with Val at position 6 of β-chain.',
      },
    ],
    practiceQuestions: [
      {
        question: 'A hemophilic man marries a normal homozygous woman. What percentage of their sons and daughters will be affected with hemophilia?',
        hint: 'Father is XʰY; Mother is XᴴXᴴ. Daughters receive Xʰ from father and Xᴴ from mother; Sons receive Y from father and Xᴴ from mother.',
        answer: '0% of sons affected (100% normal XᴴY); 0% of daughters affected (100% carrier daughters XᴴXʰ).',
      },
    ],
    applications: [
      { icon: '🧬', title: 'Pre-implantation Genetic Diagnosis (PGD)', description: 'Screens in vitro embryos for cystic fibrosis and sickle cell mutations prior to uterine implantation.' },
      { icon: '🔬', title: 'Genome-Wide Association Studies (GWAS)', description: 'Uses genetic linkage mapping to identify disease-susceptibility gene loci for diabetes and Alzheimer’s.' },
    ],
    commonMistakes: [
      { wrong: 'Genes that are linked on the same chromosome always assort independently with a 9:3:3:1 ratio.', right: 'Tightly linked genes DO NOT assort independently; they violate Mendelian ratios and inherit together unless separated by crossing over!' },
    ],
    didYouKnow: 'Thomas Hunt Morgan was awarded the 1933 Nobel Prize in Physiology or Medicine for establishing the chromosome theory of heredity using Drosophila fruit flies in his famous "Fly Room" at Columbia University!',
    keyTakeaway: 'Genes reside on chromosomes; linked genes inherit together, while point mutations and chromosomal non-disjunction cause genetic disorders.',
  },
  {
    id: 'c12-bio-molecular-basis-of-inheritance',
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Molecular Basis of Inheritance: DNA, Transcription & Lac Operon',
    description: 'Master DNA structure, Meselson-Stahl semi-conservative replication, transcription (RNA Polymerase), universal genetic code, translation (tRNA), and the Lac Operon gene regulation.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [6],
    tags: ['dna', 'replication', 'meselson stahl', 'transcription', 'promoter', 'rna polymerase', 'genetic code', 'trna', 'translation', 'lac operon', 'human genome project'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain Hershey-Chase experiment proving DNA is the genetic material and Meselson-Stahl experiment proving Semi-Conservative Replication (¹⁵N/¹⁴N)',
      'Describe the enzymatic machinery of DNA replication (Helicase, DNA Polymerase III, RNA primase, Okazaki fragments, DNA Ligase)',
      'Explain transcription in prokaryotes and eukaryotes (Promoter, RNA Polymerase, post-transcriptional capping, tailing, and splicing of introns)',
      'Characterize the Genetic Code (triplet, degenerate, unambiguous, universal, AUG start codon) and translation mechanism at ribosomes',
      'Explain transcriptional gene regulation in the prokaryotic Lac Operon (Jacob and Monod model: operator, repressor, inducer lactose, β-galactosidase)',
    ],
    overview:
      'Molecular biology explains the Central Dogma: Genetic information flows from DNA → (Transcription) → mRNA → (Translation) → Functional Proteins. DNA replicates semi-conservatively. In prokaryotes, gene expression is dynamically regulated by operons (e.g., Lac Operon) in response to environmental nutrient availability.',
    keyConcepts: [
      { term: 'Semi-Conservative Replication', detail: 'Each newly synthesized daughter DNA molecule retains one intact parent template strand and one newly synthesized strand (Meselson and Stahl, 1958).' },
      { term: 'Okazaki Fragments', detail: 'Short, discontinuously synthesized DNA segments on the lagging template strand (5′→3′) sealed together by DNA Ligase.' },
      { term: 'Central Dogma', detail: 'The fundamental unidirectional flow of biological genetic information: DNA ──(Transcription)──> RNA ──(Translation)──> Protein (Francis Crick, 1958).' },
      { term: 'Genetic Code', detail: '64 triplet codons encoding 20 amino acids; AUG codes for Methionine (initiator); UAA, UAG, UGA are stop codons.' },
      { term: 'Lac Operon', detail: 'An inducible polycistronic bacterial operon where lactose (inducer) binds and inactivates the Lac repressor protein, permitting transcription of lacZ, lacY, and lacA enzymes.' },
    ],
    importantPoints: [
      'Hershey and Chase used radioactive ³²P (labeled DNA) and ³⁵S (labeled protein coats) in T2 bacteriophages to prove DNA enters bacterial host cells.',
      'DNA Polymerase can add nucleotides ONLY in the 5′ → 3′ direction, requiring an RNA primer synthesized by Primase.',
      'In eukaryotes, primary hnRNA transcripts contain non-coding introns spliced out by spliceosomes leaving mature coding exons.',
      'tRNA acts as the adapter molecule with an anticodon loop recognizing mRNA codons and an amino acid acceptor stem.',
    ],
    formulas: [
      {
        name: 'Genetic Code Capacity',
        expression: '4³ = 64 Triplet Codons (61 Sense Codons + 3 Stop Codons: UAA, UAG, UGA)',
        description: 'Universal genetic code combinations.',
      },
    ],
    variables: [
      { symbol: 'AUG', name: 'Start Codon', unit: 'amino acid', description: 'Codes for Methionine (initiator).' },
      { symbol: 'bp', name: 'Base Pairs', unit: 'length', description: 'Human diploid genome contains 6.6 × 10⁹ bp.' },
    ],
    examples: [
      {
        title: 'Regulation of the Lac Operon in the Presence of Lactose',
        scenario: 'Explain what happens when lactose is added to an E. coli bacterial culture medium.',
        steps: ['Lactose (allolactose) enters bacterial cells and acts as an inducer molecule', 'Lactose binds to the active Lac Repressor protein synthesized by the i-gene', 'Inducer-repressor binding induces a conformational change that prevents the repressor from binding to the Operator (O) region', 'RNA Polymerase freely binds the Promoter and transcribes the polycistronic structural genes lacZ, lacY, lacA', 'Synthesizes β-galactosidase, permease, and transacetylase to digest lactose for energy'],
        answer: 'Lactose inactivates the repressor, turning the operon ON to transcribe digestive enzymes.',
      },
    ],
    practiceQuestions: [
      {
        question: 'If a double-stranded DNA molecule has 20% Cytosine, calculate the percentage of Adenine according to Chargaff’s Rule.',
        hint: 'Chargaff’s Rule: %G = %C and %A = %T; %A + %T + %G + %C = 100%.',
        answer: '30% Adenine  (%G = 20% ⇒ %G+%C = 40% ⇒ %A+%T = 60% ⇒ %A = 30%).',
      },
    ],
    applications: [
      { icon: '🧬', title: 'CRISPR-Cas9 Gene Editing', description: 'Engineered guide RNA directs Cas9 endonuclease to cut and edit precise mutated DNA sequences in human genetic disorders.' },
      { icon: '💉', title: 'mRNA Vaccine Platforms', description: 'Synthetic mRNA encapsulated in lipid nanoparticles (COVID-19 vaccines) instructs human ribosomes to produce viral spike antigens.' },
    ],
    commonMistakes: [
      { wrong: 'RNA Polymerase synthesizes RNA in the 3′ to 5′ direction.', right: 'Like DNA polymerase, RNA Polymerase synthesizes new nucleic acid strands STRICTLY in the 5′ → 3′ direction!' },
    ],
    didYouKnow: 'The Human Genome Project (1990–2003) sequenced all 3.2 billion base pairs of human DNA, discovering that humans possess only about 20,000–25,000 protein-coding genes: far fewer than originally expected!',
    keyTakeaway: 'The Central Dogma governs life: DNA replicates semi-conservatively, transcribes to mRNA, and translates via triplet codons into functional proteins.',
  },
  {
    id: 'c12-bio-biotechnology-principles-processes',
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Biotechnology: Principles and Recombinant DNA Technology',
    description: 'Master Recombinant DNA (rDNA) technology, restriction endonucleases (molecular scissors), cloning vectors (pBR322), agarose gel electrophoresis, PCR, and bioreactors.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [11],
    tags: ['biotechnology', 'recombinant dna', 'restriction enzymes', 'palindromic sequence', 'dna ligase', 'pbr322', 'selectable marker', 'gel electrophoresis', 'pcr', 'bioreactor'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Outline the core tools of Genetic Engineering: Restriction Endonucleases, DNA Ligase, and Polymerase',
      'Explain how Restriction Endonucleases (e.g., EcoRI) recognize palindromic nucleotide sequences to produce sticky ends',
      'Describe Agarose Gel Electrophoresis: separating negatively charged DNA fragments by size toward the anode',
      'Analyze plasmid cloning vectors (pBR322: ori, amp^R, tet^R selectable markers, insertional inactivation)',
      'Explain the 3 steps of Polymerase Chain Reaction (PCR: Denaturation 94°C, Annealing 54°C, Extension 72°C using Taq polymerase) and industrial Bioreactors',
    ],
    overview:
      'Biotechnology uses biological agents and recombinant DNA (rDNA) technology to manufacture valuable industrial and medical products. Restriction endonucleases cut DNA at specific palindromic recognition sites. Gene inserts are joined into plasmid cloning vectors via DNA ligase, transformed into competent host cells, and scaled up in industrial stirred-tank bioreactors.',
    keyConcepts: [
      { term: 'Restriction Endonuclease', detail: 'Bacterial enzymes that cut double-stranded DNA at specific palindromic nucleotide sequences, generating cohesive "sticky ends" (e.g., EcoRI: 5′-GAATTC-3′).' },
      { term: 'Cloning Vector', detail: 'A self-replicating DNA molecule (plasmid or bacteriophage) used as a vehicle to transfer foreign target genetic material into a host cell (e.g., pBR322).' },
      { term: 'Agarose Gel Electrophoresis', detail: 'A technique separating negatively charged DNA fragments by size through an agarose gel matrix toward the positive anode (visualized with Ethidium Bromide under UV light).' },
      { term: 'Insertional Inactivation', detail: 'Recombinant selection where foreign gene insertion into an antibiotic resistance gene (e.g., tet^R or lacZ) inactivates it, distinguishing recombinants from non-recombinants.' },
      { term: 'Polymerase Chain Reaction (PCR)', detail: 'An in vitro technique invented by Kary Mullis in 1983 that exponentially amplifies a target DNA sequence billions of times across automated thermal cycles.' },
    ],
    importantPoints: [
      'EcoRI cuts the palindrome: 5′-G↓AATTC-3′ and 3′-CTTAA↑G-5′.',
      'DNA fragments are negatively charged (phosphate backbone) and migrate toward the positive anode in electrophoresis; smaller fragments move faster and further.',
      'Taq DNA Polymerase is isolated from the thermophilic bacterium Thermus aquaticus, remaining active at 95 °C during PCR denaturation.',
      'Stirred-tank bioreactors provide optimal operating conditions (temperature, pH, dissolved oxygen, nutrients) to culture recombinant cells at thousands of litres scale.',
    ],
    formulas: [
      {
        name: 'PCR DNA Amplification',
        expression: 'Amplified DNA Copies = 2ⁿ  (where n = number of thermal cycles)',
        description: '30 cycles yields 2³⁰ ≈ 1.07 × 10⁹ billion-fold amplification.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'PCR Thermal Cycles', unit: 'integer', description: 'Number of amplification rounds.' },
    ],
    examples: [
      {
        title: 'Selection of Recombinants via Blue-White Screening',
        scenario: 'Explain how insertional inactivation of the lacZ gene allows rapid visual screening of recombinant bacterial colonies on X-gal plates.',
        steps: ['Vector contains the lacZ gene encoding β-galactosidase enzyme', 'Foreign DNA insert is ligated into the coding sequence of lacZ, disrupting and inactivating the enzyme (insertional inactivation)', 'Non-recombinant colonies retain functional β-galactosidase, hydrolyzing X-gal substrate into BLUE colonies', 'Recombinant colonies have inactivated lacZ, failing to digest X-gal and forming WHITE colonies'],
        answer: 'Recombinant colonies appear white; non-recombinants appear blue on X-gal agar.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What are the 3 sequential temperature steps in one cycle of Polymerase Chain Reaction (PCR)?',
        hint: 'Think about strand separation, primer binding, and enzymatic extension.',
        answer: '1. Denaturation (94–96 °C); 2. Annealing of primers (50–56 °C); 3. Extension by Taq Polymerase (72 °C).',
      },
    ],
    applications: [
      { icon: '💉', title: 'Recombinant Human Insulin (Humulin)', description: 'Genetically engineered E. coli synthesize separate insulin A and B peptide chains, linked by disulfide bonds to treat diabetes without animal allergies.' },
      { icon: '🧪', title: 'Forensic DNA Fingerprinting', description: 'PCR amplifies minute traces of crime-scene blood/hair DNA for forensic STR gel electrophoresis identification.' },
    ],
    commonMistakes: [
      { wrong: 'DNA fragments are positively charged and move toward the cathode in gel electrophoresis.', right: 'DNA has a NEGATIVELY CHARGED phosphate backbone and ALWAYS migrates toward the POSITIVE ANODE!' },
    ],
    didYouKnow: 'Kary Mullis conceived the concept of the Polymerase Chain Reaction (PCR) during a late-night drive through the mountains of Northern California in 1983, winning the 1993 Nobel Prize in Chemistry!',
    keyTakeaway: 'Recombinant DNA technology cuts DNA with restriction enzymes, clones genes into plasmid vectors, amplifies via PCR, and cultures in bioreactors.',
  },
  {
    id: 'c12-bio-biotechnology-and-its-applications',
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Biotechnology and its Applications: Medicine & Agriculture',
    description: 'Explore agricultural applications (Bt crops, RNA interference pest resistance), medical biotechnology (Humulin, Gene Therapy for ADA, Molecular Diagnostics), transgenic animals, and biosafety/biopiracy.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [12],
    tags: ['biotechnology applications', 'bt cotton', 'cry proteins', 'rna interference', 'rnai', 'humulin', 'gene therapy', 'ada deficiency', 'elisa', 'transgenic animals', 'biopiracy'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Explain how Bt Cotton engineering using Bacillus thuringiensis cry genes grants biological resistance against bollworm pests',
      'Explain RNA Interference (RNAi) gene silencing used to protect tobacco plant roots against nematode Meloidogyne incognita',
      'Describe recombinant human insulin (Humulin by Eli Lilly, 1983) and clinical Gene Therapy curing ADA enzyme deficiency in a 4-year-old girl',
      'Evaluate modern molecular diagnostics (PCR, ELISA) and address ethical issues: GEAC regulatory approval and Biopiracy (Basmati rice patent disputes)',
    ],
    overview:
      'Biotechnology has transformed modern therapeutics and agriculture. Transgenic Bt crops produce targeted insecticidal crystal proteins that eliminate toxic pesticide spraying. Recombinant therapeutics produce bio-identical human hormones without animal allergies. Gene therapy corrects hereditary genetic defects by inserting functional copies into patient somatic cells.',
    keyConcepts: [
      { term: 'Bt Cotton', detail: 'Transgenic cotton engineered with cryIAc and cryIIAb genes from soil bacterium Bacillus thuringiensis that produce inactive protoxins converted to active lethal toxins in alkaline insect gut pH.' },
      { term: 'RNA Interference (RNAi)', detail: 'A cellular defense mechanism where double-stranded RNA (dsRNA) silences specific mRNA translation via the Dicer-RISC enzyme complex.' },
      { term: 'Gene Therapy', detail: 'The medical technique of replacing or supplementing a mutated disease-causing gene with a functional healthy gene (first performed in 1990 for ADA deficiency).' },
      { term: 'ELISA', detail: 'Enzyme-Linked Immunosorbent Assay: a diagnostic tool detecting minute antigen-antibody binding (used in early HIV and hepatitis screening).' },
      { term: 'Biopiracy', detail: 'The unauthorized commercial exploitation of bio-resources and traditional indigenous knowledge of developing nations without fair benefit sharing.' },
    ],
    importantPoints: [
      'Bt toxin crystals exist as harmless inactive protoxins in the bacterium; inside the alkaline midgut of insect larvae (pH > 8), the protein solubilizes, creating epithelial pores that cause insect lysis and death.',
      'Eli Lilly prepared Humulin in 1983 by synthesizing human insulin A and B chains separately in E. coli plasmids and combining them with chemical disulfide bonds.',
      'Transgenic cow "Rosie" (1997) produced humanized milk enriched with human alpha-lactalbumin (2.4 g/L) for newborn infants.',
      'In 1997, an American company patented Indian Basmati rice varieties, sparking international biopiracy revocations.',
    ],
    formulas: [
      {
        name: 'RNAi Gene Silencing',
        expression: 'Target mRNA + Complementary dsRNA ──(RISC Complex)──> mRNA Cleavage (No Translation)',
        description: 'Post-transcriptional gene silencing.',
      },
    ],
    variables: [
      { symbol: 'ADA', name: 'Adenosine Deaminase', unit: 'enzyme', description: 'Crucial for immune T-lymphocyte function.' },
    ],
    examples: [
      {
        title: 'Gene Therapy for ADA-Deficient SCID',
        scenario: 'Explain the protocol used in 1990 to treat a 4-year-old girl suffering from Severe Combined Immunodeficiency (SCID) due to ADA deficiency.',
        steps: ['Patient lymphocytes are extracted from blood and cultured in laboratory', 'A functional human ADA cDNA gene is inserted into a retroviral vector', 'Retrovirus introduces the functional ADA gene into the patient’s cultured lymphocytes', 'Genetically corrected lymphocytes are re-infused into the patient’s bloodstream', 'Since lymphocytes have finite lifespans, periodic infusions are required for lifetime management'],
        answer: 'Retroviral transfer of functional ADA cDNA into patient lymphocytes restores immune function.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does the Bt toxin protein not kill the bacterium Bacillus thuringiensis itself?',
        hint: 'What form does the crystal protein exist in inside the bacterium?',
        answer: 'The Bt toxin exists as an inactive harmless protoxin in the bacterium and activates ONLY in the alkaline pH environment of an insect’s gut.',
      },
    ],
    applications: [
      { icon: '🌾', title: 'Golden Rice Biofortification', description: 'Transgenic rice enriched with provitamin A (beta-carotene) combats childhood blindness and vitamin deficiencies in developing nations.' },
      { icon: '🩸', title: 'Molecular Diagnostics for Early Cancer', description: 'Ultra-sensitive real-time PCR identifies trace circulating tumor DNA (ctDNA) months before physical tumors appear.' },
    ],
    commonMistakes: [
      { wrong: 'Bt crops are poisonous to humans and cattle eating the crop foliage.', right: 'Bt toxins are 100% specific to insect gut receptors and require alkaline pH (> 8); human stomach acid (pH 2) safely digests Bt proteins as ordinary dietary protein!' },
    ],
    didYouKnow: 'Over 90% of all cotton grown in India today is transgenic Bt Cotton, which drastically reduced chemical insecticide spraying while doubling national cotton yields!',
    keyTakeaway: 'Biotechnology yields pest-resistant Bt crops, RNAi protection, recombinant insulin (Humulin), and life-saving gene therapies.',
  },
  {
    id: 'c12-bio-ecosystem-structure-energy-flow',
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Ecosystem: Structure, Function and Energy Flow',
    description: 'Master ecological productivity (GPP, NPP), decomposition, grazing vs detritus food chains, Lindeman’s 10% Energy Law, ecological pyramids, and ecological succession.',
    estimatedTime: 20,
    conceptId: 'photosynthesis',
    ncertChapters: [14],
    tags: ['ecosystem', 'productivity', 'gpp', 'npp', 'food chain', 'trophic levels', '10 percent law', 'ecological pyramids', 'inverted pyramids', 'ecological succession', 'climax community'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Define Ecosystem components (abiotic, biotic) and calculate Net Primary Productivity: NPP = GPP − R',
      'Explain the 5 stages of Decomposition: Fragmentation, Leaching, Catabolism, Humification, and Mineralization',
      'Apply Lindeman’s 10% Energy Law across trophic levels in Grazing Food Chains (GFC) and Detritus Food Chains (DFC)',
      'Construct Ecological Pyramids (Number, Biomass, Energy) and explain why the Pyramid of Energy is ALWAYS strictly upright',
      'Describe Ecological Succession (Primary vs Secondary, Hydrarch vs Xerarch succession to stable Climax Community)',
    ],
    overview:
      'An ecosystem is a functional structural unit of nature where biotic biological communities interact with their abiotic physical environment. Energy flows unidirectionally from solar radiation through primary producers to successive trophic levels following thermodynamic laws. Lindeman’s 10% Law dictates that only ~10% of energy transfers between successive trophic tiers.',
    keyConcepts: [
      { term: 'Gross Primary Productivity (GPP)', detail: 'The total rate of solar photosynthetic energy capture and organic matter production by producers.' },
      { term: 'Net Primary Productivity (NPP)', detail: 'The remaining available biomass stored by autotrophs after deducting respiratory metabolic losses: NPP = GPP − R.' },
      { term: '10% Law of Energy Flow', detail: 'Only approximately 10% of the energy entering a trophic level is assimilated and transferred to the next higher trophic level (Raymond Lindeman, 1942).' },
      { term: 'Pyramid of Energy', detail: 'A graphical model of energy flow across trophic levels; ALWAYS strictly upright because energy is dissipated as metabolic heat at every step.' },
      { term: 'Climax Community', detail: 'The final, stable, self-perpetuating ecological community in dynamic equilibrium with environmental climate (e.g., mature mesic forest).' },
    ],
    importantPoints: [
      'In oceans, the Pyramid of Biomass is INVERTED (spindle-shaped) because a tiny biomass of phytoplankton supports a huge standing biomass of zooplankton and fish.',
      'In terrestrial ecosystems, major energy flow occurs through the Detritus Food Chain (DFC) via decomposers (bacteria and fungi).',
      'In aquatic ecosystems, the Grazing Food Chain (GFC) is the major conduit for energy flow.',
      'Total annual net primary productivity of the entire biosphere is estimated to be ~170 billion tons of dry organic biomass (oceans contribute only 55 billion tons despite covering 70% of Earth!).',
    ],
    formulas: [
      {
        name: 'Net Primary Productivity',
        expression: 'NPP = GPP − R',
        description: 'NPP = Net biomass; GPP = Gross synthesis; R = Respiration loss.',
      },
      {
        name: 'Lindeman’s 10% Energy Transfer',
        expression: 'Energy at Trophic Level (n+1) ≈ 10% × Energy at Trophic Level (n)',
        description: '90% of energy is lost as heat and metabolic maintenance.',
      },
    ],
    variables: [
      { symbol: 'NPP', name: 'Net Primary Productivity', unit: 'g/m²/year or kcal/m²/year', description: 'Available trophic biomass.' },
      { symbol: 'GPP', name: 'Gross Primary Productivity', unit: 'g/m²/year', description: 'Total photosynthetic capture.' },
    ],
    examples: [
      {
        title: 'Calculating Energy at Tertiary Consumer Level',
        scenario: 'If 20,000 Joules of photosynthetic energy is captured by green plants (Producers), how much energy is available to Hawks (Tertiary Consumers) in the food chain: Plant → Grasshopper → Frog → Hawk?',
        steps: ['Producers (T₁): 20,000 J', 'Primary Consumers (T₂ - Grasshopper): 10% of 20,000 = 2,000 J', 'Secondary Consumers (T₃ - Frog): 10% of 2,000 = 200 J', 'Tertiary Consumers (T₄ - Hawk): 10% of 200 = 20 Joules'],
        answer: '20 Joules available to Hawks.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why can an ecological Pyramid of Energy never be inverted under any circumstances in nature?',
        hint: 'Consider the Second Law of Thermodynamics and energy loss during trophic transfer.',
        answer: 'Because energy is always lost as metabolic heat during transfer from one trophic level to the next; each higher level always receives less total energy than the level below it.',
      },
    ],
    applications: [
      { icon: '🌲', title: 'Carbon Credit Offset Markets', description: 'Measures forest Net Primary Productivity (NPP) to quantify atmospheric carbon sequestration for global carbon trading credits.' },
      { icon: '🐟', title: 'Sustainable Fisheries Quotas', description: 'Calculates marine food chain trophic transfer efficiencies to set maximum sustainable fish harvesting limits without ecosystem collapse.' },
    ],
    commonMistakes: [
      { wrong: 'Decomposition proceeds faster in cold, dry, anaerobic soil environments.', right: 'Decomposition is fastest in WARM, MOIST, AEROBIC soils; cold temperature and low oxygen drastically retard microbial enzyme decay!' },
    ],
    didYouKnow: 'Decomposers (soil bacteria and fungi) recycle over 90% of all dead organic matter in terrestrial ecosystems, returning vital mineral nutrients back to the soil!',
    keyTakeaway: 'Ecosystems channel solar energy through food webs (10% law); energy pyramids are strictly upright and climax communities stabilize succession.',
  },

  /* ========================================================================= */
  /* CLASS 12 - MATHEMATICS (5 Topics)                                         */
  /* ========================================================================= */
  {
    id: 'c12-math-relations-and-functions',
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Relations and Functions: Types and Bijections',
    description: 'Master Reflexive, Symmetric, Transitive relations, Equivalence Relations, One-One (Injective), Onto (Surjective), Bijective functions, composition (fog), and invertible functions.',
    estimatedTime: 22,
    conceptId: 'probability',
    ncertChapters: [1],
    tags: ['relations', 'functions', 'reflexive', 'symmetric', 'transitive', 'equivalence relation', 'injective', 'surjective', 'bijective', 'composite function', 'inverse function'],
    simulationId: 'derivative-explorer',
    learningObjectives: [
      'Classify relations: Reflexive (aRa ∀a), Symmetric (aRb ⇒ bRa), and Transitive (aRb & bRc ⇒ aRc), and define Equivalence Relations',
      'Determine Equivalence Classes [a] forming disjoint partitions of the domain set',
      'Test functions for Injectivity (One-One: f(x₁)=f(x₂) ⇒ x₁=x₂) and Surjectivity (Onto: Range = Codomain)',
      'Prove Bijectivity (One-One AND Onto) and find the Inverse Function f⁻¹: B → A such that f⁻¹(f(x)) = x',
    ],
    overview:
      'Advanced function theory investigates structural mappings between mathematical sets. A relation satisfying reflexivity, symmetry, and transitivity is an Equivalence Relation that partitions a set into disjoint equivalence classes. A function is Bijective if and only if it is both Injective (One-One) and Surjective (Onto), which is the necessary and sufficient condition for invertibility.',
    keyConcepts: [
      { term: 'Equivalence Relation', detail: 'A relation R on set A that is simultaneously Reflexive, Symmetric, and Transitive.' },
      { term: 'Injective Function (One-One)', detail: 'A function where distinct domain elements map to distinct codomain images: f(x₁) = f(x₂) implies x₁ = x₂.' },
      { term: 'Surjective Function (Onto)', detail: 'A function where every element of the codomain is the image of at least one domain element (Range = Codomain).' },
      { term: 'Bijective Function', detail: 'A function that is both One-One and Onto; possesses a unique two-sided inverse function f⁻¹.' },
      { term: 'Function Composition (g ∘ f)', detail: '(g ∘ f)(x) = g(f(x)) defined when Range(f) ⊆ Domain(g).' },
    ],
    importantPoints: [
      'Horizontal Line Test: A function is One-One if no horizontal line intersects its graph at more than one point.',
      'If f: A → B and g: B → C are bijections, then (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.',
      'A strictly increasing or strictly decreasing function (f′(x) > 0 or f′(x) < 0 everywhere) is always One-One (Injective).',
      'If n(A) = n(B) = n, the total number of bijective functions from A to B is n!.',
    ],
    formulas: [
      {
        name: 'Injectivity Condition',
        expression: 'f(x₁) = f(x₂)  ⟹  x₁ = x₂',
        description: 'Algebraic proof of One-One function.',
      },
      {
        name: 'Inverse Composition Property',
        expression: '(f⁻¹ ∘ f)(x) = I_A(x) = x  and  (f ∘ f⁻¹)(y) = I_B(y) = y',
        description: 'Identity mapping for invertible bijections.',
      },
    ],
    variables: [
      { symbol: 'f: A → B', name: 'Function Mapping', unit: 'mapping', description: 'Domain A to Codomain B.' },
      { symbol: 'f⁻¹', name: 'Inverse Function', unit: 'mapping', description: 'f⁻¹: B → A.' },
    ],
    examples: [
      {
        title: 'Proving Bijectivity and Finding Inverse',
        scenario: 'Prove that f: ℝ → ℝ defined by f(x) = 4x + 3 is a bijection and find its inverse function f⁻¹(x).',
        steps: ['Injectivity (One-One): Let f(x₁) = f(x₂) ⇒ 4x₁ + 3 = 4x₂ + 3 ⇒ 4x₁ = 4x₂ ⇒ x₁ = x₂ (Hence One-One)', 'Surjectivity (Onto): For any y ∈ ℝ, let y = 4x + 3 ⇒ 4x = y − 3 ⇒ x = (y − 3)/4 ∈ ℝ; f((y−3)/4) = 4((y−3)/4) + 3 = y (Hence Onto)', 'Since f is One-One and Onto, f is Bijective and invertible!', 'Inverse: y = 4x + 3 ⇒ x = (y − 3)/4 ⇒ f⁻¹(x) = (x − 3) / 4'],
        answer: 'f is Bijective; f⁻¹(x) = (x − 3) / 4',
      },
    ],
    practiceQuestions: [
      {
        question: 'Let R be a relation on the set ℤ of all integers defined by R = {(a, b) : 2 divides (a − b)}. Prove that R is an equivalence relation.',
        hint: 'Verify: 1. (a − a) = 0 is divisible by 2 (Reflexive); 2. 2 | (a − b) ⇒ 2 | (b − a) (Symmetric); 3. (a − b) + (b − c) = a − c is divisible by 2 (Transitive).',
        answer: 'Reflexive, Symmetric, and Transitive; hence R is an Equivalence Relation.',
      },
    ],
    applications: [
      { icon: '🔐', title: 'Symmetric Cryptographic Ciphers', description: 'Encryption functions must be strictly bijective bijections (E: Plaintext ↔ Ciphertext) so decryption (E⁻¹) recovers original data without ambiguity.' },
      { icon: '🔄', title: 'Coordinate Transformation Systems', description: 'Robotics kinematics uses bijective matrix transformations to map world coordinates to joint servo angles.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming f(x) = x² on ℝ is invertible.', right: 'f(x) = x² on ℝ is NOT invertible because it is neither One-One (f(−2) = f(2) = 4) nor Onto (Range [0, ∞) ≠ Codomain ℝ); domain must be restricted to [0, ∞)!' },
    ],
    didYouKnow: 'The notation f: A → B and the terms "Injective", "Surjective", and "Bijective" were popularized in the mid-20th century by the influential Nicolas Bourbaki group of French mathematicians!',
    keyTakeaway: 'Equivalence relations partition sets; bijective functions (One-One and Onto) establish reversible invertible mathematical mappings.',
  },
  {
    id: 'c12-math-inverse-trigonometric-functions',
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Inverse Trigonometric Functions',
    description: 'Master Principal Value Branches (domain & range of sin⁻¹x, cos⁻¹x, tan⁻¹x), negative arguments (sin⁻¹(−x) vs cos⁻¹(−x) = π − cos⁻¹x), and algebraic inverse identities.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [2],
    tags: ['inverse trigonometry', 'principal value branch', 'arcsin', 'arccos', 'arctan', 'domain', 'range', 'inverse identities', 'unit circle'],
    simulationId: 'unit-circle',
    learningObjectives: [
      'Define restricted domains and Principal Value Branches (PVB) making trigonometric functions bijective and invertible',
      'Memorize domains and ranges for the 6 inverse trigonometric functions (e.g., sin⁻¹x: [−1, 1] → [−π/2, π/2]; cos⁻¹x: [−1, 1] → [0, π])',
      'Evaluate exact principal values and apply negative argument rules: cos⁻¹(−x) = π − cos⁻¹x, sec⁻¹(−x) = π − sec⁻¹x',
      'Apply fundamental complementary identities: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, and tan⁻¹x + tan⁻¹y formula',
    ],
    overview:
      'Because standard trigonometric functions are periodic and many-to-one on ℝ, their domains must be restricted to standard Principal Value Branches to define unique single-valued Inverse Trigonometric Functions (arcsin, arccos, arctan). Inverse trigonometric relations play a vital role in integration calculus and triangle navigation.',
    keyConcepts: [
      { term: 'Principal Value Branch for sin⁻¹x', detail: 'Domain: [−1, 1]; Range (Principal Value): [−π/2, π/2].' },
      { term: 'Principal Value Branch for cos⁻¹x', detail: 'Domain: [−1, 1]; Range: [0, π].' },
      { term: 'Principal Value Branch for tan⁻¹x', detail: 'Domain: ℝ; Range: (−π/2, π/2).' },
      { term: 'Negative Argument Identities', detail: 'sin⁻¹(−x) = −sin⁻¹x;  tan⁻¹(−x) = −tan⁻¹x;  cos⁻¹(−x) = π − cos⁻¹x;  cot⁻¹(−x) = π − cot⁻¹x.' },
      { term: 'Complementary Angle Identity', detail: 'sin⁻¹x + cos⁻¹x = π / 2  (for all x ∈ [−1, 1]).' },
    ],
    importantPoints: [
      'sin⁻¹(sin θ) = θ ONLY when θ lies within the principal value interval [−π/2, π/2].',
      'cos⁻¹(cos θ) = θ ONLY when θ lies within [0, π].',
      'tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y) / (1 − xy)] provided xy < 1.',
      'sin⁻¹x does NOT mean 1 / sin x (which is cosec x); it represents the angle whose sine is x.',
    ],
    formulas: [
      {
        name: 'Complementary Angle Identities',
        expression: 'sin⁻¹x + cos⁻¹x = π/2  |  tan⁻¹x + cot⁻¹x = π/2  |  sec⁻¹x + cosec⁻¹x = π/2',
        description: 'Sum of complementary inverse trigonometric functions.',
      },
      {
        name: 'Addition of Arc-Tangents',
        expression: 'tan⁻¹x + tan⁻¹y = tan⁻¹([x + y] ÷ [1 − xy])  for xy < 1',
        description: 'Combines two inverse tangent angles.',
      },
    ],
    variables: [
      { symbol: 'sin⁻¹x', name: 'Arc-Sine', unit: 'radians', description: 'Angle in [−π/2, π/2] whose sine is x.' },
      { symbol: 'cos⁻¹x', name: 'Arc-Cosine', unit: 'radians', description: 'Angle in [0, π] whose cosine is x.' },
    ],
    examples: [
      {
        title: 'Evaluating sin⁻¹(sin(2π/3)) in Principal Range',
        scenario: 'Find the exact principal value of sin⁻¹(sin(2π/3)).',
        steps: ['2π/3 = 120° does NOT lie in the principal value branch [−π/2, π/2]', 'Express 2π/3 as (π − π/3)', 'sin(2π/3) = sin(π − π/3) = sin(π/3)', 'Now π/3 = 60° lies within [−π/2, π/2]', 'sin⁻¹(sin(π/3)) = π/3'],
        answer: 'Principal value = π/3',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the principal value of cos⁻¹(−½).',
        hint: 'Use cos⁻¹(−x) = π − cos⁻¹(x) with cos⁻¹(½) = π/3.',
        answer: '2π/3  (π − π/3 = 2π/3)',
      },
    ],
    applications: [
      { icon: '📐', title: 'Surveying Total Station Theodolites', description: 'Microprocessor calculates exact horizontal and vertical slope angles using θ = arctan(Δy / Δx).' },
      { icon: '🤖', title: 'Robotic Joint Inverse Kinematics', description: 'Computes multi-axis servo motor angles from Cartesian (x, y, z) target coordinates via arctan2(y, x).' },
    ],
    commonMistakes: [
      { wrong: 'Writing sin⁻¹(sin(7π/6)) = 7π/6 by canceling blindly.', right: '7π/6 (210°) is OUTSIDE the principal branch [−π/2, π/2]; write sin(7π/6) = sin(π + π/6) = −sin(π/6) ⇒ sin⁻¹(−sin(π/6)) = −π/6!' },
    ],
    didYouKnow: 'The atan2(y, x) function in programming languages (C++, Python, Java) computes the exact 4-quadrant arctangent in the range (−π, π], preventing division-by-zero errors when x = 0!',
    keyTakeaway: 'Inverse trigonometric functions map ratios back to angles within strict Principal Value Branches.',
  },
  {
    id: 'c12-math-continuity-and-differentiability',
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Continuity, Differentiability & Chain Rule',
    description: 'Master continuity at a point (LHL = RHL = f(c)), differentiability, Chain Rule for composite functions, implicit differentiation, logarithmic differentiation, and Mean Value Theorem.',
    estimatedTime: 22,
    conceptId: 'derivative',
    ncertChapters: [5],
    tags: ['calculus', 'continuity', 'differentiability', 'chain rule', 'implicit differentiation', 'logarithmic differentiation', 'parametric differentiation', 'second derivative', 'rolle theorem', 'mean value theorem'],
    simulationId: 'derivative-explorer',
    learningObjectives: [
      'Test continuity of real functions at a point: lim(x→c⁻) f(x) = lim(x→c⁺) f(x) = f(c)',
      'Prove that differentiability implies continuity (but continuity does not guarantee differentiability, e.g., f(x) = |x| at x = 0)',
      'Apply the Chain Rule: dy/dx = (dy/du) · (du/dx) for nested composite functions',
      'Perform Implicit Differentiation (e.g., x² + y² = r²) and Logarithmic Differentiation for variable exponent towers: y = [u(x)]^[v(x)]',
      'State and apply Rolle’s Theorem and Lagrange’s Mean Value Theorem (LMVT): f′(c) = [f(b) − f(a)] / (b − a)',
    ],
    overview:
      'Continuity requires that a function has no jumps, breaks, or holes, while differentiability requires a unique smooth non-vertical tangent slope. The Chain Rule differentiates deeply nested composite functions. Logarithmic differentiation converts complex products and variable powers into simple additive derivatives.',
    keyConcepts: [
      { term: 'Continuity', detail: 'f is continuous at x = c if Left Hand Limit = Right Hand Limit = Function Value: lim(x→c) f(x) = f(c).' },
      { term: 'Differentiability', detail: 'f is differentiable at x = c if Left Derivative = Right Derivative: lim(h→0⁻) [f(c+h)−f(c)]/h = lim(h→0⁺) [f(c+h)−f(c)]/h.' },
      { term: 'Chain Rule', detail: 'd/dx [f(g(x))] = f′(g(x)) · g′(x).' },
      { term: 'Logarithmic Differentiation', detail: 'Taking natural logarithms ln(y) on both sides before differentiating functions of the form y = u(x)^v(x).' },
      { term: 'Lagrange’s Mean Value Theorem', detail: 'If f is continuous on [a, b] and differentiable on (a, b), there exists at least one c ∈ (a, b) such that f′(c) = [f(b) − f(a)] / (b − a).' },
    ],
    importantPoints: [
      'Every differentiable function is continuous, but the converse is FALSE (e.g., f(x) = |x| is continuous everywhere, but not differentiable at the sharp corner x = 0).',
      'Derivative of exponential and logarithmic functions: d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x.',
      'Derivative of inverse trig functions: d/dx(sin⁻¹x) = 1/√(1 − x²); d/dx(tan⁻¹x) = 1/(1 + x²).',
      'Parametric differentiation for x = f(t), y = g(t): dy/dx = (dy/dt) / (dx/dt).',
    ],
    formulas: [
      {
        name: 'Chain Rule',
        expression: 'dy ÷ dx = (dy ÷ du) × (du ÷ dx)',
        description: 'Differentiation of composite functions.',
      },
      {
        name: 'Mean Value Theorem',
        expression: 'f′(c) = [f(b) − f(a)] ÷ (b − a)',
        description: 'Instantaneous rate equals average rate for some c ∈ (a, b).',
      },
    ],
    variables: [
      { symbol: 'dy/dx', name: 'Derivative', unit: 'gradient', description: 'Instantaneous rate of change.' },
      { symbol: 'd²y/dx²', name: 'Second Derivative', unit: 'curvature', description: 'Acceleration / concavity.' },
    ],
    examples: [
      {
        title: 'Logarithmic Differentiation of y = x^x',
        scenario: 'Find dy/dx for the function y = x^x (where x > 0).',
        steps: ['Take natural log on both sides: ln y = ln(x^x) = x · ln x', 'Differentiate implicitly with respect to x: (1/y) · (dy/dx) = d/dx [x · ln x]', 'Apply Product Rule on RHS: x · (1/x) + 1 · ln x = 1 + ln x', 'Multiply by y: dy/dx = y · (1 + ln x)', 'Substitute y = x^x: dy/dx = x^x (1 + ln x)'],
        answer: 'dy/dx = x^x (1 + ln x)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find dy/dx if x = a cos θ and y = a sin θ (parametric equation of a circle).',
        hint: 'Find dx/dθ = −a sin θ and dy/dθ = a cos θ; dy/dx = (dy/dθ) / (dx/dθ).',
        answer: 'dy/dx = −cot θ  [(a cos θ) / (−a sin θ) = −cot θ]',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Average Speed Radar Cameras', description: 'Highway police use the Mean Value Theorem: if average speed between two toll gates is 130 km/h, the car MUST have exceeded 130 km/h at some exact instant c!' },
      { icon: '🧠', title: 'Neural Network Backpropagation', description: 'Deep learning neural networks compute gradient descent loss weight updates using the multi-variable calculus Chain Rule.' },
    ],
    commonMistakes: [
      { wrong: 'Differentiating y = x^x using the power rule as x · x^(x−1) = x^x.', right: 'Power rule applies ONLY when exponent is a constant number! For variable exponents, you MUST USE Logarithmic Differentiation!' },
    ],
    didYouKnow: 'Joseph-Louis Lagrange formulated the Mean Value Theorem in 1797, establishing one of the most powerful theoretical tools in mathematical analysis used to prove fundamental theorems in calculus!',
    keyTakeaway: 'Continuity requires limits to match values; differentiability enables tangent calculation via Chain Rule and Mean Value Theorems.',
  },
  {
    id: 'c12-math-application-of-derivatives',
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Application of Derivatives: Rates, Tangents & Optimization',
    description: 'Master rate of change of quantities, strictly increasing/decreasing functions (f′(x) > 0), tangents and normals, and First/Second Derivative Tests for local Maxima and Minima.',
    estimatedTime: 22,
    conceptId: 'derivative',
    ncertChapters: [6],
    tags: ['application of derivatives', 'rate of change', 'increasing function', 'decreasing function', 'tangent and normal', 'maxima and minima', 'second derivative test', 'optimization'],
    simulationId: 'derivative-explorer',
    learningObjectives: [
      'Calculate rates of change: dy/dt = (dy/dx) · (dx/dt) (e.g., expanding spherical balloon volume, moving shadow lengths)',
      'Determine intervals on which a function is strictly increasing (f′(x) > 0) or strictly decreasing (f′(x) < 0)',
      'Find equations of Tangent line (y − y₀ = f′(x₀)(x − x₀)) and Normal line (slope = −1/f′(x₀)) to a curve',
      'Find local and absolute Maxima and Minima using the First Derivative Test (sign change of f′) and Second Derivative Test (f′(c)=0 and f″(c) < 0 for maximum; f″(c) > 0 for minimum)',
      'Solve geometric and industrial optimization problems (maximum volume boxes, minimum surface area cans)',
    ],
    overview:
      'Differential calculus finds extensive applications in physical sciences and engineering. The derivative dy/dx computes the rate of change of physical quantities. Monotonicity is verified by the sign of f′(x). Tangents and normals define orthogonal boundary trajectories. The Second Derivative Test identifies stationary points to maximize revenue, volume, and efficiency while minimizing cost.',
    keyConcepts: [
      { term: 'Rate of Change', detail: 'dy/dt = (dy/dx) · (dx/dt) measuring the time rate of variation of dependent variable y.' },
      { term: 'Increasing / Decreasing Function', detail: 'f is strictly increasing on (a, b) if f′(x) > 0 for all x ∈ (a, b); strictly decreasing if f′(x) < 0.' },
      { term: 'Tangent & Normal Slopes', detail: 'Tangent slope m_T = f′(x₀); Normal slope m_N = −1 / f′(x₀) (perpendicular lines).' },
      { term: 'Critical Points', detail: 'Points c in the domain of f where either f′(c) = 0 or f′(c) is undefined.' },
      { term: 'Second Derivative Test', detail: 'At stationary point where f′(c) = 0: if f″(c) < 0 ⇒ Local Maximum; if f″(c) > 0 ⇒ Local Minimum; if f″(c) = 0 ⇒ Test fails.' },
    ],
    importantPoints: [
      'Slope of tangent to a horizontal line is 0 (f′(x) = 0); slope of vertical tangent is undefined (parallel to y-axis).',
      'Point of Inflection: A point on a curve where concavity changes sign (f″(x) changes from positive to negative or vice versa).',
      'Absolute maximum/minimum on a closed interval [a, b] is found by evaluating f(x) at all critical points AND the endpoints a and b.',
    ],
    formulas: [
      {
        name: 'Second Derivative Maxima/Minima Test',
        expression: 'f′(c) = 0  and  f″(c) < 0 ⟹ Local Maximum  |  f″(c) > 0 ⟹ Local Minimum',
        description: 'Analytical optimization test.',
      },
      {
        name: 'Equation of Tangent & Normal',
        expression: 'Tangent: y − y₀ = f′(x₀)(x − x₀)  |  Normal: y − y₀ = [−1 ÷ f′(x₀)](x − x₀)',
        description: 'Straight line equations at point (x₀, y₀).',
      },
    ],
    variables: [
      { symbol: 'f′(x)', name: 'First Derivative', unit: 'slope', description: 'Rate of change and monotonicity.' },
      { symbol: 'f″(x)', name: 'Second Derivative', unit: 'curvature', description: 'Concavity and extrema test.' },
    ],
    examples: [
      {
        title: 'Maximum Volume of an Open Cylindrical Can',
        scenario: 'Find the radius r and height h of a cylindrical can of fixed surface area S = 54π cm² that maximizes internal volume V.',
        steps: ['Surface area (open top): S = πr² + 2πrh = 54π ⇒ r² + 2rh = 54 ⇒ h = (54 − r²) / 2r', 'Volume V(r) = πr²h = πr²[(54 − r²) / 2r] = (π/2)(54r − r³)', 'First derivative: dV/dr = (π/2)(54 − 3r²) = 0 ⇒ 3r² = 54 ⇒ r² = 18 ⇒ r = √18 = 3√2 cm', 'Second derivative: d²V/dr² = (π/2)(−6r) = −3πr < 0 (Confirmed Maximum!)', 'Height h = (54 − 18) / (2 × 3√2) = 36 / (6√2) = 6 / √2 = 3√2 cm (h = r)'],
        answer: 'Maximum volume occurs when radius = height = 3√2 cm (~4.24 cm).',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the intervals in which the function f(x) = 2x³ − 9x² + 12x + 15 is strictly increasing or strictly decreasing.',
        hint: 'Differentiate f′(x) = 6x² − 18x + 12 = 6(x − 1)(x − 2); check signs on intervals (−∞, 1), (1, 2), (2, ∞).',
        answer: 'Strictly increasing on (−∞, 1) ∪ (2, ∞); Strictly decreasing on (1, 2).',
      },
    ],
    applications: [
      { icon: '📦', title: 'Industrial Packaging Optimization', description: 'Alcoa and beverage manufacturers use derivative optimization to design aluminum soda cans that minimize metal surface area for 355 mL volume.' },
      { icon: '🚀', title: 'Aerospace Re-entry Heat Minimization', description: 'Calculates vehicle angle of attack that minimizes thermal aerodynamic skin friction heating during atmospheric re-entry.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming f″(c) < 0 indicates a local minimum because minus means smaller.', right: 'f″(c) < 0 means the curve is concave DOWNWARD like a hill, indicating a local MAXIMUM!' },
    ],
    didYouKnow: 'Pierre de Fermat established the method of finding maxima and minima in 1629 by setting what we now call the derivative equal to zero, decades before Newton and Leibniz published formal calculus!',
    keyTakeaway: 'Derivatives calculate rates of change, determine curve tangents, and optimize maxima/minima using the Second Derivative Test.',
  },
  {
    id: 'c12-math-probability-bayes-theorem',
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Probability: Conditional Probability & Bayes’ Theorem',
    description: 'Master Conditional Probability P(A|B), Multiplication Theorem, Independent Events (P(A∩B) = P(A)P(B)), Law of Total Probability, and Bayes’ Theorem.',
    estimatedTime: 22,
    conceptId: 'probability',
    ncertChapters: [13],
    tags: ['probability', 'conditional probability', 'independent events', 'total probability', 'bayes theorem', 'prior probability', 'posterior probability', 'random variables', 'bernoulli trials'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Calculate Conditional Probability: P(A|B) = P(A ∩ B) / P(B) where P(B) > 0',
      'Apply the Multiplication Theorem and test for Independent Events: P(A ∩ B) = P(A) · P(B)',
      'Apply the Law of Total Probability: P(A) = Σ P(E_i) · P(A|E_i) across a partition of sample space',
      'Derive and apply Bayes’ Theorem to compute posterior probabilities given observed event evidence',
    ],
    overview:
      'Probability quantifies uncertainty in non-deterministic events. Conditional probability updates the likelihood of an event given prior knowledge of another event. Reverend Thomas Bayes formulated Bayes’ Theorem, which computes the posterior inverse probability of an unobserved causal hypothesis E_i given observed experimental evidence A.',
    keyConcepts: [
      { term: 'Conditional Probability P(A|B)', detail: 'The probability of event A occurring given that event B has already occurred: P(A|B) = P(A ∩ B) / P(B).' },
      { term: 'Independent Events', detail: 'Events where the occurrence of one does not affect the probability of the other: P(A ∩ B) = P(A) · P(B) and P(A|B) = P(A).' },
      { term: 'Law of Total Probability', detail: 'If E₁, E₂, ..., Eₙ partition the sample space S, then for any event A: P(A) = Σ [P(E_i) · P(A|E_i)].' },
      { term: 'Bayes’ Theorem', detail: 'Computes posterior probability: P(E_i|A) = [P(E_i) · P(A|E_i)] / [Σ P(E_k) · P(A|E_k)].' },
      { term: 'Prior vs Posterior Probability', detail: 'Prior probability P(E_i) is the initial belief before evidence; Posterior P(E_i|A) is the updated belief after observing evidence A.' },
    ],
    importantPoints: [
      'Two mutually exclusive events with non-zero probabilities are NEVER independent (because P(A ∩ B) = 0 ≠ P(A)·P(B)).',
      'If A and B are independent events, then (A and B′), (A′ and B), and (A′ and B′) are also guaranteed to be independent.',
      'Bayes’ theorem forms the algorithmic foundation of modern Machine Learning Bayesian Spam Filters and medical diagnostic testing.',
    ],
    formulas: [
      {
        name: 'Bayes’ Theorem Formula',
        expression: 'P(E_i | A) = [P(E_i) × P(A | E_i)] ÷ [∑ P(E_k) × P(A | E_k)]',
        description: 'Inverse probability formula updating belief from evidence A.',
      },
      {
        name: 'Independent Events Condition',
        expression: 'P(A ∩ B) = P(A) × P(B)',
        description: 'Necessary and sufficient test for event independence.',
      },
    ],
    variables: [
      { symbol: 'P(A | B)', name: 'Conditional Probability', unit: '0 to 1', description: 'Probability of A given B.' },
      { symbol: 'P(E_i)', name: 'Prior Probability', unit: '0 to 1', description: 'Initial hypothesis likelihood.' },
    ],
    examples: [
      {
        title: 'Applying Bayes’ Theorem in Medical Testing',
        scenario: 'A rare disease affects 0.1% of a population. A diagnostic blood test is 99% accurate (true positive rate = 0.99, false positive rate = 0.01). If a randomly chosen person tests positive, what is the actual probability that they have the disease?',
        steps: ['Let E₁ = Has Disease (P(E₁) = 0.001); E₂ = Healthy (P(E₂) = 0.999)', 'Let A = Tests Positive; P(A|E₁) = 0.99; P(A|E₂) = 0.01', 'Total Probability P(A) = P(E₁)P(A|E₁) + P(E₂)P(A|E₂)', '= (0.001 × 0.99) + (0.999 × 0.01) = 0.00099 + 0.00999 = 0.01098', 'Bayes’ Theorem: P(E₁|A) = (0.001 × 0.99) / 0.01098 = 0.00099 / 0.01098 ≈ 0.09016 (approx 9.0%)'],
        answer: 'Probability is only ~9.0% (due to rare base rate, false positives outnumber true positives!)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Given P(A) = 0.6, P(B) = 0.3, and P(A ∩ B) = 0.2. Find P(A|B) and P(B|A).',
        hint: 'Use P(A|B) = P(A ∩ B) / P(B) and P(B|A) = P(A ∩ B) / P(A).',
        answer: 'P(A|B) = 2/3 (0.667); P(B|A) = 1/3 (0.333).',
      },
    ],
    applications: [
      { icon: '📧', title: 'Naive Bayes Email Spam Filters', description: 'Calculates posterior probability that an email is spam based on word frequency evidence P(Spam|words).' },
      { icon: '🤖', title: 'Self-Driving Car Sensor Fusion', description: 'Autonomous vehicles update situational obstacle probabilities combining noisy radar, camera, and LiDAR inputs using Bayesian filtering.' },
    ],
    commonMistakes: [
      { wrong: 'Confusing P(A|B) with P(B|A).', right: 'P(A|B) (probability of A given B) is completely different from P(B|A) (probability of B given A); they are related via Bayes’ Theorem!' },
    ],
    didYouKnow: 'Reverend Thomas Bayes wrote his famous theorem in an essay around 1748, which was discovered and published posthumously by his friend Richard Price in 1763, sparking modern Bayesian statistics!',
    keyTakeaway: 'Conditional probability computes updated likelihoods; Bayes’ Theorem calculates posterior probabilities from observed empirical evidence.',
  },

  /* ========================================================================= */
  /* CLASS 12 - COMPUTER SCIENCE (5 Topics)                                    */
  /* ========================================================================= */
  {
    id: 'c12-cs-sorting-algorithms-bubble-insertion',
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Sorting Algorithms: Bubble, Selection & Insertion Sort',
    description: 'Master in-place comparison sorts: Bubble Sort (adjacent swaps), Selection Sort (minimum finding), and Insertion Sort (card insertion), with complexity analysis.',
    estimatedTime: 22,
    conceptId: 'sorting',
    ncertChapters: [3],
    tags: ['computer science', 'algorithms', 'sorting', 'bubble sort', 'selection sort', 'insertion sort', 'time complexity', 'swapping', 'in-place sorting'],
    simulationId: 'sorting-visualizer',
    learningObjectives: [
      'Trace step-by-step execution passes for Bubble Sort, Selection Sort, and Insertion Sort',
      'Implement Bubble Sort with early termination optimization when no swaps occur in a pass',
      'Analyze worst-case, best-case, and average-case time complexities in Big-O notation',
      'Compare algorithm stability and in-place space complexity O(1)',
    ],
    overview:
      'Sorting is the computational process of arranging elements of an array in a specific order (ascending or descending). Bubble sort repeatedly compares and swaps adjacent elements. Selection sort repeatedly selects the smallest unsorted element. Insertion sort builds the final sorted array one element at a time, performing exceptionally well on nearly-sorted data.',
    keyConcepts: [
      { term: 'Bubble Sort', detail: 'A comparison sort that repeatedly steps through the list, compares adjacent elements, and swaps them if out of order (largest element "bubbles" to the end in each pass).' },
      { term: 'Selection Sort', detail: 'Divides the array into sorted and unsorted subarrays, repeatedly finding the minimum element from the unsorted portion and swapping it to the end of the sorted portion.' },
      { term: 'Insertion Sort', detail: 'Iterates through array elements, inserting each element into its correct sorted position among previously scanned elements (like sorting playing cards in hand).' },
      { term: 'Algorithm Stability', detail: 'A sorting algorithm is stable if it preserves the relative order of duplicate elements with equal keys.' },
      { term: 'In-Place Sorting', detail: 'An algorithm that sorts the array using only O(1) auxiliary memory space without allocating additional copy arrays.' },
    ],
    importantPoints: [
      'Bubble Sort: Worst/Average case O(n²); Best case O(n) when optimized with a boolean swap flag.',
      'Selection Sort: Performs exactly n(n − 1)/2 comparisons in ALL cases: Worst, Best, and Average case O(n²); minimizes the total number of swaps (at most n − 1 swaps).',
      'Insertion Sort: Worst case O(n²), but Best case O(n) on already-sorted arrays, making it ideal for real-time online data streams.',
      'Both Bubble Sort and Insertion Sort are stable sorts; basic Selection Sort is unstable.',
    ],
    formulas: [
      {
        name: 'Worst-Case Comparisons for O(n²)',
        expression: 'Total Comparisons = n(n − 1) ÷ 2 ≈ ½ n²',
        description: 'Quadratic comparison count for n elements.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Array Size', unit: 'integer', description: 'Number of elements to sort.' },
      { symbol: 'O(n²)', name: 'Time Complexity', unit: 'Big-O', description: 'Quadratic running time.' },
    ],
    examples: [
      {
        title: 'Tracing Insertion Sort on [5, 2, 4, 6, 1, 3]',
        scenario: 'Show array state after each pass of Insertion Sort on array A = [5, 2, 4, 6, 1, 3].',
        steps: ['Pass 1 (key = 2): 2 < 5, shift 5 → [2, 5, 4, 6, 1, 3]', 'Pass 2 (key = 4): insert 4 between 2 and 5 → [2, 4, 5, 6, 1, 3]', 'Pass 3 (key = 6): 6 > 5, no shift → [2, 4, 5, 6, 1, 3]', 'Pass 4 (key = 1): shift all right, insert 1 at start → [1, 2, 4, 5, 6, 3]', 'Pass 5 (key = 3): insert 3 between 2 and 4 → [1, 2, 3, 4, 5, 6] (Sorted!)'],
        answer: 'Sorted Array = [1, 2, 3, 4, 5, 6] in 5 passes.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which sorting algorithm makes the minimum number of swap operations, and why?',
        hint: 'Think about how many times an element is moved during selection.',
        answer: 'Selection Sort; it performs at most (n − 1) swaps in total because each pass makes only one swap after finding the minimum.',
      },
    ],
    applications: [
      { icon: '🗂️', title: 'Hybrid Timsort in Python & Java', description: 'Python’s built-in sort() uses Timsort, which combines Insertion Sort for small partitions (n < 64) with Merge Sort.' },
      { icon: '📊', title: 'Real-Time Telemetry Data Buffers', description: 'Insertion sort continuously inserts incoming timestamped sensor readings into live sorting streams in O(1) to O(n) time.' },
    ],
    commonMistakes: [
      { wrong: 'Selection Sort has best-case time complexity of O(n) when array is already sorted.', right: 'Selection Sort ALWAYS performs O(n²) comparisons even if the array is perfectly sorted because it must scan the entire unsorted partition to confirm the minimum!' },
    ],
    didYouKnow: 'John von Neumann designed the first Merge Sort algorithm on the EDVAC vacuum-tube computer in 1945, writing the 23-page program by hand in machine code!',
    keyTakeaway: 'Bubble, Selection, and Insertion Sort provide foundational O(n²) sorting, with Insertion Sort optimal for nearly-sorted data.',
  },
  {
    id: 'c12-cs-searching-linear-and-binary-search',
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Searching Algorithms: Linear vs Binary Search',
    description: 'Master Linear Search O(n) on unsorted arrays vs Binary Search O(log n) on sorted arrays, divide-and-conquer, recursive implementation, and comparison analysis.',
    estimatedTime: 20,
    conceptId: 'searching',
    ncertChapters: [4],
    tags: ['computer science', 'algorithms', 'searching', 'linear search', 'binary search', 'divide and conquer', 'logarithmic time', 'time complexity', 'recursion'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Implement Linear Search on arbitrary unsorted lists and determine time complexity (Best: O(1), Worst: O(n))',
      'Implement iterative and recursive Binary Search on sorted arrays using the Divide-and-Conquer paradigm',
      'Calculate Binary Search maximum comparisons: k = ⌈log₂(n + 1)⌉ for array of size n',
      'Evaluate trade-offs between sorting overhead O(n log n) + binary search O(log n) vs repeated linear searches',
    ],
    overview:
      'Searching is the algorithmic task of locating a target key element within a data collection. Linear Search sequentially scans elements one by one in O(n) time. Binary Search exploits sorted order, halving the search space in each iteration by comparing the target with the middle element (mid = (low + high) / 2), achieving ultra-fast O(log n) logarithmic time.',
    keyConcepts: [
      { term: 'Linear Search', detail: 'A sequential search algorithm checking every element from index 0 to n−1 until target is found or list ends (Time: O(n)).' },
      { term: 'Binary Search', detail: 'A divide-and-conquer search on SORTED arrays that repeatedly inspects middle index mid and discards the irrelevant half (Time: O(log n)).' },
      { term: 'Divide and Conquer', detail: 'An algorithmic design paradigm that breaks a problem into smaller subproblems, solves them independently, and combines their solutions.' },
      { term: 'Logarithmic Complexity O(log n)', detail: 'Search time grows logarithmically: searching 1,000,000 items takes at most 20 comparisons!' },
    ],
    importantPoints: [
      'Binary Search REQUIRES the input array to be pre-sorted; if unsorted, binary search fails completely.',
      'To prevent integer overflow in C++/Java when computing midpoint: use mid = low + (high − low) / 2 instead of (low + high) / 2.',
      'Binary search reduces a search space of size n to size 1 in ⌈log₂ n⌉ steps.',
      'Linear search is preferred when dataset is very small (n < 20) or when data is unsorted and searched only once.',
    ],
    formulas: [
      {
        name: 'Max Binary Search Comparisons',
        expression: 'Max Steps = ⌈log₂(n)⌉',
        description: 'For n = 1,000,000: log₂(1,000,000) ≈ 20 comparisons.',
      },
      {
        name: 'Safe Midpoint Calculation',
        expression: 'mid = low + (high − low) ÷ 2',
        description: 'Avoids 32-bit integer arithmetic overflow.',
      },
    ],
    variables: [
      { symbol: 'low, high', name: 'Search Bounds', unit: 'array indices', description: 'Active subarray boundaries.' },
      { symbol: 'mid', name: 'Middle Index', unit: 'array index', description: 'mid = low + (high − low) / 2.' },
    ],
    examples: [
      {
        title: 'Binary Search Trace on Array of Size 16',
        scenario: 'Find target = 42 in sorted array A = [3, 7, 12, 15, 18, 23, 27, 31, 35, 42, 49, 56, 63, 70, 81, 95].',
        steps: ['low = 0, high = 15; mid = (0 + 15)/2 = 7 (A[7] = 31)', '42 > 31 → Target lies in right half: set low = mid + 1 = 8', 'low = 8, high = 15; mid = (8 + 15)/2 = 11 (A[11] = 56)', '42 < 56 → Target lies in left subhalf: set high = mid − 1 = 10', 'low = 8, high = 10; mid = (8 + 10)/2 = 9 (A[9] = 42)', 'A[9] == 42 → Target found at index 9 in only 3 comparisons!'],
        answer: 'Target found at index 9 in 3 comparisons.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the maximum number of comparisons needed to find an element in a sorted list of 1024 elements using Binary Search?',
        hint: 'Use 2ᵏ = 1024 ⇒ k = log₂(1024).',
        answer: '10 comparisons  (since 2¹⁰ = 1024).',
      },
    ],
    applications: [
      { icon: '🔍', title: 'Database B-Tree Index Lookups', description: 'PostgreSQL and MySQL database indices use logarithmic binary search trees to locate records among billions of rows in milliseconds.' },
      { icon: '🌐', title: 'Git Bisect Regression Debugging', description: 'Software developers use git bisect to binary search commit history and locate the exact commit introducing a bug in O(log n) tests.' },
    ],
    commonMistakes: [
      { wrong: 'Attempting to run Binary Search on an unsorted array.', right: 'Binary Search assumes sorted data; if unsorted, you must either use Linear Search O(n) or sort the array first!' },
    ],
    didYouKnow: 'While binary search was published in 1946 by John Mauchly, the first bug-free binary search code handling integer overflows was not published until 1962 by Derrick Lehmer!',
    keyTakeaway: 'Linear search scans unsorted lists in O(n) time; binary search halves sorted arrays in O(log n) time.',
  },
  {
    id: 'c12-cs-computational-complexity-big-o',
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Algorithmic Complexity & Big-O Notation',
    description: 'Master Big-O asymptotic notation, time vs space complexity, common complexity classes (O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)), and scalability.',
    estimatedTime: 20,
    conceptId: 'sorting',
    ncertChapters: [5],
    tags: ['computer science', 'algorithms', 'computational complexity', 'big o notation', 'time complexity', 'space complexity', 'asymptotic analysis', 'scalability'],
    simulationId: 'sorting-visualizer',
    learningObjectives: [
      'Define Asymptotic Big-O Notation representing upper bound algorithmic growth rate as input size n approaches infinity',
      'Rank complexity growth rates: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
      'Analyze nested loop code structures to determine exact polynomial time complexity',
      'Differentiate Time Complexity (CPU operations count) from Space Complexity (auxiliary RAM allocation)',
    ],
    overview:
      'Computational complexity measures the resource efficiency of algorithms as input size n grows asymptotically large. Big-O notation formalizes upper bound execution time, ignoring hardware speeds and constant multipliers. Understanding algorithmic complexity allows computer scientists to choose scalable algorithms that run in milliseconds rather than millennia.',
    keyConcepts: [
      { term: 'Big-O Notation O(f(n))', detail: 'Formal upper bound: T(n) is O(f(n)) if there exist positive constants c and n₀ such that T(n) ≤ c · f(n) for all n ≥ n₀.' },
      { term: 'O(1) - Constant Time', detail: 'Execution time is independent of input size (e.g., array index lookup A[i], hash table retrieval).' },
      { term: 'O(log n) - Logarithmic Time', detail: 'Algorithm halves input size in each step (e.g., Binary Search, binary heap operations).' },
      { term: 'O(n) - Linear Time', detail: 'Execution time grows in direct proportion to input size (e.g., Linear Search, array traversal).' },
      { term: 'O(n log n) - Linearithmic Time', detail: 'Optimal comparison sort complexity (e.g., Merge Sort, Quick Sort average case, Heap Sort).' },
      { term: 'O(n²) - Quadratic Time', detail: 'Nested loops over input (e.g., Bubble Sort, Selection Sort, pairwise comparisons).' },
    ],
    importantPoints: [
      'Drop lower-order terms: T(n) = 3n² + 5n + 100 is classified as O(n²).',
      'Drop constant coefficients: O(500n) simplifies to O(n).',
      'Exponential time O(2ⁿ) (e.g., recursive Fibonacci without memoization) becomes computationally intractable for even modest n > 50.',
      'Space complexity includes both auxiliary memory variables and function call stack depth in recursion.',
    ],
    formulas: [
      {
        name: 'Complexity Ordering Inequality',
        expression: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
        description: 'Hierarchy of asymptotic computational growth.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Input Size', unit: 'integer', description: 'Number of input elements.' },
      { symbol: 'T(n)', name: 'Running Time', unit: 'operations', description: 'Number of basic CPU steps.' },
    ],
    examples: [
      {
        title: 'Determining Time Complexity of Nested Loops',
        scenario: 'Find Big-O time complexity for:\nfor i in range(n):\n  for j in range(i, n):\n    print(i, j)',
        steps: ['Outer loop runs n times (i = 0, 1, ..., n−1)', 'When i=0, inner loop runs n times; when i=1, runs n−1 times; ..., when i=n−1, runs 1 time', 'Total iterations = n + (n−1) + (n−2) + ... + 1 = n(n + 1) / 2 = ½ n² + ½ n', 'Drop constants and lower terms: O(n²)'],
        answer: 'Time Complexity = O(n²)',
      },
    ],
    practiceQuestions: [
      {
        question: 'An algorithm takes 10 ms to process an input of size n = 1,000. If the algorithm is O(n²), how long will it take to process an input of size n = 10,000?',
        hint: 'Input size increased by 10x; for O(n²), time increases by 10² = 100x.',
        answer: '1,000 ms (1.0 second)  (10 ms × 100 = 1000 ms).',
      },
    ],
    applications: [
      { icon: '🚀', title: 'High-Frequency Financial Trading', description: 'Trading algorithms optimize hot execution paths to O(1) constant time to execute stock trades in nanoseconds.' },
      { icon: '🗺️', title: 'Google Maps Shortest Path Routing', description: 'Dijkstra’s algorithm using Fibonacci heaps achieves O(E + V log V) to route millions of vehicle trips across continental road networks in fractions of a second.' },
    ],
    commonMistakes: [
      { wrong: 'Believing an O(n²) algorithm will be fast on big data if executed on a faster supercomputer.', right: 'Hardware upgrades cannot overcome exponential growth! For n = 1,000,000, an O(n²) algorithm requires 10¹² operations, taking hours on a supercomputer while an O(n log n) algorithm takes milliseconds on a smartphone!' },
    ],
    didYouKnow: 'Paul Bachmann introduced the Big-O notation symbol in 1894 in number theory, which was later adopted in computer science by Donald Knuth in his monumental work "The Art of Computer Programming" in 1976!',
    keyTakeaway: 'Big-O notation characterizes algorithmic scalability; optimizing from O(n²) to O(n log n) or O(log n) enables real-world big-data computing.',
  },
  {
    id: 'c12-cs-data-structures-stacks-queues',
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Data Structures: Linear Lists, Stacks & Queues',
    description: 'Master Stacks (LIFO: push, pop, peek, overflow/underflow, postfix evaluation) and Queues (FIFO: enqueue, dequeue, circular queue) using Python lists.',
    estimatedTime: 22,
    conceptId: 'sorting',
    ncertChapters: [2],
    tags: ['computer science', 'data structures', 'stack', 'lifo', 'push', 'pop', 'peek', 'queue', 'fifo', 'enqueue', 'dequeue', 'circular queue', 'postfix evaluation'],
    simulationId: 'sorting-visualizer',
    learningObjectives: [
      'Implement Stacks using Python lists following LIFO (Last-In-First-Out) discipline with push(), pop(), and peek() operations',
      'Implement Queues using Python lists following FIFO (First-In-First-Out) discipline with enqueue() and dequeue() operations',
      'Handle boundary conditions: Stack/Queue Overflow (full capacity) and Underflow (empty pop)',
      'Apply stacks to evaluate postfix Polish expressions and convert infix mathematical expressions to postfix',
      'Explain Circular Queues to eliminate array memory waste caused by linear shifts',
    ],
    overview:
      'Data structures organize and store data to enable efficient access and modification. A Stack is a linear data structure following LIFO (Last-In-First-Out), where insertions and deletions happen exclusively at the top. A Queue is a linear FIFO (First-In-First-Out) structure, where insertions occur at the rear and deletions at the front.',
    keyConcepts: [
      { term: 'Stack (LIFO)', detail: 'A linear data structure where elements are added and removed strictly from one end called the top (Last-In-First-Out).' },
      { term: 'Push & Pop', detail: 'push(x) adds element x to the top; pop() removes and returns the top element.' },
      { term: 'Queue (FIFO)', detail: 'A linear data structure where elements are added at the rear (enqueue) and removed from the front (dequeue) (First-In-First-Out).' },
      { term: 'Circular Queue', detail: 'A queue where the last position connects back to the first position in a circular ring, calculating rear = (rear + 1) % MAX.' },
      { term: 'Postfix Notation (Reverse Polish)', detail: 'An operator notation where operators follow operands (e.g., A B +), eliminating parentheses and operator precedence ambiguities.' },
    ],
    importantPoints: [
      'Stack Underflow occurs when calling pop() on an already empty stack (len(stack) == 0).',
      'Stack Overflow occurs when pushing an element into a fixed-size stack that has reached maximum capacity.',
      'Web browsers use a stack to implement the "Back" button navigation history.',
      'Operating system CPU task schedulers and printer spoolers use queues to process jobs in arrival order.',
    ],
    formulas: [
      {
        name: 'Circular Queue Indexing',
        expression: 'Next Position = (current_index + 1) % MAX_SIZE',
        description: 'Circular ring buffer arithmetic.',
      },
    ],
    variables: [
      { symbol: 'top', name: 'Stack Top Pointer', unit: 'index', description: 'Index of top element.' },
      { symbol: 'front, rear', name: 'Queue Pointers', unit: 'indices', description: 'Front (dequeue) and Rear (enqueue).' },
    ],
    examples: [
      {
        title: 'Evaluating Postfix Expression using a Stack',
        scenario: 'Evaluate the postfix expression: "6 3 2 + * 5 -" using a stack.',
        steps: ['Token 6: push(6) → Stack: [6]', 'Token 3: push(3) → Stack: [6, 3]', 'Token 2: push(2) → Stack: [6, 3, 2]', 'Token "+": pop 2 and 3, compute 3 + 2 = 5, push(5) → Stack: [6, 5]', 'Token "*": pop 5 and 6, compute 6 * 5 = 30, push(30) → Stack: [30]', 'Token 5: push(5) → Stack: [30, 5]', 'Token "-": pop 5 and 30, compute 30 − 5 = 25, push(25) → Stack: [25]'],
        answer: 'Final evaluated result = 25',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the state of a stack initialized as empty after the following operations: push(10), push(20), pop(), push(30), push(40), pop(), push(50)?',
        hint: 'Trace each operation on top of stack.',
        answer: 'Stack contains: [10, 30, 50] (with 50 at top).',
      },
    ],
    applications: [
      { icon: '↩️', title: 'Undo/Redo Text Editors', description: 'Microsoft Word and code editors maintain undo stacks of user edit actions to reverse operations instantly.' },
      { icon: '🖨️', title: 'Printer Print Spooling', description: 'Print servers enqueue print jobs in a FIFO queue, servicing print requests in exact order of submission.' },
    ],
    commonMistakes: [
      { wrong: 'In postfix evaluation of "A B -", computing B − A instead of A − B.', right: 'When popping operand2 then operand1, the operation is ALWAYS: operand1 − operand2 (first popped is on the right of the operator)!' },
    ],
    didYouKnow: 'The Call Stack in your computer’s operating system tracks all active function calls, local variables, and return addresses; exceeding stack memory via infinite recursion causes the infamous "Stack Overflow" error!',
    keyTakeaway: 'Stacks (LIFO) handle nested operations and expressions; Queues (FIFO) handle ordered job scheduling and buffering.',
  },
  {
    id: 'c12-cs-recursion-and-problem-solving',
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Recursion and Problem Solving: Divide & Conquer',
    description: 'Master recursive functions, base cases vs recursive cases, call stack execution frames, Tower of Hanoi, binary tree traversals, and memoization.',
    estimatedTime: 20,
    conceptId: 'searching',
    ncertChapters: [6],
    tags: ['computer science', 'recursion', 'base case', 'recursive case', 'call stack', 'tower of hanoi', 'fibonacci', 'factorial', 'memoization', 'divide and conquer'],
    simulationId: 'search-visualizer',
    learningObjectives: [
      'Define recursive functions in programming where a function calls itself to solve smaller subproblems',
      'Identify the critical Base Case (halting condition) and Recursive Step in recursive algorithms',
      'Trace call stack push/pop execution frames during recursive function calls and return value propagation',
      'Implement recursive solutions for Factorial (n!), Fibonacci sequence, and Tower of Hanoi (T(n) = 2ⁿ − 1 moves)',
      'Explain how Memoization converts exponential recursive time O(2ⁿ) into linear time O(n) via dynamic programming',
    ],
    overview:
      'Recursion is a computational problem-solving technique where a function solves a problem by calling smaller instances of itself. Every valid recursive function requires a base case to terminate recursion and prevent infinite loops. The call stack manages memory frames for nested recursive invocations.',
    keyConcepts: [
      { term: 'Recursion', detail: 'A programming technique in which a function calls itself directly or indirectly to solve a problem broken into smaller subproblems.' },
      { term: 'Base Case', detail: 'The termination condition that stops further recursive calls and returns a direct answer without recursion.' },
      { term: 'Recursive Step', detail: 'The branch that breaks the problem into a strictly smaller subproblem and calls the function recursively.' },
      { term: 'Call Stack Frame', detail: 'A memory block allocated on the system stack storing local variables and return addresses for each active recursive call.' },
      { term: 'Tower of Hanoi', detail: 'Classic puzzle moving n disks between 3 pegs without placing a larger disk on a smaller disk; requires minimum 2ⁿ − 1 moves.' },
    ],
    importantPoints: [
      'Without a base case or if the recursive step does not reduce toward the base case, infinite recursion occurs, resulting in a RecursionError: maximum recursion depth exceeded.',
      'Recursive algorithms often yield clean mathematical code, but incur function call overhead and stack memory cost compared to iteration.',
      'Tail recursion is a special recursion where the recursive call is the very last operation, allowing compiler tail-call optimization.',
      'Memoization caches intermediate recursive results in a lookup dictionary to eliminate redundant exponential recalculation.',
    ],
    formulas: [
      {
        name: 'Tower of Hanoi Minimum Moves',
        expression: 'Total Moves T(n) = 2ⁿ − 1',
        description: 'For n = 3 disks: 2³ − 1 = 7 moves; for n = 64 disks: 2⁶⁴ − 1 moves.',
      },
      {
        name: 'Recursive Factorial Definition',
        expression: 'fact(n) = 1 (if n == 0 or 1)  else  n × fact(n − 1)',
        description: 'Recursive mathematical definition of factorial.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Recursion Depth', unit: 'integer', description: 'Level of recursive call stack.' },
      { symbol: 'T(n)', name: 'Recursive Recurrence', unit: 'time steps', description: 'Recurrence relation equation.' },
    ],
    examples: [
      {
        title: 'Tracing Tower of Hanoi for n = 3 Disks',
        scenario: 'Trace the 7 steps to move 3 disks from Source Peg A to Destination Peg C using Auxiliary Peg B.',
        steps: ['1. Move disk 1 from A to C', '2. Move disk 2 from A to B', '3. Move disk 1 from C to B', '4. Move disk 3 from A to C (largest disk placed)', '5. Move disk 1 from B to A', '6. Move disk 2 from B to C', '7. Move disk 1 from A to C (Complete in 2³ − 1 = 7 moves!)'],
        answer: 'Completed in 7 optimal moves.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Write a recursive Python function to compute the n-th Fibonacci number (where fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)).',
        hint: 'Identify base cases n <= 1 returning n, else return fib(n-1) + fib(n-2).',
        answer: 'def fib(n):\n    if n <= 1: return n\n    return fib(n-1) + fib(n-2)',
      },
    ],
    applications: [
      { icon: '📁', title: 'File System Directory Traversal', description: 'Operating systems recursively traverse nested subdirectories and folders to compute disk usage or search files.' },
      { icon: '🌐', title: 'Web DOM Tree Parsing', description: 'HTML browser rendering engines recursively parse nested HTML tags into the Document Object Model (DOM) tree.' },
    ],
    commonMistakes: [
      { wrong: 'Writing recursive calls without ensuring inputs strictly decrease toward the base case (e.g., calling fact(n) inside fact(n)).', right: 'The recursive call MUST ALWAYS pass a strictly smaller input (like n − 1) to guarantee convergence to the base case!' },
    ],
    didYouKnow: 'The ancient legend of the Tower of Hanoi at the Temple of Benares says priests are moving 64 golden disks across 3 diamond needles; when all 2⁶⁴ − 1 moves (~18.4 quintillion steps) are completed, the world will end! At 1 move per second, it will take ~585 billion years!',
    keyTakeaway: 'Recursion breaks problems into self-similar subproblems with base cases; call stack frames track nested executions and returns.',
  },
]
