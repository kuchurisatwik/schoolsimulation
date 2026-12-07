import type { Topic } from '../types'

export const class8Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 8 - PHYSICS (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c8-phy-force-and-pressure',
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Force and Pressure',
    description: 'Explore push/pull interactions, net contact and non-contact forces, atmospheric pressure, and liquid pressure depth.',
    estimatedTime: 20,
    conceptId: 'pressure',
    ncertChapters: [11],
    tags: ['force', 'pressure', 'newton', 'pascal', 'atmospheric pressure', 'manometer', 'gravity', 'contact force'],
    simulationId: 'pressure',
    learningObjectives: [
      'Define force as a push or pull and calculate net force from balanced and unbalanced vectors',
      'Distinguish contact forces (muscular, friction) from non-contact forces (magnetic, electrostatic, gravitational)',
      'Calculate pressure as force per unit area and explain why sharp knives cut better than blunt ones',
      'Demonstrate that liquid pressure increases with depth and acts equally in all directions',
    ],
    overview:
      'A force is a push or pull upon an object resulting from its interaction with another object. Forces have both magnitude and direction. When a force acts on an area, it produces pressure (P = F / A). Smaller surface areas concentrate force, generating immense pressure.',
    keyConcepts: [
      { term: 'Force', detail: 'An interaction that changes or tends to change the state of rest or uniform motion of an object (Unit: Newton, N).' },
      { term: 'Net Force', detail: 'The vector sum of all individual forces acting simultaneously on a body.' },
      { term: 'Pressure', detail: 'The perpendicular force (thrust) exerted per unit surface area: P = F / A (Unit: Pascal, Pa = N/m²).' },
      { term: 'Atmospheric Pressure', detail: 'The downward pressure exerted by the weight of atmospheric air on Earth’s surface (~101.3 kPa at sea level).' },
      { term: 'Hydrostatic Pressure', detail: 'Pressure exerted by a fluid column: P = ρ·g·h, increasing linearly with fluid depth.' },
    ],
    importantPoints: [
      'Forces applied in the same direction add up; forces applied in opposite directions subtract to give net force.',
      'A force can change the speed, direction of motion, or shape of an object.',
      'Atmospheric pressure is maximum at sea level and decreases as altitude increases in mountains.',
      'Liquids exert equal pressure at the same depth and push outward against container walls.',
    ],
    formulas: [
      {
        name: 'Pressure Formula',
        expression: 'P = F ÷ A',
        description: 'Pressure equals thrust force divided by contact area.',
        rearranged: ['Force = P × A', 'Area = F ÷ P'],
      },
      {
        name: 'Fluid Column Pressure',
        expression: 'P_fluid = ρ × g × h',
        description: 'Pressure depends on liquid density, gravity, and depth.',
      },
    ],
    variables: [
      { symbol: 'P', name: 'Pressure', unit: 'Pa (N/m²)', description: 'Force per unit area.' },
      { symbol: 'F', name: 'Force', unit: 'N', description: 'Applied thrust perpendicular to surface.' },
      { symbol: 'A', name: 'Area', unit: 'm²', description: 'Contact surface area.' },
    ],
    examples: [
      {
        title: 'High Heel vs Elephant Foot Pressure',
        scenario: 'A 50 kg person stands on a stiletto heel of area 1 cm² (0.0001 m²). What pressure is exerted?',
        steps: ['Weight Force F = m × g = 50 kg × 9.8 m/s² = 490 N', 'Area A = 0.0001 m²', 'Pressure P = 490 N / 0.0001 m² = 4,900,000 Pa = 4.9 MPa'],
        answer: 'Pressure = 4.9 MPa (greater than an elephant foot due to tiny heel area!)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do heavy construction trucks and army tanks use wide continuous crawler tracks instead of standard narrow wheels?',
        hint: 'Consider how surface area affects ground pressure.',
        answer: 'Wide tracks increase the surface contact area, vastly reducing ground pressure so the heavy vehicle does not sink into soft soil.',
      },
    ],
    applications: [
      { icon: '💉', title: 'Hypodermic Injections', description: 'The ultra-fine tip of a syringe needle creates immense pressure with minimal thumb force, puncturing skin painlessly.' },
      { icon: '🏗️', title: 'Hydraulic Cranes & Brakes', description: 'Pascal’s principle transmits enclosed liquid pressure uniformly to multiply mechanical lifting forces.' },
    ],
    commonMistakes: [
      { wrong: 'Pressure and force mean the exact same thing in science.', right: 'Force is total push in Newtons; pressure is how concentrated that force is over an area in N/m².' },
    ],
    didYouKnow: 'Otto von Guericke performed the famous 1654 Magdeburg Hemispheres experiment where two teams of 8 horses each could not pull apart two vacuum-sealed copper hemispheres held together solely by atmospheric air pressure!',
    keyTakeaway: 'Force is a push/pull measured in Newtons; pressure concentrates force over surface area (P = F / A).',
  },
  {
    id: 'c8-phy-friction',
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Friction: Types, Factors and Effects',
    description: 'Investigate static, sliding, and rolling friction, microscopic surface irregularities, fluid drag, and lubricants.',
    estimatedTime: 20,
    conceptId: 'forces',
    ncertChapters: [12],
    tags: ['friction', 'static friction', 'sliding friction', 'rolling friction', 'lubricant', 'ball bearings', 'drag', 'aerodynamic'],
    simulationId: 'newtons-second-law',
    learningObjectives: [
      'Explain how microscopic surface irregularities interlocking cause frictional resistance',
      'Compare magnitudes: Static Friction > Sliding Friction > Rolling Friction',
      'Describe friction as a necessary evil: enabling walking and braking, while causing wear and heat loss',
      'Methods of increasing friction (treaded tires, spikes) and reducing friction (lubrication, ball bearings, streamlined shapes)',
    ],
    overview:
      'Friction is the opposing force that comes into play whenever two surfaces in contact move or tend to move relative to each other. It acts tangentially opposite to the direction of motion. Friction arises from the microscopic interlocking of irregularities on the two contact surfaces.',
    keyConcepts: [
      { term: 'Friction', detail: 'The contact force that opposes the relative motion between two touching surfaces.' },
      { term: 'Static Friction', detail: 'The self-adjusting frictional force that resists the initiation of sliding motion (maximum value = limiting friction).' },
      { term: 'Sliding Friction', detail: 'The frictional resistance when an object is already sliding over another surface at constant speed.' },
      { term: 'Rolling Friction', detail: 'The resistance encountered when an object (wheel, ball) rolls over a surface (much smaller than sliding friction).' },
      { term: 'Fluid Drag', detail: 'Frictional resistance exerted by fluids (air, water) on objects moving through them.' },
    ],
    importantPoints: [
      'Static friction is always greater than sliding friction, which is in turn much greater than rolling friction.',
      'Ball bearings convert sliding friction into rolling friction in bicycle wheels, fans, and industrial motors.',
      'Lubricants (oil, grease, graphite) form a thin layer between surfaces, preventing direct contact of microscopic irregularities.',
      'Airplanes, high-speed trains, and fish have streamlined aerodynamic profiles to minimize fluid drag.',
    ],
    formulas: [
      {
        name: 'Friction Inequality',
        expression: 'Rolling Friction < Sliding Friction < Limiting Static Friction',
        description: 'Comparative magnitudes of friction types.',
      },
    ],
    variables: [
      { symbol: 'F_f', name: 'Frictional Force', unit: 'N', description: 'Opposing resistive force.' },
      { symbol: 'μ', name: 'Coefficient of Friction', unit: 'dimensionless', description: 'Surface roughness parameter.' },
    ],
    examples: [
      {
        title: 'Overcoming Static Friction',
        scenario: 'A heavy wooden crate requires 50 N of horizontal force to start moving from rest. Once sliding, only 40 N is needed to maintain constant speed. Explain why.',
        steps: ['At rest, microscopic irregularities interlock deeply, requiring 50 N limiting static friction to break free', 'Once sliding, contact points do not get enough time to interlock fully, reducing resistance to 40 N sliding friction'],
        answer: 'Sliding friction is lower than static friction because surface ridges have less time to interlock.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do gymnasts apply chalk powder (magnesium carbonate) to their hands before performing on bars?',
        hint: 'Does chalk increase or decrease roughness and grip?',
        answer: 'Chalk powder absorbs sweat and increases surface friction, giving gymnasts a non-slip secure grip.',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Treaded Vehicle Tires', description: 'Deep grooves on tire treads channel rainwater and increase road friction to prevent dangerous skidding.' },
      { icon: '🛼', title: 'Precision Ball Bearings', description: 'Converts sliding axle friction into rolling friction inside skateboard and ceiling fan hubs.' },
    ],
    commonMistakes: [
      { wrong: 'Friction is purely a destructive nuisance that engineers try to eliminate 100% everywhere.', right: 'Without friction, we could not walk, write with pencils, hold cups, or stop moving vehicles with brakes!' },
    ],
    didYouKnow: 'Without friction between rubber tires and asphalt roads, a car would spin its wheels endlessly in place and never move forward an inch!',
    keyTakeaway: 'Friction opposes relative motion; rolling friction is the smallest, and streamlined shapes minimize fluid drag.',
  },
  {
    id: 'c8-phy-sound-vibration',
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Sound: Production, Propagation and Pitch',
    description: 'Explore vibrating bodies, human vocal cords (larynx), sound propagation through media, amplitude, frequency, pitch, and decibels.',
    estimatedTime: 20,
    conceptId: 'waves',
    ncertChapters: [13],
    tags: ['sound', 'vibration', 'amplitude', 'frequency', 'pitch', 'loudness', 'hertz', 'decibel', 'eardrum', 'ultrasound'],
    simulationId: 'pendulum-shm',
    learningObjectives: [
      'Demonstrate that sound is produced by vibrating bodies and human vocal cords (larynx)',
      'Explain that sound requires a material medium (solid, liquid, or gas) to travel and cannot propagate in a vacuum',
      'Relate amplitude to loudness (measured in decibels) and frequency to pitch / shrillness (measured in Hertz)',
      'Define the human audible frequency range (20 Hz to 20,000 Hz) and identify ultrasonic and infrasonic waves',
    ],
    overview:
      'Sound is a form of energy produced by vibrating objects that travels as longitudinal mechanical waves through solid, liquid, or gaseous media. It cannot travel through a vacuum. The loudness of sound depends on wave amplitude, while pitch (shrillness) depends on frequency.',
    keyConcepts: [
      { term: 'Vibration', detail: 'A rapid back-and-forth periodic motion of an object about its central equilibrium position.' },
      { term: 'Frequency (f)', detail: 'The number of complete oscillations or vibrations per second, measured in Hertz (Hz = s⁻¹).' },
      { term: 'Amplitude (A)', detail: 'The maximum displacement of a vibrating particle from its mean central position.' },
      { term: 'Loudness', detail: 'The perceived volume of sound, directly proportional to the square of the amplitude (Loudness ∝ A²).' },
      { term: 'Pitch / Shrillness', detail: 'The perceived acoustic tone frequency: higher frequency produces a sharper, shriller pitch.' },
    ],
    importantPoints: [
      'Sound travels fastest in solids (steel ~5000 m/s), slower in liquids (water ~1500 m/s), and slowest in gases (air ~340 m/s).',
      'The human auditory frequency range is 20 Hz to 20,000 Hz (20 kHz).',
      'Sounds below 20 Hz are infrasonic (elephants, earthquakes); sounds above 20 kHz are ultrasonic (bats, medical scans).',
      'Loud noise above 80 dB becomes physically painful and causes permanent noise-induced hearing impairment.',
    ],
    formulas: [
      {
        name: 'Frequency Formula',
        expression: 'f = Number of Oscillations ÷ Time (s)',
        description: 'Vibrations per second.',
      },
      {
        name: 'Loudness Amplitude Relation',
        expression: 'Loudness ∝ (Amplitude)²',
        description: 'Doubling amplitude increases acoustic loudness by a factor of 4.',
      },
    ],
    variables: [
      { symbol: 'f', name: 'Frequency', unit: 'Hertz (Hz)', description: 'Number of wave cycles per second.' },
      { symbol: 'A', name: 'Amplitude', unit: 'metres (m)', description: 'Peak wave displacement.' },
      { symbol: 'dB', name: 'Decibel', unit: 'dB', description: 'Sound intensity level.' },
    ],
    examples: [
      {
        title: 'Calculating Vibration Frequency',
        scenario: 'A tuning fork vibrates 400 times in 2 seconds. What is its frequency and time period?',
        steps: ['Frequency f = 400 vibrations / 2 s = 200 Hz', 'Time period T = 1 / f = 1 / 200 = 0.005 seconds'],
        answer: 'Frequency = 200 Hz, Time Period = 0.005 s',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why can two astronauts standing on the Moon not hear each other speaking without radio transmitters?',
        hint: 'Does the Moon have an atmosphere?',
        answer: 'The Moon has no atmosphere (vacuum), and sound mechanical waves require a material medium to propagate.',
      },
    ],
    applications: [
      { icon: '🦇', title: 'Bat Echolocation & SONAR', description: 'High-frequency ultrasound pulses map underwater depths and nocturnal prey via acoustic echo reflection.' },
      { icon: '🏥', title: 'Medical Ultrasound Imaging', description: 'Ultrasonic waves create non-invasive real-time diagnostic scans of internal organs and developing fetuses.' },
    ],
    commonMistakes: [
      { wrong: 'Pitch and loudness are the same thing.', right: 'Loudness is determined by amplitude (volume), while pitch is determined by frequency (shrill treble vs deep bass).' },
    ],
    didYouKnow: 'Blue whales produce deep infrasonic vocalizations at 10 to 40 Hz that can travel over 1,000 kilometres across open ocean waters!',
    keyTakeaway: 'Sound is produced by vibrations, requires a medium, has loudness proportional to amplitude squared, and pitch determined by frequency.',
  },
  {
    id: 'c8-phy-chemical-effects-current',
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Chemical Effects of Electric Current & Electroplating',
    description: 'Discover electrical conductivity of liquids, electrolytes, electrolysis decomposition, and industrial electroplating techniques.',
    estimatedTime: 20,
    conceptId: 'electricity',
    ncertChapters: [14],
    tags: ['electrolysis', 'electroplating', 'electrolyte', 'ions', 'anode', 'cathode', 'copper sulphate', 'led indicator'],
    simulationId: 'ohms-law',
    learningObjectives: [
      'Test and classify liquids into good conductors (acids, bases, salt solutions) and poor conductors (distilled water, sugar, oils)',
      'Explain how electric current decomposes electrolytes into chemical ions (electrolysis)',
      'Describe the chemical effects of current: gas evolution at electrodes, metal deposition, and solution color changes',
      'Explain the electroplating process of depositing a thin protective decorative metal layer onto another metal',
    ],
    overview:
      'Liquids that conduct electricity are solutions of acids, bases, and salts called electrolytes. When electric current passes through a conducting solution, it triggers chemical reactions: this is the chemical effect of electric current. Electroplating uses this phenomenon to coat objects with metals like chromium, gold, or copper.',
    keyConcepts: [
      { term: 'Electrolyte', detail: 'A liquid solution containing mobile positive and negative ions that conducts electric current.' },
      { term: 'Electrolysis', detail: 'The chemical decomposition of an electrolyte caused by the passage of direct electric current.' },
      { term: 'Anode', detail: 'The positive electrode connected to the positive terminal of the DC battery.' },
      { term: 'Cathode', detail: 'The negative electrode connected to the negative terminal of the DC battery.' },
      { term: 'Electroplating', detail: 'The deposition of a desired layer of metal on another material by means of electricity.' },
    ],
    importantPoints: [
      'Pure distilled water is a poor conductor, but dissolving common salt (NaCl) instantly makes it a strong electrolyte.',
      'When current flows through water, oxygen bubbles evolve at the positive anode and hydrogen bubbles evolve at the negative cathode.',
      'In copper plating, pure copper dissolves from the anode plate into the CuSO₄ solution and deposits onto the cathode object.',
      'LEDs (Light Emitting Diodes) detect even very weak electrical currents in testing circuits.',
    ],
    formulas: [
      {
        name: 'Water Electrolysis',
        expression: '2H₂O(l) ──(Electric Current)──> 2H₂(g) [Cathode] + O₂(g) [Anode]',
        description: 'Splitting water into hydrogen and oxygen gases.',
      },
    ],
    variables: [
      { symbol: 'I', name: 'Current', unit: 'A', description: 'Flow of ionic electric charge.' },
    ],
    examples: [
      {
        title: 'Copper Electroplating Circuit',
        scenario: 'How would you coat an iron key with a shiny protective layer of copper?',
        steps: ['Use copper sulphate solution (CuSO₄) as the electrolyte', 'Connect pure copper plate to the positive terminal (anode)', 'Connect the iron key to the negative terminal (cathode)', 'Cu²⁺ ions migrate from solution and deposit onto the negative iron key'],
        answer: 'Iron key is connected to cathode (−) and pure copper plate to anode (+).',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why is chromium electroplated onto bicycle handles and car bumpers rather than making the entire part out of solid chromium?',
        hint: 'Consider cost, weight, and corrosion resistance.',
        answer: 'Chromium has a shiny corrosion-resistant finish but is very expensive; electroplating a thin layer over cheap iron saves immense cost.',
      },
    ],
    applications: [
      { icon: '🚲', title: 'Chromium Plating', description: 'Gives bicycle handlebars, taps, and automotive rims a corrosion-resistant mirror shine.' },
      { icon: '💍', title: 'Gold-Plated Jewelry', description: 'Deposits micro-thin layers of genuine gold over inexpensive silver or brass bases.' },
    ],
    commonMistakes: [
      { wrong: 'In electroplating, the object to be coated must be connected to the positive battery terminal.', right: 'The object to receive the metal coating must ALWAYS be connected to the negative cathode terminal.' },
    ],
    didYouKnow: 'British chemist William Nicholson discovered in 1800 that immersing battery wires in water produces hydrogen and oxygen gas bubbles at the terminals!',
    keyTakeaway: 'Electric current in electrolytes drives chemical reactions like electrolysis and coats materials via electroplating.',
  },
  {
    id: 'c8-phy-light-reflection-laws',
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Light: Reflection, Laws and Multiple Images',
    description: 'Study regular vs diffused reflection, laws of reflection, multiple reflections in kaleidoscopes/periscopes, and human eye anatomy.',
    estimatedTime: 22,
    conceptId: 'optics',
    ncertChapters: [16],
    tags: ['light', 'reflection', 'kaleidoscope', 'periscope', 'retina', 'cornea', 'multiple images', 'blind spot', 'braille'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Verify the two fundamental Laws of Reflection using ray optics experiments',
      'Distinguish regular specular reflection (smooth mirrors) from diffused irregular reflection (rough walls)',
      'Calculate the number of multiple images formed by two inclined mirrors: n = (360°/θ) − 1',
      'Describe human eye structures (cornea, iris, pupil, lens, retina, rods, cones) and care of vision',
    ],
    overview:
      'Light enables vision when reflected from objects into our eyes. The laws of reflection state that the angle of incidence equals the angle of reflection, and the incident ray, normal, and reflected ray all lie in the same plane. Two mirrors set at an angle produce multiple reflections, forming repeating geometric patterns in kaleidoscopes.',
    keyConcepts: [
      { term: 'Angle of Incidence (∠i)', detail: 'The angle between the incident ray and the normal perpendicular to the reflecting surface.' },
      { term: 'Angle of Reflection (∠r)', detail: 'The angle between the reflected ray and the normal perpendicular to the reflecting surface.' },
      { term: 'Regular Reflection', detail: 'Reflection from a perfectly smooth polished surface where parallel incident rays reflect as parallel rays.' },
      { term: 'Diffused Reflection', detail: 'Scattered reflection from rough uneven surfaces where parallel rays scatter in all directions.' },
      { term: 'Retina', detail: 'The light-sensitive screen at the back of the eye containing photoreceptor cells (rods for dim light, cones for color).' },
    ],
    importantPoints: [
      'First Law: Angle of incidence equals angle of reflection (∠i = ∠r).',
      'Second Law: Incident ray, reflected ray, and the normal at the point of incidence all lie in the same geometric plane.',
      'Two plane mirrors placed parallel to each other (θ = 0°) produce an infinite number of reflections.',
      'The human eye blind spot is the junction of the optic nerve and retina where no photoreceptor cells exist.',
    ],
    formulas: [
      {
        name: 'Multiple Images Formula',
        expression: 'n = (360° ÷ θ) − 1',
        description: 'Number of images formed by two mirrors inclined at angle θ.',
      },
    ],
    variables: [
      { symbol: 'θ', name: 'Mirror Inclination Angle', unit: 'degrees (°)', description: 'Angle between two reflecting plane mirrors.' },
      { symbol: 'n', name: 'Number of Images', unit: 'integer', description: 'Total virtual images observed.' },
    ],
    examples: [
      {
        title: 'Calculating Number of Images',
        scenario: 'Two plane mirrors are placed at an angle of 60° to each other with a candle between them. How many images are visible?',
        steps: ['Formula: n = (360° / θ) − 1', 'n = (360° / 60°) − 1 = 6 − 1 = 5'],
        answer: '5 images are formed.',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many images are formed when two plane mirrors are held perpendicular (90°) to each other?',
        hint: 'Use n = (360° / 90°) − 1.',
        answer: '3 images  (360/90 − 1 = 4 − 1 = 3)',
      },
    ],
    applications: [
      { icon: '🎨', title: 'Kaleidoscopes', description: 'Three inclined glass mirrors create endlessly symmetrical multicolored optical reflections from colored glass beads.' },
      { icon: '潜', title: 'Submarine Periscopes', description: 'Two 45° parallel mirrors allow submarine crew to observe surface ships while submerged underwater.' },
    ],
    commonMistakes: [
      { wrong: 'Diffused reflection means the laws of reflection failed and broke down.', right: 'The laws of reflection hold perfectly at every single point; the scattering is caused solely by microscopic surface bumps.' },
    ],
    didYouKnow: 'The human eye can distinguish between roughly 10 million distinct color shades using just three types of retinal cone cells (red, green, and blue)!',
    keyTakeaway: 'Light reflects following ∠i = ∠r; multiple inclined mirrors create repeating geometric images used in optical instruments.',
  },

  /* ========================================================================= */
  /* CLASS 8 - CHEMISTRY (5 Topics)                                            */
  /* ========================================================================= */
  {
    id: 'c8-chem-particulate-matter-materials',
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Synthetic Fibres and Plastics',
    description: 'Explore natural vs synthetic polymers (nylon, rayon, polyester, acrylic), thermoplastics vs thermosetting plastics, and the 5R principle.',
    estimatedTime: 20,
    conceptId: 'matter',
    ncertChapters: [3],
    tags: ['polymers', 'monomers', 'synthetic fibres', 'nylon', 'rayon', 'polyester', 'plastics', 'thermoplastics', 'bakelite', '5r principle'],
    simulationId: 'states-of-matter',
    learningObjectives: [
      'Define polymers and monomers and compare natural fibres (cotton, silk, wool) with synthetic fibres',
      'Describe properties and uses of rayon (artificial silk), nylon (first fully synthetic polymer), and polyester (PET)',
      'Distinguish thermoplastics (malleable on heating: polythene, PVC) from thermosetting plastics (Bakelite, Melamine)',
      'Evaluate environmental plastic pollution and apply the 5R Principle (Reduce, Reuse, Recycle, Recover, Refuse)',
    ],
    overview:
      'Synthetic fibres and plastics are man-made macromolecular polymers consisting of repeating monomer units linked together. While synthetic materials offer immense tensile strength, water resistance, and low cost, non-biodegradable plastics pose severe global ecological threats, necessitating strict 5R waste practices.',
    keyConcepts: [
      { term: 'Polymer', detail: 'A large molecule formed by joining hundreds or thousands of smaller repeating chemical units called monomers.' },
      { term: 'Rayon', detail: 'Regenerated cellulose synthetic fibre known as artificial silk with a luxurious soft drape and dyeability.' },
      { term: 'Nylon', detail: 'The first fully synthetic polymer synthesized from coal, water, and air without any plant or animal raw materials; stronger than steel wire.' },
      { term: 'Thermoplastic', detail: 'Plastics that soften on heating and can be repeatedly melted and remolded into new shapes (e.g., polythene, PVC).' },
      { term: 'Thermosetting Plastic', detail: 'Plastics that, once molded and set, cannot be softened by reheating (e.g., Bakelite, Melamine).' },
    ],
    importantPoints: [
      'Nylon parachutes and mountaineering ropes take advantage of nylon’s incredible tensile strength and elastic recovery.',
      'PET (polyethylene terephthalate) is widely used for manufacturing soda bottles, jars, and synthetic polyester fabrics.',
      'Bakelite is an electrical insulator used for electrical switches and pan handles; Melamine resists fire for kitchenware.',
      'Non-biodegradable plastic takes hundreds of years to decompose, choking drains and harming wildlife when discarded.',
    ],
    formulas: [
      {
        name: 'Polymerization',
        expression: 'n (Monomer Units) ──(Catalyst / Heat)──> [Polymer Chain]ₙ',
        description: 'Synthesis of high molecular weight macromolecular chains.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Degree of Polymerization', unit: 'integer', description: 'Number of repeating monomeric units.' },
    ],
    examples: [
      {
        title: 'Comparing Tensile Strength of Fibres',
        scenario: 'Equal lengths and thicknesses of cotton, wool, silk, and nylon threads are clamped on stands with weights suspended. Which breaks last?',
        steps: ['Cotton breaks at low load (~150 g)', 'Wool breaks under moderate load (~200 g)', 'Silk bears substantial load (~350 g)', 'Nylon bears the highest load (> 600 g) without snapping'],
        answer: 'Nylon thread has the highest tensile strength.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are electric switches and plug sockets made of Bakelite instead of thermoplastics like PVC?',
        hint: 'Consider electrical conductivity and heat resistance.',
        answer: 'Bakelite is a poor conductor of heat/electricity (insulator) and is a thermosetting plastic that will not melt or deform under electric heat.',
      },
    ],
    applications: [
      { icon: '🪂', title: 'Mountaineering & Parachutes', description: 'Lightweight nylon fibres provide life-saving tensile strength and weather resistance.' },
      { icon: '🍳', title: 'Non-stick Cookware Coating', description: 'Teflon (PTFE) is a slippery chemical-resistant polymer to which oil and water do not adhere.' },
    ],
    commonMistakes: [
      { wrong: 'Thermosetting plastics can be melted down and recycled like everyday plastic bottles.', right: 'Thermosetting plastics have cross-linked molecular bonds that permanently lock on first curing and char rather than melt when reheated.' },
    ],
    didYouKnow: 'A single nylon thread is physically stronger than a steel wire of the exact same diameter!',
    keyTakeaway: 'Polymers form fibres and plastics; thermoplastics can be remolded, whereas thermosetting plastics resist heat and deformation.',
  },
  {
    id: 'c8-chem-materials-metals-nonmetals',
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Materials: Metals and Non-Metals',
    description: 'Study physical properties (malleability, ductility, sonority) and chemical reactions (with oxygen, water, acids) and displacement reactions.',
    estimatedTime: 22,
    conceptId: 'chemical-reactions',
    ncertChapters: [4],
    tags: ['metals', 'non-metals', 'malleability', 'ductility', 'sonorous', 'displacement reaction', 'reactivity series', 'corrosion'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Contrast physical properties: malleability, ductility, lustrous appearance, thermal/electrical conductivity, and sonority',
      'Explain chemical reactions of metals and non-metals with oxygen, water, and dilute acids',
      'Determine relative chemical activity using the Reactivity Series and displacement reactions: A + BC → AC + B',
      'Survey vital industrial applications of iron, copper, aluminum, sulfur, phosphorus, and iodine',
    ],
    overview:
      'Elements are broadly classified into metals and non-metals based on their physical and chemical behaviors. Metals are malleable, ductile, lustrous, good electrical conductors, and form basic oxides. Non-metals are brittle, dull, poor conductors, and form acidic or neutral oxides. A more reactive metal displaces a less reactive metal from its aqueous salt solution.',
    keyConcepts: [
      { term: 'Malleability', detail: 'The physical property of metals that allows them to be hammered or rolled into ultra-thin sheets without fracturing.' },
      { term: 'Ductility', detail: 'The physical property of metals that allows them to be drawn into thin wires (gold is the most ductile metal).' },
      { term: 'Sonorous', detail: 'The metallic property of producing a resonant ringing sound when struck with a hard object.' },
      { term: 'Basic Oxides', detail: 'Oxides formed by metals (e.g., MgO, CaO) that dissolve in water to form basic solutions turning red litmus blue.' },
      { term: 'Displacement Reaction', detail: 'A reaction where a more reactive metal displaces a less reactive metal from its dissolved salt compound.' },
    ],
    importantPoints: [
      'Mercury is the only metal that remains liquid at standard room temperature.',
      'Sodium and potassium are so soft they can be cut with a kitchen knife, and react vigorously with water, stored under kerosene.',
      'Non-metal oxides (like SO₂, CO₂) are acidic and turn moist blue litmus paper red.',
      'Reactivity rule: Zinc displaces copper from copper sulphate solution: Zn + CuSO₄ → ZnSO₄ + Cu.',
    ],
    formulas: [
      {
        name: 'Displacement Reaction',
        expression: 'Zinc (Zn) + Copper Sulphate (CuSO₄) → Zinc Sulphate (ZnSO₄) + Copper (Cu)',
        description: 'Blue solution turns colorless as red-brown copper precipitates.',
      },
    ],
    variables: [
      { symbol: 'Zn', name: 'Zinc', unit: 'metal', description: 'Higher reactivity than copper.' },
      { symbol: 'Cu', name: 'Copper', unit: 'metal', description: 'Lower reactivity displaced by zinc.' },
    ],
    examples: [
      {
        title: 'Zinc in Copper Sulphate Solution',
        scenario: 'A shiny zinc strip is immersed in 100 mL of blue CuSO₄ solution. What visual changes occur after 30 minutes?',
        steps: ['Zinc is more reactive than copper', 'Zn displaces Cu²⁺ ions from solution: Zn + CuSO₄ → ZnSO₄ + Cu', 'Blue color fades to colorless zinc sulphate', 'Reddish-brown copper metal deposits onto the zinc strip'],
        answer: 'Blue color disappears and reddish-brown copper deposits on the zinc.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are food pickles and lemon juice never stored in aluminum or copper containers?',
        hint: 'What happens when acidic foods contact reactive metals?',
        answer: 'Acids in pickles react with aluminum/copper to produce toxic metal salts that spoil food and cause poisoning.',
      },
    ],
    applications: [
      { icon: '⚡', title: 'Copper & Aluminum Wiring', description: 'High electrical conductivity and ductility make copper the worldwide standard for power transmission.' },
      { icon: '🩹', title: 'Tincture of Iodine Antiseptic', description: 'Non-metallic elemental iodine dissolved in alcohol is applied to sterilize skin cuts and wounds.' },
    ],
    commonMistakes: [
      { wrong: 'Copper can displace iron from iron sulphate solution: Cu + FeSO₄ → CuSO₄ + Fe.', right: 'No reaction occurs! Copper is less reactive than iron and cannot displace it.' },
    ],
    didYouKnow: 'Gold is so extraordinarily malleable that a single gram of pure gold can be beaten into a translucent sheet covering one square metre or drawn into a 2-kilometre long wire!',
    keyTakeaway: 'Metals are malleable conductors that form basic oxides; more reactive metals displace less reactive metals in solution.',
  },
  {
    id: 'c8-chem-coal-and-petroleum',
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Coal and Petroleum: Fossil Fuels & Refining',
    description: 'Explore the formation of coal (carbonization), fractional distillation of crude petroleum, natural gas (CNG/LPG), and conservation.',
    estimatedTime: 20,
    conceptId: 'chemical-reactions',
    ncertChapters: [5],
    tags: ['coal', 'petroleum', 'carbonization', 'coke', 'coal tar', 'refining', 'fractional distillation', 'cng', 'lpg', 'fossil fuels'],
    simulationId: 'change-lab',
    learningObjectives: [
      'Explain the geological formation of fossil fuels over millions of years under high pressure and temperature',
      'Describe the carbonization of prehistoric vegetation into peat, lignite, bituminous coal, and anthracite',
      'Identify the products of destructive distillation of coal: Coke, Coal Tar, and Coal Gas',
      'Outline the fractional distillation refining process separating crude petroleum into petrol, diesel, kerosene, and bitumen',
    ],
    overview:
      'Fossil fuels, coal, petroleum, and natural gas, are exhaustible natural resources formed from the buried remains of prehistoric dead vegetation and marine organisms over millions of years under intense geological heat and pressure. Petroleum is a complex dark viscous mixture of hydrocarbons refined in fractionating columns.',
    keyConcepts: [
      { term: 'Fossil Fuels', detail: 'Combustible geological deposits of organic materials formed from decayed plants and animals (coal, oil, gas).' },
      { term: 'Carbonization', detail: 'The slow natural biochemical conversion of dead plant vegetation into carbon-rich coal.' },
      { term: 'Coke', detail: 'A tough, porous, almost pure black solid carbon residue obtained from destructive distillation of coal.' },
      { term: 'Petroleum Refining', detail: 'The industrial separation of complex crude oil into fractions of different boiling points via fractional distillation.' },
      { term: 'CNG (Compressed Natural Gas)', detail: 'A clean-burning gaseous hydrocarbon fuel stored under high pressure, producing minimal pollutants.' },
    ],
    importantPoints: [
      'Petroleum is dubbed "Black Gold" due to its immense commercial and geopolitical value.',
      'Destructive distillation of coal yields Coke (used in steel manufacture), Coal Tar (synthetic dyes, perfumes), and Coal Gas.',
      'Bitumen (a heavy petroleum residue) has replaced coal tar for paving asphalt road surfaces.',
      'Burning fossil fuels releases massive volumes of greenhouse gases (CO₂) and acid rain precursors (SO₂, NO₂).',
    ],
    formulas: [
      {
        name: 'Hydrocarbon Combustion',
        expression: 'CH₄ (Methane) + 2O₂ → CO₂ + 2H₂O + Enormous Heat',
        description: 'Exothermic combustion of natural gas.',
      },
    ],
    variables: [
      { symbol: 'T_bp', name: 'Boiling Point', unit: '°C', description: 'Fractionation cutoff temperature.' },
    ],
    examples: [
      {
        title: 'Why CNG is Preferred Over Diesel for City Buses',
        scenario: 'Explain why public transit fleets in major cities are transitioned from diesel to CNG.',
        steps: ['CNG burns cleanly with almost zero unburnt carbon soot or particulate matter', 'Emits much lower sulfur dioxide and nitrogen oxides', 'Does not leave behind smoky residue inside vehicle engines'],
        answer: 'CNG is a cleaner non-polluting fuel that vastly improves metropolitan urban air quality.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are fossil fuels classified as exhaustible non-renewable natural resources?',
        hint: 'How long does it take Earth to replenish consumed coal and petroleum?',
        answer: 'Because their natural formation takes millions of years, while human consumption consumes them in mere decades, leading to inevitable exhaustion.',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Automotive Fuels (Petrol & Diesel)', description: 'Fractionated petroleum fuels power global transportation across cars, trucks, trains, and aircraft.' },
      { icon: '🔥', title: 'LPG Domestic Cooking Gas', description: 'Liquefied Petroleum Gas provides efficient smokeless cooking heat in residential households.' },
    ],
    commonMistakes: [
      { wrong: 'Crude petroleum is pumped out of the ground as ready-to-use clear yellow car petrol.', right: 'Crude oil is a thick black sticky slurry that must undergo fractional distillation refining to separate petrol, kerosene, and diesel.' },
    ],
    didYouKnow: 'The world’s first commercial oil well was drilled in Titusville, Pennsylvania in 1859, while India’s first oil well was struck in Digboi, Assam in 1889!',
    keyTakeaway: 'Fossil fuels formed from prehistoric biomass are finite resources whose refining yields essential fuels and industrial petrochemicals.',
  },
  {
    id: 'c8-chem-combustion-and-flame',
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Combustion, Flame and Fuels',
    description: 'Investigate combustible vs non-combustible materials, ignition temperature, fire control, flame zones, and calorific values.',
    estimatedTime: 20,
    conceptId: 'chemical-reactions',
    ncertChapters: [6],
    tags: ['combustion', 'ignition temperature', 'inflammable', 'fire extinguisher', 'flame zones', 'calorific value', 'acid rain'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Define combustion and the fire triangle conditions: fuel, oxygen (air), and heat (ignition temperature)',
      'Explain ignition temperature and why inflammable substances catch fire with slight sparks',
      'Explain how fire extinguishers operate (cutting off oxygen supply or cooling below ignition temperature)',
      'Identify the three zones of a candle flame (innermost dark, middle luminous yellow, outermost non-luminous blue)',
      'Calculate fuel efficiency using Calorific Value (kJ/kg)',
    ],
    overview:
      'Combustion is a chemical process in which a substance reacts rapidly with oxygen accompanied by the release of heat and light. For combustion to occur, three components of the "fire triangle" must be present: fuel, supporter of combustion (oxygen), and heat reaching the substance’s ignition temperature.',
    keyConcepts: [
      { term: 'Combustion', detail: 'A rapid exothermic chemical reaction between a fuel and oxygen producing heat and light.' },
      { term: 'Ignition Temperature', detail: 'The lowest temperature at which a combustible substance catches fire in air.' },
      { term: 'Inflammable Substances', detail: 'Substances with very low ignition temperatures that catch fire readily (e.g., petrol, alcohol, LPG).' },
      { term: 'Calorific Value', detail: 'The amount of heat energy produced on complete combustion of 1 kg of a fuel, measured in kJ/kg.' },
      { term: 'Fire Extinguisher', detail: 'Devices that spray CO₂ gas or water to smother oxygen contact or cool fuels below ignition temperature.' },
    ],
    importantPoints: [
      'Water cannot be used to extinguish electrical fires or oil/petrol fires (water conducts electricity and sinks under oil).',
      'Carbon dioxide (CO₂) is denser than air, blanketing the fire and starving it of atmospheric oxygen.',
      'A candle flame has three distinct zones:',
      '• Outermost zone (Blue): Complete combustion, hottest zone (~1400 °C, used by goldsmiths).',
      '• Middle zone (Yellow): Incomplete combustion, moderately hot, luminous with glowing unburnt carbon soot.',
      '• Innermost zone (Dark): Unburnt wax vapors, least hot (~600 °C).',
    ],
    formulas: [
      {
        name: 'Calorific Value Formula',
        expression: 'Calorific Value (kJ/kg) = Total Heat Produced (kJ) ÷ Mass of Fuel (kg)',
        description: 'Measures chemical energy efficiency of fuels.',
      },
    ],
    variables: [
      { symbol: 'CV', name: 'Calorific Value', unit: 'kJ/kg', description: 'Specific thermal combustion yield.' },
      { symbol: 'Q', name: 'Heat Released', unit: 'kJ', description: 'Total energy liberated.' },
      { symbol: 'm', name: 'Fuel Mass', unit: 'kg', description: 'Mass of fuel burned.' },
    ],
    examples: [
      {
        title: 'Calorific Value Calculation',
        scenario: 'In an experiment, 4.5 kg of a test fuel was completely burned. The heat produced was measured to be 180,000 kJ. Calculate its calorific value.',
        steps: ['Formula: Calorific Value = Total Heat / Mass', 'CV = 180,000 kJ / 4.5 kg = 40,000 kJ/kg'],
        answer: 'Calorific Value = 40,000 kJ/kg',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does a goldsmith blow air into the outermost non-luminous blue zone of a flame with a metallic blowpipe to melt gold and silver?',
        hint: 'Which zone has complete combustion and the highest temperature?',
        answer: 'The outermost zone is the hottest part of the flame (~1400 °C) due to complete oxygen combustion, delivering sufficient heat to melt precious metals.',
      },
    ],
    applications: [
      { icon: '🧯', title: 'CO₂ Fire Suppression', description: 'Pressurized carbon dioxide extinguishers displace oxygen to safely snuff electrical and chemical fires.' },
      { icon: '🚀', title: 'Hydrogen Rocket Propellant', description: 'Hydrogen has an ultra-high calorific value of 150,000 kJ/kg, making it the most energy-dense chemical rocket fuel.' },
    ],
    commonMistakes: [
      { wrong: 'Pouring water on a burning frying pan containing cooking oil will put it out safely.', right: 'Never throw water on oil fires! Water instantly boils and vaporizes violently, spraying flaming droplets in an explosive fireball.' },
    ],
    didYouKnow: 'Spontaneous combustion can occur in coal mines where accumulated coal dust oxidizes slowly, builds internal heat, and bursts into flame without any external spark!',
    keyTakeaway: 'Combustion requires fuel, oxygen, and heat above ignition temperature; fuel efficiency is rated by calorific value in kJ/kg.',
  },
  {
    id: 'c8-chem-pollution-air-water',
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Pollution of Air and Water & Greenhouse Effect',
    description: 'Examine air pollutants (CO, SO₂, NO₂, SPM, smog), the Greenhouse Effect, Global Warming, acid rain on Taj Mahal, and potable water.',
    estimatedTime: 18,
    conceptId: 'matter',
    ncertChapters: [18],
    tags: ['air pollution', 'water pollution', 'smog', 'greenhouse effect', 'global warming', 'acid rain', 'taj mahal', 'potable water', 'chlorination'],
    simulationId: 'ph-lab',
    learningObjectives: [
      'Identify primary air pollutants (Carbon Monoxide, Sulfur Dioxide, Nitrogen Oxides, CFCs, and particulate smog)',
      'Explain the mechanism of the Greenhouse Effect and consequences of Anthropogenic Global Warming',
      'Describe how sulfur and nitrogen oxides create Acid Rain, causing corrosion of marble monuments (Marble Cancer)',
      'Outline purification steps to produce clean potable drinking water (sedimentation, filtration, chlorination, RO)',
    ],
    overview:
      'Pollution is the contamination of air, water, and soil by harmful substances that exert detrimental effects on living organisms and ecosystems. Excessive emissions of greenhouse gases (CO₂, methane) trap re-radiated solar thermal infrared radiation, causing global climate change.',
    keyConcepts: [
      { term: 'Air Pollutant', detail: 'Harmful substances contaminating the atmosphere (CO, SO₂, NO₂, lead particles, chlorofluorocarbons).' },
      { term: 'Smog', detail: 'A dangerous toxic atmospheric mix of smoke, particulate matter, and fog, prevalent during winter.' },
      { term: 'Greenhouse Effect', detail: 'The natural phenomenon where atmospheric gases (CO₂, CH₄, H₂O vapor) trap heat, maintaining Earth’s temperature.' },
      { term: 'Global Warming', detail: 'The rise in average global surface temperatures due to anthropogenic greenhouse gas accumulation.' },
      { term: 'Potable Water', detail: 'Water that is chemically and biologically purified to be safe and fit for human drinking.' },
    ],
    importantPoints: [
      'Carbon monoxide (CO) binds to blood hemoglobin 200 times more strongly than oxygen, causing fatal asphyxiation.',
      'Acid rain (pH < 5.6) formed by sulfur and nitrogen oxides corrodes monuments like the Taj Mahal (Marble cancer: CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O).',
      'Chlorofluorocarbons (CFCs) from old refrigerators deplete the protective stratospheric ozone layer.',
      'Chlorination kills pathogenic bacteria to make municipal tap water safe for drinking.',
    ],
    formulas: [
      {
        name: 'Acid Rain Marble Corrosion',
        expression: 'CaCO₃ (Marble) + H₂SO₄ (Acid Rain) → CaSO₄ + H₂O + CO₂',
        description: 'Dissolution and yellowing of historic marble stone.',
      },
    ],
    variables: [
      { symbol: 'ppm', name: 'Parts Per Million', unit: 'concentration', description: 'Measurement of atmospheric pollutant density.' },
    ],
    examples: [
      {
        title: 'Corrosion of the Taj Mahal',
        scenario: 'Why did the Supreme Court order industries in Agra’s Taj Trapezium Zone to switch to cleaner fuels like LPG and CNG?',
        steps: ['Mathura refinery and local coal foundries emitted SO₂ and NO₂ gases', 'Gases combined with atmospheric water vapor to form sulfuric and nitric acids', 'Acid rain dissolved and yellowed the white marble stone facade', 'Switching to CNG eliminated acidic sulfur emissions'],
        answer: 'To prevent sulfur emissions from forming corrosive acid rain over the marble monument.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why should you never sleep in a tightly closed room with a burning coal stove (angithi) inside?',
        hint: 'What deadly invisible gas is produced during incomplete coal burning?',
        answer: 'Incomplete combustion in an enclosed room produces poisonous carbon monoxide (CO) gas, which silently suffocates occupants.',
      },
    ],
    applications: [
      { icon: '☀️', title: 'Solar & Wind Energy Transition', description: 'Replacing thermal coal plants with renewables cuts greenhouse emissions and halts global warming.' },
      { icon: '🚰', title: 'Municipal Water Treatment', description: 'Coagulation, sand filtration, and chlorination eliminate cholera and typhoid from public water supplies.' },
    ],
    commonMistakes: [
      { wrong: 'The greenhouse effect is 100% evil and Earth would be better off with zero greenhouse gases.', right: 'Without the natural greenhouse effect, Earth would be a frozen wasteland with an average surface temperature of −18 °C!' },
    ],
    didYouKnow: 'The Montreal Protocol signed in 1987 successfully phased out worldwide CFC production, allowing the Antarctic ozone hole to begin slowly healing!',
    keyTakeaway: 'Unchecked pollution causes acid rain, global warming, and health hazards; adopting clean energy and water treatment is essential.',
  },

  /* ========================================================================= */
  /* CLASS 8 - BIOLOGY (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c8-bio-crop-production-management',
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Crop Production and Agricultural Practices',
    description: 'Learn Kharif vs Rabi crops, soil preparation, seed selection, manures vs fertilizers, drip/sprinkler irrigation, harvesting, and storage.',
    estimatedTime: 22,
    conceptId: 'photosynthesis',
    ncertChapters: [1],
    tags: ['agriculture', 'kharif crops', 'rabi crops', 'ploughing', 'manure', 'fertilizer', 'irrigation', 'weeding', 'harvesting', 'granaries'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Differentiate Kharif crops (monsoon: paddy, maize, cotton) from Rabi crops (winter: wheat, gram, mustard)',
      'List the 7 sequential agricultural practices from soil preparation to storage',
      'Compare organic manure with chemical fertilizers regarding long-term soil fertility',
      'Describe modern water-saving irrigation systems (sprinkler and drip) and crop storage in silos',
    ],
    overview:
      'To provide food for growing populations, crops must be cultivated through systematic agricultural practices. These include soil preparation (ploughing and leveling), sowing certified high-yield seeds, replenishing soil nutrients with manure and fertilizers, timely irrigation, weeding, harvesting, and safe storage in granaries.',
    keyConcepts: [
      { term: 'Kharif Crops', detail: 'Crops sown during the rainy monsoon season from June to September (e.g., paddy, maize, soyabean, cotton).' },
      { term: 'Rabi Crops', detail: 'Crops grown during the winter season from October to March (e.g., wheat, gram, pea, mustard).' },
      { term: 'Manure', detail: 'Natural organic matter formed by the decomposition of plant and animal waste, improving soil texture and water retention.' },
      { term: 'Chemical Fertilizer', detail: 'Commercially manufactured inorganic salts rich in specific plant nutrients like Nitrogen, Phosphorus, and Potassium (NPK).' },
      { term: 'Crop Rotation', detail: 'Growing different crops alternately on the same field (e.g., pulses after wheat) to naturally restore soil nitrogen.' },
    ],
    importantPoints: [
      'Overuse of chemical fertilizers makes agricultural soil saline and causes water pollution through agricultural runoff.',
      'Drip irrigation delivers water drop by drop directly to root zones with zero evaporation loss.',
      'Weeds are unwanted wild plants that compete with crop plants for light, water, and nutrients, removed using weedicides (e.g., 2,4-D).',
      'Freshly harvested grains contain moisture and must be thoroughly sun-dried before storage to prevent mold and insect infestation.',
    ],
    formulas: [
      {
        name: 'NPK Fertilizer Ratio',
        expression: 'NPK Ratio = Nitrogen (N) : Phosphorus (P) : Potassium (K)',
        description: 'Standard balanced agricultural nutrient blend.',
      },
    ],
    variables: [
      { symbol: 'NPK', name: 'Macronutrients', unit: 'ratio', description: 'Essential mineral fertilizers for plant growth.' },
    ],
    examples: [
      {
        title: 'Why Paddy Cannot Be Grown in Winter (Rabi)',
        scenario: 'Explain why paddy (rice) is cultivated strictly as a Kharif monsoon crop in India.',
        steps: ['Paddy requires standing water and massive quantities of moisture throughout growth', 'Winter season (Rabi) has low rainfall and insufficient natural water supply', 'Hence paddy is sown in monsoon months to leverage abundant rainfall'],
        answer: 'Paddy requires standing water and high moisture provided by monsoon rains.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are leguminous crops like peas and gram grown in crop rotation cycles?',
        hint: 'What symbiotic bacteria reside inside their root nodules?',
        answer: 'Rhizobium bacteria in legume root nodules fix atmospheric nitrogen into soil nitrates, replenishing soil fertility naturally.',
      },
    ],
    applications: [
      { icon: '🌾', title: 'National Food Buffer Stock (FCI)', description: 'Food Corporation of India stores millions of tons of grains in moisture-controlled metallic silos.' },
      { icon: '🚜', title: 'Mechanized Seed Drills', description: 'Tractor-drawn seed drills sow seeds at uniform depth and spacing while covering them with soil to prevent bird damage.' },
    ],
    commonMistakes: [
      { wrong: 'Fertilizers add organic humus to improve long-term soil structure.', right: 'Fertilizers supply inorganic mineral nutrients but zero humus; only organic manure enhances soil microbial life and humus.' },
    ],
    didYouKnow: 'The Green Revolution led by Dr. M.S. Swaminathan in India during the 1960s transformed the country from famine vulnerability to a global agricultural export leader!',
    keyTakeaway: 'Scientific agricultural practices, balanced nutrition, drip irrigation, crop rotation, and safe storage, ensure sustainable food security.',
  },
  {
    id: 'c8-bio-microorganisms-friend-foe',
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Microorganisms: Friend and Foe',
    description: 'Explore the 4 major microbial groups (bacteria, fungi, protozoa, algae), viruses, beneficial microbes (Lactobacillus, yeast), pathogens, and food preservation.',
    estimatedTime: 20,
    conceptId: 'cell',
    ncertChapters: [2],
    tags: ['microorganisms', 'bacteria', 'fungi', 'protozoa', 'viruses', 'lactobacillus', 'fermentation', 'antibiotics', 'pasteurization', 'vaccination'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Classify microorganisms into four major groups: Bacteria, Fungi, Protozoa, and Algae, and understand viruses',
      'Explain commercial and medicinal uses of microbes: curd formation (Lactobacillus), alcohol fermentation (yeast), antibiotics, and vaccines',
      'Describe plant and human diseases caused by pathogens (Tuberculosis, Malaria, Citrus canker, Rust of wheat)',
      'Apply food preservation techniques: salting, sugaring, oil/vinegar, pasteurization, and canning',
    ],
    overview:
      'Microorganisms are microscopic single-celled or multicellular organisms invisible to the naked eye. While many microbes are beneficial, fermenting food, producing life-saving antibiotics (Penicillin), fixing soil nitrogen, and decomposing waste, pathogenic microbes cause infectious diseases and spoil food.',
    keyConcepts: [
      { term: 'Microorganism', detail: 'Microscopic living organisms found in air, water, soil, and inside living hosts.' },
      { term: 'Lactobacillus', detail: 'A beneficial bacterium that converts lactose milk sugar into lactic acid, curdling milk into curd.' },
      { term: 'Fermentation', detail: 'The anaerobic conversion of sugars into alcohol and carbon dioxide by yeast (discovered by Louis Pasteur in 1857).' },
      { term: 'Antibiotics', detail: 'Chemical medicines produced by fungi and bacteria that kill or stop the growth of disease-causing bacteria (e.g., Penicillin).' },
      { term: 'Pasteurization', detail: 'Heating milk to 70 °C for 15–30 seconds and rapidly chilling it to destroy harmful pathogens without altering taste.' },
    ],
    importantPoints: [
      'Viruses reproduce only inside the living host cells of plants, animals, or bacteria; outside a host they are inert.',
      'Sir Alexander Fleming discovered the world’s first antibiotic, Penicillin, from the mold Penicillium notatum in 1929.',
      'Edward Jenner developed the first successful smallpox vaccine in 1796.',
      'Female Anopheles mosquitoes transmit the malaria protozoan Plasmodium; female Aedes mosquitoes transmit the dengue virus.',
    ],
    formulas: [
      {
        name: 'Curd Fermentation',
        expression: 'Lactose (Milk Sugar) + Lactobacillus → Lactic Acid (Curd)',
        description: 'Bacterial fermentation causing milk curdling.',
      },
    ],
    variables: [
      { symbol: 'T_past', name: 'Pasteurization Temp', unit: '°C', description: '70 °C for 15–30 seconds.' },
    ],
    examples: [
      {
        title: 'Action of Yeast in Bread Dough',
        scenario: 'Yeast powder and sugar are mixed into flour dough with warm water. Why does the dough swell up dramatically after two hours?',
        steps: ['Yeast reproduces rapidly and respires anaerobically', 'Produces carbon dioxide gas as a byproduct', 'CO₂ gas bubbles get trapped in the elastic gluten dough, expanding its volume'],
        answer: 'Accumulation of trapped CO₂ gas bubbles causes the dough to rise.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do antibiotics cure bacterial infections like strep throat but fail against viral colds and influenza?',
        hint: 'Do viruses possess bacterial cell walls or metabolic pathways targeted by antibiotics?',
        answer: 'Antibiotics target bacterial cell walls and metabolic machinery, which viruses lack completely.',
      },
    ],
    applications: [
      { icon: '💉', title: 'Childhood Immunization Vaccines', description: 'Inactivated or weakened pathogens stimulate the immune system to produce memory antibodies against polio, measles, and tetanus.' },
      { icon: '🥛', title: 'Commercial Dairy Pasteurization', description: 'Ensures packaged pouch milk remains sterile, safe, and pathogen-free for days.' },
    ],
    commonMistakes: [
      { wrong: 'All bacteria and fungi are dangerous germs that should be wiped out.', right: 'Over 99% of microbes are harmless or essential: human gut bacteria synthesize vitamins, and soil microbes recycle Earth’s nutrients.' },
    ],
    didYouKnow: 'Your body carries more bacterial cells in your gut microbiome than there are human human cells in your entire anatomical body!',
    keyTakeaway: 'Microorganisms include both vital industrial/medical allies and disease-causing pathogens controlled by vaccines and preservation.',
  },
  {
    id: 'c8-bio-conservation-plants-animals',
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Conservation of Plants and Animals',
    description: 'Study deforestation, biodiversity loss, biosphere reserves, wildlife sanctuaries, national parks, Red Data Book, and reforestation.',
    estimatedTime: 18,
    conceptId: 'photosynthesis',
    ncertChapters: [7],
    tags: ['conservation', 'deforestation', 'biodiversity', 'wildlife sanctuary', 'national park', 'biosphere reserve', 'endemic species', 'red data book', 'project tiger'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Analyze the catastrophic consequences of deforestation: desertification, drought, and loss of biodiversity',
      'Distinguish protected wildlife areas: Wildlife Sanctuaries, National Parks, and Biosphere Reserves',
      'Define endemic species and endangered species listed in the IUCN Red Data Book',
      'Describe successful wildlife conservation programs like Project Tiger and community reforestation',
    ],
    overview:
      'Biodiversity refers to the variety of living organisms existing on Earth. Unregulated human activities like deforestation, poaching, and habitat destruction push countless species toward extinction. Protected wildlife reserves and reforestation programs safeguard threatened ecosystems and preserve endangered flora and fauna.',
    keyConcepts: [
      { term: 'Biodiversity', detail: 'The total variety and variability of plant, animal, and microbial species inhabiting a specific geographical ecosystem.' },
      { term: 'Deforestation', detail: 'The widespread clearing of forests and conversion of forested land to non-forest human uses.' },
      { term: 'Desertification', detail: 'The gradual conversion of fertile topsoil into barren desert caused by soil erosion after vegetation loss.' },
      { term: 'Endemic Species', detail: 'Species of plants and animals found exclusively in a particular geographical area and nowhere else naturally (e.g., Sal and Wild Mango in Pachmarhi).' },
      { term: 'Red Data Book', detail: 'A state/global record book maintained by IUCN cataloging all documented endangered and threatened species.' },
    ],
    importantPoints: [
      'Wildlife Sanctuaries provide protection to wild animals with strictly regulated human activities.',
      'National Parks preserve entire ecosystems, flora, fauna, landscape, and historic objects, with zero commercial exploitation.',
      'Biosphere Reserves (e.g., Pachmarhi Biosphere Reserve) protect large tracts of biodiversity and tribal communities.',
      'Project Tiger was launched by the Government of India in 1973 to save Bengal Tigers from extinction.',
    ],
    formulas: [
      {
        name: 'Forest Carbon Sequestration',
        expression: 'CO₂ Captured ∝ Forest Biomass Volume',
        description: 'Deforestation increases atmospheric greenhouse gas concentrations.',
      },
    ],
    variables: [
      { symbol: 'IUCN', name: 'Conservation Status', unit: 'Category', description: 'Critically Endangered, Endangered, Vulnerable, Least Concern.' },
    ],
    examples: [
      {
        title: 'Impact of Deforestation on Rainfall',
        scenario: 'Explain how widespread tree felling causes regional droughts.',
        steps: ['Trees absorb water from soil and release huge volumes of moisture into air through transpiration', 'Transpiration moisture cools the atmosphere and forms rain clouds', 'Cutting trees reduces atmospheric humidity, causing lower precipitation and drought conditions'],
        answer: 'Reduced transpiration leads to lower atmospheric humidity and diminished rainfall.',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the fundamental difference between a Zoo and a Wildlife Sanctuary?',
        hint: 'Think about artificial enclosures vs natural native habitats.',
        answer: 'In a zoo, animals live in artificial cages for public display; in a sanctuary, wild animals thrive freely in their natural habitat with legal protection.',
      },
    ],
    applications: [
      { icon: '🐅', title: 'Project Tiger Reserves', description: 'Corbett, Ranthambore, and Kaziranga protect tiger habitats, quadrupling India’s tiger population.' },
      { icon: '📄', title: 'Paper Recycling Conservation', description: 'Recycling 1 ton of office paper saves approximately 17 mature trees and 30,000 litres of fresh water.' },
    ],
    commonMistakes: [
      { wrong: 'Reforestation means planting any random exotic invasive ornamental trees anywhere.', right: 'Reforestation means planting the native indigenous tree species that originally belonged to that specific forest ecosystem.' },
    ],
    didYouKnow: 'India is home to over 70% of the world’s entire wild tiger population, protected across more than 50 dedicated Project Tiger reserves!',
    keyTakeaway: 'Preserving biodiversity through national parks, biosphere reserves, and reforestation prevents species extinction and climate collapse.',
  },
  {
    id: 'c8-bio-cell-structure-functions',
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Cell – Structure and Functions',
    description: 'Discover cell theory, prokaryotic vs eukaryotic cells, plant vs animal cells, cell organelles, cell membrane, and chromosomes.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [8],
    tags: ['cell', 'cell theory', 'prokaryote', 'eukaryote', 'cell wall', 'membrane', 'nucleus', 'cytoplasm', 'mitochondria', 'vacuole', 'chloroplast'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'State the Cell Theory and recognize the cell as the structural and functional unit of all living organisms',
      'Distinguish prokaryotic cells (lacking membrane-bound nucleus: bacteria) from eukaryotic cells (plants, animals)',
      'Compare plant and animal cells: cell wall, chloroplasts, and large central vacuole',
      'Describe the functions of major cell organelles: nucleus (genes/chromosomes), cytoplasm, cell membrane, and mitochondria',
    ],
    overview:
      'The cell is the basic structural, functional, and biological unit of all known organisms, first observed by Robert Hooke in 1665 in cork slices. Cells vary widely in size and shape (amoeboid, spindle, spherical, elongated nerve cells). Eukaryotic cells contain organized organelles enclosed in cytoplasm surrounded by a plasma membrane.',
    keyConcepts: [
      { term: 'Cell', detail: 'The microscopic structural and functional building block of all living organisms.' },
      { term: 'Prokaryote', detail: 'Primitive cells lacking a well-defined nuclear membrane around genetic material (e.g., bacteria, blue-green algae).' },
      { term: 'Eukaryote', detail: 'Advanced cells possessing a true membrane-bound nucleus containing chromosomes and organelles.' },
      { term: 'Cell Wall', detail: 'A rigid outer protective layer composed of cellulose found exclusively in plant cells, fungi, and bacteria.' },
      { term: 'Nucleus & Genes', detail: 'The control center of the cell containing the nucleolus and chromatin/chromosomes carrying hereditary genes.' },
    ],
    importantPoints: [
      'Plant cells have a rigid cellulose cell wall to withstand mechanical stress, wind, and osmotic pressure.',
      'Plastids with green chlorophyll are called chloroplasts, responsible for photosynthesis in plant cells.',
      'Plant cells have a huge prominent central vacuole, while animal cells have multiple small temporary vacuoles.',
      'The largest single biological cell known is the egg of an ostrich (~170 mm × 130 mm).',
    ],
    formulas: [
      {
        name: 'Total Optical Magnification',
        expression: 'Magnification = Eyepiece Power (10x) × Objective Power (40x) = 400x',
        description: 'Compound microscope optical magnification.',
      },
    ],
    variables: [
      { symbol: 'μm', name: 'Micrometre', unit: '10⁻⁶ m', description: 'Microscopic cell measurement unit.' },
    ],
    examples: [
      {
        title: 'Observing Onion Peel Cells under Microscope',
        scenario: 'A thin transparent onion peel stained with methylene blue is viewed at 100x. Describe what is seen.',
        steps: ['Rectangular brick-like cells arranged in neat rows', 'Prominent dark stained nucleus near cell periphery', 'Distinct outer cell wall and plasma membrane surrounding clear cytoplasm'],
        answer: 'Brick-like cells with distinct cell walls and dark nuclei are visible.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do plant cells require a tough cell wall in addition to the cell membrane?',
        hint: 'Can plants move indoors to escape rain, heat, and high-speed winds?',
        answer: 'Plants are stationary and exposed to harsh weather; the rigid cellulose cell wall provides structural rigidity and prevents bursting from osmotic water absorption.',
      },
    ],
    applications: [
      { icon: '🔬', title: 'Cytopathology Diagnostics', description: 'Medical biopsy tests examine cell morphology under electron microscopes to diagnose cancer and cellular disorders.' },
      { icon: '🧬', title: 'Genetic Engineering & CRISPR', description: 'Manipulates nuclear DNA sequences inside eukaryotic cells to cure hereditary diseases.' },
    ],
    commonMistakes: [
      { wrong: 'The nucleus is the entire living part of a cell.', right: 'The entire living substance of a cell is the protoplasm, which comprises both the nucleus and the surrounding cytoplasm.' },
    ],
    didYouKnow: 'Human nerve cells (neurons) can measure over 1 metre in length, extending all the way from the base of your spinal cord to the tips of your toes!',
    keyTakeaway: 'The cell is life’s building block; plant cells have cell walls and chloroplasts, while eukaryotic nuclei store genetic blueprints.',
  },
  {
    id: 'c8-bio-reproduction-reaching-adolescence',
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Reproduction in Animals & Reaching Adolescence',
    description: 'Study sexual vs asexual reproduction (binary fission, budding in hydra), internal/external fertilization, puberty, hormones, and sex determination.',
    estimatedTime: 22,
    conceptId: 'cell',
    ncertChapters: [9, 10],
    tags: ['reproduction', 'fertilization', 'zygote', 'binary fission', 'hydra budding', 'metamorphosis', 'puberty', 'hormones', 'testosterone', 'estrogen', 'chromosomes'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Compare sexual reproduction (gamete fusion: sperm and ovum) with asexual modes (binary fission in Amoeba, budding in Hydra)',
      'Distinguish internal fertilization (humans, birds, dogs) from external fertilization (frogs, fish) and viviparous vs oviparous animals',
      'Describe changes during puberty triggered by pituitary hormones (testosterone in males, estrogen in females)',
      'Explain chromosomal sex determination in humans (XX female, XY male determined solely by the father’s sperm)',
    ],
    overview:
      'Reproduction ensures the continuity of animal life across generations. Sexual reproduction involves the fusion of male sperm and female ovum to form a diploid zygote that develops into an embryo. Adolescence marks the transition to sexual maturity driven by endocrine hormones (pituitary, testes, ovaries).',
    keyConcepts: [
      { term: 'Internal Fertilization', detail: 'Fertilization that takes place inside the female body (mammals, birds, reptiles).' },
      { term: 'External Fertilization', detail: 'Fertilization that occurs outside the female body in aquatic environments (frogs, fish).' },
      { term: 'Metamorphosis', detail: 'The drastic biological transformation of a larva into an adult (e.g., tadpole to frog, caterpillar to butterfly).' },
      { term: 'Binary Fission', detail: 'Asexual reproduction where a single parent organism divides into two identical daughter individuals (Amoeba).' },
      { term: 'Sex Chromosomes', detail: 'Human somatic cells have 23 pairs of chromosomes: females have XX; males have XY.' },
    ],
    importantPoints: [
      'The sex of an unborn baby is determined entirely by the father: an X-bearing sperm creates a female (XX); a Y-bearing sperm creates a male (XY).',
      'The pituitary gland (master endocrine gland) secretes hormones that stimulate testes to release testosterone and ovaries to release estrogen.',
      'Viviparous animals give birth to young live babies; oviparous animals lay eggs.',
      'A balanced diet, regular exercise, and personal hygiene are essential during adolescent growth spurts.',
    ],
    formulas: [
      {
        name: 'Sex Determination Cross',
        expression: 'Female Ovum (X) + Male Sperm (X or Y) → 50% Female (XX) : 50% Male (XY)',
        description: 'Chromosomal genetic inheritance.',
      },
    ],
    variables: [
      { symbol: 'XX', name: 'Female Zygote', unit: 'genotype', description: 'Two X chromosomes.' },
      { symbol: 'XY', name: 'Male Zygote', unit: 'genotype', description: 'One X and one Y chromosome.' },
    ],
    examples: [
      {
        title: 'Sex Determination Probability',
        scenario: 'Explain why a mother is never biologically responsible for the sex of her child.',
        steps: ['Mother always contributes an X chromosome through the egg', 'Father produces 50% X-sperms and 50% Y-sperms', 'If an X-sperm fertilizes the egg → Baby is female (XX)', 'If a Y-sperm fertilizes the egg → Baby is male (XY)'],
        answer: 'Sex is determined solely by whether the father’s sperm carries an X or Y chromosome.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why do frogs and fish lay hundreds of eggs in water during external fertilization, while humans produce only one egg at a time?',
        hint: 'Consider water currents, predators, and fertilization chances.',
        answer: 'Exposed aquatic eggs face high predation and water currents; laying hundreds ensures at least a few survive to complete fertilization and development.',
      },
    ],
    applications: [
      { icon: '👶', title: 'In Vitro Fertilization (IVF)', description: 'Assisted reproductive technology fertilizes ovum and sperm in laboratory culture for couples facing fertility challenges.' },
      { icon: '🩺', title: 'Endocrine Hormone Therapies', description: 'Treats thyroid disorders, diabetes (insulin), and growth hormone deficiencies in growing teenagers.' },
    ],
    commonMistakes: [
      { wrong: 'Blaming mothers for giving birth to girl children rather than boys.', right: 'Scientifically, the mother contributes only X chromosomes; the father’s sperm alone determines whether the offspring is male or female.' },
    ],
    didYouKnow: 'A human fertilized zygote measures just 0.1 mm in diameter, yet contains all the genetic DNA instructions to construct a complete human body with 37 trillion cells!',
    keyTakeaway: 'Animals reproduce sexually via gamete fertilization or asexually; puberty and development are regulated by endocrine hormones.',
  },

  /* ========================================================================= */
  /* CLASS 8 - MATHEMATICS (5 Topics)                                          */
  /* ========================================================================= */
  {
    id: 'c8-math-rational-numbers',
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Rational Numbers and Properties',
    description: 'Master rational numbers (p/q), closure, commutative, associative, distributive properties, additive/multiplicative inverse, and number line density.',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [1],
    tags: ['rational numbers', 'fractions', 'closure', 'commutative', 'associative', 'distributive', 'additive inverse', 'reciprocal'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Define a rational number as any number expressible in the form p/q where p, q ∈ ℤ and q ≠ 0',
      'Verify closure, commutative, and associative properties under addition, subtraction, multiplication, and division',
      'Apply additive inverse (−a/b) and multiplicative inverse (reciprocal b/a) to simplify expressions',
      'Find infinitely many rational numbers between any two given rational numbers using the mean method: (a + b) / 2',
    ],
    overview:
      'A rational number is defined as a number that can be written in the quotient form p/q, where p and q are integers and q ≠ 0. The set of rational numbers (ℚ) is closed under addition, subtraction, and multiplication. Between any two rational numbers, there exist infinitely many rational numbers (density property).',
    keyConcepts: [
      { term: 'Rational Number (ℚ)', detail: 'Any number that can be expressed as p/q where p, q are integers and q ≠ 0.' },
      { term: 'Additive Identity', detail: '0 is the additive identity: a/b + 0 = 0 + a/b = a/b.' },
      { term: 'Multiplicative Identity', detail: '1 is the multiplicative identity: a/b × 1 = 1 × a/b = a/b.' },
      { term: 'Multiplicative Inverse (Reciprocal)', detail: 'For rational number a/b (a ≠ 0), its reciprocal is b/a such that (a/b) × (b/a) = 1.' },
      { term: 'Density Property', detail: 'Between any two distinct rational numbers, there are an infinite number of rational numbers.' },
    ],
    importantPoints: [
      'Rational numbers are NOT closed under division because division by zero (q = 0) is undefined.',
      'Subtraction and division are neither commutative nor associative for rational numbers.',
      'Distributive property: a/b × (c/d + e/f) = (a/b × c/d) + (a/b × e/f).',
      'Rational numbers can be represented as terminating or non-terminating repeating decimals.',
    ],
    formulas: [
      {
        name: 'Mean of Two Rationals',
        expression: 'Middle Rational = (a + b) ÷ 2',
        description: 'Finds a rational number strictly between a and b.',
      },
      {
        name: 'Distributive Law',
        expression: 'a × (b + c) = a × b + a × c',
        description: 'Expands rational operations.',
      },
    ],
    variables: [
      { symbol: 'p/q', name: 'Rational Number', unit: 'ℚ', description: 'Fraction where p, q ∈ ℤ, q ≠ 0.' },
    ],
    examples: [
      {
        title: 'Using Properties to Compute',
        scenario: 'Find: (−2/3) × (3/5) + (5/2) − (3/5) × (1/6)',
        steps: ['Rearrange using Commutative Law: (−2/3) × (3/5) − (3/5) × (1/6) + 5/2', 'Factor out (3/5) using Distributive Law: 3/5 × [−2/3 − 1/6] + 5/2', 'Inside brackets: (−4 − 1)/6 = −5/6', 'Multiply: (3/5) × (−5/6) = −3/6 = −1/2', 'Add 5/2: −1/2 + 5/2 = 4/2 = 2'],
        answer: 'Result = 2',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find three rational numbers between 1/4 and 1/2.',
        hint: 'Convert to common denominator: 1/4 = 10/40 and 1/2 = 20/40.',
        answer: '11/40, 12/40, 13/40 (or 3/8, 5/16, 7/16)',
      },
    ],
    applications: [
      { icon: '📐', title: 'Precision Engineering Tolerances', description: 'Mechanical parts specify micrometre dimensions as precise rational fractions (±0.005 mm).' },
      { icon: '📈', title: 'Stock Ratios & Interest Calculations', description: 'Financial discount rates and fractional equity ownership are computed with rational arithmetic.' },
    ],
    commonMistakes: [
      { wrong: '0 is not a rational number because it cannot be written as a fraction.', right: '0 IS a rational number because it can be written as 0/1, 0/5, 0/(−3), etc. (q ≠ 0).' },
    ],
    didYouKnow: 'Hippasus of Metapontum discovered in the 5th century BCE that √2 cannot be written as a rational fraction p/q, startling the ancient Pythagoreans who believed all numbers were rational!',
    keyTakeaway: 'Rational numbers (p/q) obey algebraic properties and form an infinitely dense number line.',
  },
  {
    id: 'c8-math-linear-equations-one-variable',
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Linear Equations in One Variable',
    description: 'Solve equations with variables on both sides, reducible forms, fractional coefficients, and applications to word problems.',
    estimatedTime: 20,
    conceptId: 'geometry',
    ncertChapters: [2],
    tags: ['linear equations', 'variable', 'cross multiplication', 'transposition', 'algebra', 'lhs', 'rhs', 'age problems'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Solve linear equations having algebraic variable terms on both sides of the equals sign',
      'Simplify complex equations by clearing parentheses and reducing fractional expressions via LCM',
      'Solve equations reducible to linear form using Cross-Multiplication: (ax + b)/(cx + d) = m/n',
      'Formulate and solve multi-step word problems involving digits, ages, money, and perimeter',
    ],
    overview:
      'A linear equation in one variable is an algebraic equation where the highest exponent power of the variable is 1. When variable terms appear on both sides of the equation, transposition or cross-multiplication isolates all variable terms on one side and numerical constants on the other.',
    keyConcepts: [
      { term: 'Linear Equation', detail: 'An algebraic equation in which the maximum degree of the unknown variable is exactly 1 (e.g., 2x + 3 = 7).' },
      { term: 'Cross-Multiplication', detail: 'For (ax + b)/(cx + d) = m/n, cross-multiplying gives n(ax + b) = m(cx + d).' },
      { term: 'Root / Solution', detail: 'The unique numerical value of the variable making LHS = RHS.' },
    ],
    importantPoints: [
      'Always simplify both sides by expanding brackets before transposing variable terms.',
      'Multiply entire equation by the LCM of all denominators to eliminate fractional terms instantly.',
      'Check answers by substituting the calculated root back into both LHS and RHS.',
    ],
    formulas: [
      {
        name: 'Cross-Multiplication Rule',
        expression: '(ax + b) ÷ (cx + d) = m ÷ n  ⇒  n(ax + b) = m(cx + d)',
        description: 'Converts rational linear fractions into standard linear form.',
      },
    ],
    variables: [
      { symbol: 'x', name: 'Unknown Variable', unit: 'variable', description: 'The variable to solve for.' },
    ],
    examples: [
      {
        title: 'Equation with Variables on Both Sides',
        scenario: 'Solve: 5x + 9 = 5 + 3x',
        steps: ['Transpose 3x to LHS: 5x − 3x + 9 = 5', '2x + 9 = 5', 'Transpose 9 to RHS: 2x = 5 − 9 = −4', 'Divide by 2: x = −4 / 2 = −2', 'Check: LHS = 5(−2) + 9 = −1; RHS = 5 + 3(−2) = −1 (LHS = RHS)'],
        answer: 'x = −2',
      },
      {
        title: 'Two-Digit Number Problem',
        scenario: 'The sum of the digits of a two-digit number is 9. When digits are reversed, the new number is 27 greater than the original. Find the original number.',
        steps: ['Let tens digit be x, units digit is (9 − x)', 'Original number = 10x + (9 − x) = 9x + 9', 'Reversed number = 10(9 − x) + x = 90 − 9x', 'Equation: (90 − 9x) − (9x + 9) = 27', '81 − 18x = 27 ⇒ 18x = 54 ⇒ x = 3', 'Units digit = 9 − 3 = 6; Original number = 36'],
        answer: 'Original number = 36',
      },
    ],
    practiceQuestions: [
      {
        question: 'Solve for x: (x + 1) / (2x + 3) = 3 / 8',
        hint: 'Use cross-multiplication: 8(x + 1) = 3(2x + 3).',
        answer: 'x = 0.5  (8x + 8 = 6x + 9 ⇒ 2x = 1 ⇒ x = 1/2)',
      },
    ],
    applications: [
      { icon: '💰', title: 'Currency & Profit Optimization', description: 'Calculates break-even units for manufacturing where total revenue equals total fixed plus variable costs.' },
      { icon: '🧪', title: 'Chemistry Solution Dilution', description: 'Calculates exact liquid volume additions to achieve specified target chemical molarity concentrations.' },
    ],
    commonMistakes: [
      { wrong: 'Forgetting to multiply the entire term when cross-multiplying: (x + 1)/2 = 3 ⇒ x + 1 = 3.', right: 'You must multiply both sides by the denominator: x + 1 = 3 × 2 = 6.' },
    ],
    didYouKnow: 'The equals sign "=" was invented in 1557 by Welsh mathematician Robert Recorde, who chose two parallel equal-length lines because "noe 2 thynges can be moare equalle"!',
    keyTakeaway: 'Linear equations with variables on both sides are systematically solved by cross-multiplication, LCM clearing, and transposition.',
  },
  {
    id: 'c8-math-understanding-quadrilaterals',
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Understanding Quadrilaterals & Polygons',
    description: 'Explore convex/concave polygons, interior angle sum formula (n − 2) × 180°, exterior angles (360°), and properties of special quadrilaterals.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [3],
    tags: ['quadrilaterals', 'polygons', 'parallelogram', 'rhombus', 'rectangle', 'square', 'trapezium', 'kite', 'angle sum'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Classify polygons by side count and distinguish convex polygons from concave polygons',
      'Calculate polygon interior angle sum: (n − 2) × 180° and exterior angle sum (always 360°)',
      'Identify and apply properties of Parallelograms (opposite sides/angles equal, diagonals bisect)',
      'Analyze special quadrilaterals: Rhombus (perpendicular diagonals), Rectangle (equal diagonals, 90°), Square, and Trapezium',
    ],
    overview:
      'A polygon is a simple closed curve made up entirely of line segments. A quadrilateral is a 4-sided polygon whose interior angles sum to 360°. Parallelograms possess rich symmetry: opposite sides and opposite angles are congruent, and their diagonals bisect each other.',
    keyConcepts: [
      { term: 'Convex Polygon', detail: 'A polygon where all interior angles are strictly less than 180° and all diagonals lie completely inside.' },
      { term: 'Regular Polygon', detail: 'A polygon that is both equiangular (all angles equal) and equilateral (all sides equal).' },
      { term: 'Parallelogram', detail: 'A quadrilateral with both pairs of opposite sides parallel and equal, and opposite angles equal.' },
      { term: 'Rhombus', detail: 'A parallelogram with 4 equal sides whose diagonals bisect each other perpendicularly at 90°.' },
      { term: 'Rectangle', detail: 'A parallelogram with 4 right angles (90°) whose diagonals are equal in length.' },
    ],
    importantPoints: [
      'The sum of the interior angles of an n-sided polygon is S = (n − 2) × 180°.',
      'The sum of the exterior angles of ANY convex polygon is always exactly 360°, regardless of the number of sides.',
      'For a regular polygon with n sides, each exterior angle = 360° / n, and each interior angle = 180° − (360° / n).',
      'A square is simultaneously a rectangle, a rhombus, and a parallelogram.',
    ],
    formulas: [
      {
        name: 'Interior Angle Sum of Polygon',
        expression: 'S_int = (n − 2) × 180°',
        description: 'Sum of all interior angles for an n-sided polygon.',
      },
      {
        name: 'Exterior Angle of Regular Polygon',
        expression: 'Exterior Angle = 360° ÷ n',
        description: 'Each exterior angle of a regular polygon with n sides.',
      },
    ],
    variables: [
      { symbol: 'n', name: 'Number of Sides', unit: 'integer', description: 'Side count of polygon (n ≥ 3).' },
      { symbol: 'S_int', name: 'Interior Angle Sum', unit: 'degrees (°)', description: 'Total interior angle degrees.' },
    ],
    examples: [
      {
        title: 'Interior Angles of a Regular Hexagon',
        scenario: 'Find the measure of each interior angle of a regular hexagon (n = 6).',
        steps: ['Interior angle sum S = (6 − 2) × 180° = 4 × 180° = 720°', 'Each angle in a regular hexagon = 720° / 6 = 120°', 'Alternative: Exterior angle = 360° / 6 = 60° ⇒ Interior = 180° − 60° = 120°'],
        answer: 'Each interior angle = 120°',
      },
    ],
    practiceQuestions: [
      {
        question: 'Two adjacent angles of a parallelogram are in the ratio 3 : 2. Find the measure of all four angles.',
        hint: 'Adjacent angles in a parallelogram are supplementary (sum = 180°).',
        answer: '108°, 72°, 108°, 72°  (3x + 2x = 180° ⇒ x = 36°; 3x = 108°, 2x = 72°)',
      },
    ],
    applications: [
      { icon: '🏛️', title: 'Architectural Geodesic Domes', description: 'Interlocking regular pentagons and hexagons distribute structural loads evenly across stadium domes.' },
      { icon: '🐝', title: 'Honeycomb Hexagonal Tessellation', description: 'Bees build hexagonal wax cells because regular hexagons tile the 2D plane with minimum perimeter for maximum honey volume.' },
    ],
    commonMistakes: [
      { wrong: 'The exterior angle sum increases when a polygon has more sides (e.g., octagon exterior sum > triangle exterior sum).', right: 'The sum of all exterior angles is ALWAYS strictly 360° for EVERY polygon, whether 3 sides or 100 sides!' },
    ],
    didYouKnow: 'The regular hexagon is one of only three regular polygons that can tile a 2D floor completely without leaving any gaps (along with the equilateral triangle and square)!',
    keyTakeaway: 'Polygon interior angles sum to (n − 2) × 180°; exterior angles always sum to 360°; parallelograms share core diagonal and angle symmetries.',
  },
  {
    id: 'c8-math-mensuration-surface-area-volume',
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Mensuration: Area, Surface Area and Volume',
    description: 'Calculate areas of trapezia and general quadrilaterals, total/lateral surface area, and volume of cubes, cuboids, and cylinders.',
    estimatedTime: 22,
    conceptId: 'geometry',
    ncertChapters: [11],
    tags: ['mensuration', 'trapezium', 'cuboid', 'cube', 'cylinder', 'surface area', 'volume', 'capacity', 'litres'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Calculate the area of a trapezium: Area = ½ × (a + b) × h and general quadrilaterals',
      'Compute lateral and total surface area of cuboids, cubes, and right circular cylinders',
      'Calculate volume and liquid capacity of 3D solids (converting m³ and cm³ to litres: 1 m³ = 1000 L)',
      'Solve practical problems on painting walls, plastering tanks, and metal casting volumes',
    ],
    overview:
      'Mensuration is the branch of mathematics dealing with the geometric measurement of lengths, areas, and volumes. Two-dimensional figures enclose surface area, while three-dimensional solid shapes (cuboids, cubes, cylinders) occupy space measured as volume and internal liquid capacity.',
    keyConcepts: [
      { term: 'Trapezium Area', detail: 'Area = ½ × (sum of parallel sides) × (perpendicular distance between them) = ½(a + b)h.' },
      { term: 'Cuboid', detail: 'A 3D box of length l, breadth b, and height h: TSA = 2(lb + bh + lh); Volume = l × b × h.' },
      { term: 'Cube', detail: 'A 3D solid with equal sides of edge a: TSA = 6a²; LSA = 4a²; Volume = a³.' },
      { term: 'Cylinder', detail: 'A solid circular cylinder of radius r and height h: CSA = 2πrh; TSA = 2πr(r + h); Volume = πr²h.' },
      { term: 'Liquid Capacity', detail: 'The internal volume of a container: 1 Litre = 1000 cm³; 1 m³ = 1000 Litres.' },
    ],
    importantPoints: [
      'Lateral Surface Area (LSA) excludes top and bottom faces (useful for painting room walls or wrapping cylinder labels).',
      'Total Surface Area (TSA) includes all enclosing boundary faces.',
      'When an object is melted and recast into another shape, its total volume remains strictly conserved.',
    ],
    formulas: [
      {
        name: 'Area of Trapezium',
        expression: 'Area = ½ × (a + b) × h',
        description: 'Area of trapezium with parallel sides a, b and height h.',
      },
      {
        name: 'Cylinder Volume & Surface Area',
        expression: 'Volume = πr²h  and  TSA = 2πr(r + h)',
        description: 'Volume and total surface area of a cylinder.',
      },
      {
        name: 'Cuboid TSA & Volume',
        expression: 'TSA = 2(lb + bh + lh)  and  Volume = l × b × h',
        description: 'Surface area and volume of a cuboid.',
      },
    ],
    variables: [
      { symbol: 'r', name: 'Radius', unit: 'm or cm', description: 'Base radius of cylinder.' },
      { symbol: 'h', name: 'Height', unit: 'm or cm', description: 'Perpendicular height.' },
      { symbol: 'V', name: 'Volume', unit: 'm³ or cm³', description: 'Three-dimensional cubic space.' },
    ],
    examples: [
      {
        title: 'Cylindrical Water Tank Capacity',
        scenario: 'A cylindrical water storage tank has a radius of 1.4 m and a height of 5 m. How many litres of water can it hold?',
        steps: ['Volume V = πr²h = (22/7) × (1.4)² × 5', 'V = (22/7) × 1.96 × 5 = 22 × 0.28 × 5 = 30.8 m³', 'Convert to litres: 1 m³ = 1000 Litres', 'Capacity = 30.8 × 1000 = 30,800 Litres'],
        answer: 'Capacity = 30,800 Litres',
      },
    ],
    practiceQuestions: [
      {
        question: 'A cuboid of dimensions 60 cm × 54 cm × 30 cm is cut into small cubes of edge 6 cm. How many small cubes can be formed?',
        hint: 'Divide the volume of the cuboid by the volume of one small cube.',
        answer: '450 cubes  [(60×54×30) / (6×6×6) = 10 × 9 × 5 = 450]',
      },
    ],
    applications: [
      { icon: '🛢️', title: 'Oil Tanker Fabrication', description: 'Engineers optimize cylindrical tank dimensions to minimize steel surface area for a required oil volume capacity.' },
      { icon: '🏠', title: 'Civil Construction Estimation', description: 'Computes exact cubic metres of concrete mix required for foundation slabs and ceiling roofs.' },
    ],
    commonMistakes: [
      { wrong: '1 m³ is equal to 100 Litres of water.', right: '1 m³ is equal to 1,000 Litres of water (since 1 m = 100 cm, 1 m³ = 1,000,000 cm³, and 1000 cm³ = 1 L).' },
    ],
    didYouKnow: 'Archimedes was so proud of proving that a sphere inscribed inside a cylinder has exactly 2/3 of the cylinder’s volume and surface area that he requested the diagram carved on his tombstone!',
    keyTakeaway: 'Mensuration formulas compute surface area and 3D volume for cuboids, cubes, cylinders, and trapezia.',
  },
  {
    id: 'c8-math-exponents-and-powers',
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Exponents and Powers',
    description: 'Master negative exponents, laws of exponents, standard scientific notation for very large and microscopic numbers.',
    estimatedTime: 20,
    conceptId: 'mole',
    ncertChapters: [12],
    tags: ['exponents', 'powers', 'negative exponents', 'scientific notation', 'standard form', 'laws of exponents'],
    simulationId: 'mole-lab',
    learningObjectives: [
      'Understand negative integral exponents: a⁻ⁿ = 1 / aⁿ (where a ≠ 0)',
      'Apply the 5 Laws of Exponents to multiply, divide, and power terms with identical or distinct bases',
      'Convert very large numbers (astronomical distances) into standard scientific notation (m × 10ⁿ)',
      'Express microscopic quantities (atomic diameters, cell sizes) in standard scientific form with negative powers',
    ],
    overview:
      'Exponents and powers provide a compact notation for expressing repeated multiplication of numbers. Negative exponents represent reciprocal fractions (a⁻ᵐ = 1/aᵐ). Standard scientific notation (m × 10ⁿ, where 1 ≤ m < 10) allows scientists to seamlessly compare astronomical distances and subatomic dimensions.',
    keyConcepts: [
      { term: 'Base and Exponent', detail: 'In expression aⁿ, "a" is the base and "n" is the exponent or index power.' },
      { term: 'Negative Exponent', detail: 'For any non-zero integer a: a⁻ᵐ = 1 / aᵐ (the multiplicative inverse of aᵐ).' },
      { term: 'Zero Exponent Law', detail: 'Any non-zero base raised to the power of zero equals 1: a⁰ = 1.' },
      { term: 'Standard Scientific Form', detail: 'A number written as k × 10ⁿ where 1.0 ≤ k < 10 and n is an integer exponent.' },
    ],
    importantPoints: [
      'Product law: aᵐ × aⁿ = aᵐ⁺ⁿ (same base, add powers).',
      'Quotient law: aᵐ ÷ aⁿ = aᵐ⁻ⁿ (same base, subtract powers).',
      'Power of a power: (aᵐ)ⁿ = aᵐⁿ.',
      'Power of product: aᵐ × bᵐ = (ab)ᵐ.',
      'Power of quotient: aᵐ ÷ bᵐ = (a/b)ᵐ.',
    ],
    formulas: [
      {
        name: 'Laws of Exponents',
        expression: 'aᵐ × aⁿ = aᵐ⁺ⁿ  |  aᵐ ÷ aⁿ = aᵐ⁻ⁿ  |  (aᵐ)ⁿ = aᵐⁿ  |  a⁻ⁿ = 1/aⁿ',
        description: 'Fundamental algebraic rules governing exponents.',
      },
    ],
    variables: [
      { symbol: 'a, b', name: 'Bases', unit: 'non-zero reals', description: 'Base numbers.' },
      { symbol: 'm, n', name: 'Exponents', unit: 'integers', description: 'Power indices.' },
    ],
    examples: [
      {
        title: 'Simplifying with Laws of Exponents',
        scenario: 'Simplify: (2⁻³ × 2⁵) ÷ 2²',
        steps: ['Numerator: 2⁻³ × 2⁵ = 2^(−3 + 5) = 2²', 'Divide: 2² ÷ 2² = 2^(2 − 2) = 2⁰ = 1'],
        answer: '1',
      },
      {
        title: 'Converting to Standard Scientific Form',
        scenario: 'Express the size of a plant cell (0.00001275 m) in standard scientific form.',
        steps: ['Shift decimal 5 places to the right to get 1.275 (between 1 and 10)', 'Since decimal moved right 5 places, multiply by 10⁻⁵'],
        answer: '1.275 × 10⁻⁵ metres',
      },
    ],
    practiceQuestions: [
      {
        question: 'Evaluate: (1/3)⁻² + (1/2)⁻³ + (1/4)⁻²',
        hint: 'Use (1/a)⁻ⁿ = aⁿ.',
        answer: '33  (3² + 2³ + 4² = 9 + 8 + 16 = 33)',
      },
    ],
    applications: [
      { icon: '🌌', title: 'Astrophysics Distance Scales', description: 'Expresses speed of light (3.0 × 10⁸ m/s) and distance to Sun (1.496 × 10¹¹ m) compactly.' },
      { icon: '⚛️', title: 'Avogadro’s Number', description: 'Chemists count molecules in moles using 6.022 × 10²³ entities.' },
    ],
    commonMistakes: [
      { wrong: 'Adding exponents when bases are different: 2³ × 3³ = 5³ or 6⁶.', right: 'When bases are different but exponents match, multiply bases: 2³ × 3³ = (2 × 3)³ = 6³ = 216.' },
    ],
    didYouKnow: 'The number of atoms in the entire observable universe is estimated to be approximately 10⁸⁰ (a 1 followed by 80 zeros)!',
    keyTakeaway: 'Exponents compress repetitive arithmetic into compact laws and standard scientific notation for astronomical and atomic scales.',
  },

  /* ------------------------------------------------ Class 8: Computer Science (5 Topics) */
  {
    id: 'c8-cs-variables-data-types-logic',
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Variables, Data Types & Logic Gates',
    description: 'Explore memory storage variables, basic data types (Integer, Float, String, Boolean), and digital logic gates (AND, OR, NOT).',
    estimatedTime: 20,
    conceptId: 'programming-constructs',
    tags: ['variables', 'data types', 'integer', 'string', 'boolean', 'logic gates', 'truth tables'],
    simulationId: 'search-visualizer',
    ncertChapters: [1],
    learningObjectives: [
      'Define a variable as a named memory location that stores dynamic data values.',
      'Differentiate primitive data types: Integer (whole numbers), Float (decimals), String (text), and Boolean (True/False).',
      'Construct and evaluate digital logic truth tables for AND, OR, and NOT gates.',
    ],
    overview:
      'In computer programming, variables hold values that can change during execution. Data types determine what operations can be performed on those values. Logic gates represent physical silicon switches that compute binary logic inside the CPU.',
    keyConcepts: [
      { term: 'Variable', detail: 'A named storage location in RAM with an assigned data type and value.' },
      { term: 'Data Types', detail: 'int (e.g. 42), float (e.g. 3.14), str (e.g. "LabMate"), bool (True or False).' },
      { term: 'Logic Gates', detail: 'Hardware circuits implementing fundamental Boolean logic: AND (AB), OR (A+B), NOT (A\').' },
    ],
    importantPoints: [
      'Variable names cannot start with numbers and cannot use reserved programming keywords.',
      'Adding two numbers performs mathematical addition (5 + 3 = 8); adding two strings performs concatenation ("5" + "3" = "53").',
      'The NAND gate and NOR gate are universal logic gates capable of constructing any digital computer circuit.',
    ],
    formulas: [
      { name: 'Boolean Output Table', expression: 'AND: Y = A · B  |  OR: Y = A + B  |  NOT: Y = A\'', description: 'Logic gate expressions.' },
    ],
    variables: [
      { symbol: 'A, B', name: 'Binary Inputs', unit: '0 or 1', description: 'Logic gate input signals.' },
      { symbol: 'Y', name: 'Output Signal', unit: '0 or 1', description: 'Resulting binary output.' },
    ],
    examples: [
      {
        title: 'Evaluating an AND Gate Truth Table',
        scenario: 'What is the output Y when input A = 1 and input B = 0 for an AND gate?',
        steps: ['AND rule: Output is 1 only when BOTH inputs are 1', 'A = 1, B = 0 ⇒ 1 · 0 = 0'],
        answer: 'Output Y = 0',
      },
    ],
    practiceQuestions: [
      {
        question: 'What data type should be used to store a student\'s test percentage (e.g. 87.5%)?',
        hint: 'It contains a decimal point.',
        answer: 'Float (Floating-Point Real Number).',
      },
    ],
    applications: [
      { icon: '⚡', title: 'Silicon Microprocessor Design', description: 'Modern smartphone processors contain over 15 billion microscopic transistors configured as interconnected logic gates.' },
    ],
    commonMistakes: [
      { wrong: 'Assuming "10" (string) is the same as 10 (integer).', right: 'Strings represent literal text characters; integers represent numerical quantities for math calculations.' },
    ],
    didYouKnow: 'The Apollo Guidance Computer was one of the first computers to use integrated circuits, containing 2,800 dual-three-input NOR gate chips!',
    keyTakeaway: 'Variables store categorized typed data in memory, and logic gates compute binary truth tables.',
  },
  {
    id: 'c8-cs-bubble-sort-mechanics',
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Bubble Sort: Step-by-Step Swaps',
    description: 'Watch adjacent elements compare and swap so the largest numbers "bubble" up to their correct final positions.',
    estimatedTime: 20,
    conceptId: 'sorting-algorithms',
    tags: ['sorting', 'bubble sort', 'adjacent swap', 'array pass', 'comparisons', 'swaps'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [2],
    learningObjectives: [
      'Understand how Bubble Sort compares adjacent pairs (A[j] and A[j+1]) and swaps them if out of order.',
      'Recognize that after pass 1, the largest element is guaranteed to be at the last index.',
      'Count total passes (n - 1) and calculate worst-case comparison count n(n - 1) / 2.',
    ],
    overview:
      'Bubble Sort is an intuitive comparison sorting algorithm. It repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. With each complete pass, the largest remaining unsorted value "bubbles" to the right.',
    keyConcepts: [
      { term: 'Adjacent Comparison', detail: 'Comparing neighboring array elements at index j and j + 1.' },
      { term: 'Swap Operation', detail: 'Exchanging the positions of two values using a temporary holding variable.' },
      { term: 'Sorted Partition', detail: 'The rightmost portion of the array that is permanently sorted after each pass.' },
    ],
    importantPoints: [
      'In pass 1, the largest item reaches index n-1. In pass 2, the 2nd largest reaches index n-2.',
      'For an array of n elements, Bubble Sort requires exactly n - 1 passes in the worst case.',
      'If an entire pass completes with zero swaps, the list is already sorted and can terminate early.',
    ],
    formulas: [
      { name: 'Bubble Sort Comparisons', expression: 'Total Comparisons = n(n − 1) / 2', description: 'Worst-case comparisons for array of size n.' },
    ],
    variables: [
      { symbol: 'n', name: 'Array Size', unit: 'elements', description: 'Number of elements in array.' },
      { symbol: 'pass', name: 'Pass Index', unit: '1 to n-1', description: 'Active outer loop pass.' },
    ],
    examples: [
      {
        title: 'Tracing Pass 1 on [5, 1, 4, 2]',
        scenario: 'Perform Pass 1 of Bubble Sort on [5, 1, 4, 2].',
        steps: [
          'Compare 5 and 1: 5 > 1 ⇒ Swap → [1, 5, 4, 2]',
          'Compare 5 and 4: 5 > 4 ⇒ Swap → [1, 4, 5, 2]',
          'Compare 5 and 2: 5 > 2 ⇒ Swap → [1, 4, 2, 5]',
        ],
        answer: 'After Pass 1: [1, 4, 2, 5] (largest element 5 bubbled to end)',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many total comparisons are needed to Bubble Sort a reverse-ordered list of 5 numbers in the worst case?',
        hint: 'Use n(n-1)/2 with n = 5.',
        answer: '10 comparisons (5 × 4 / 2 = 10).',
      },
    ],
    applications: [
      { icon: '📊', title: 'Educational Algorithm Visualizers', description: 'Bubble Sort is widely used in introductory computer science to teach algorithm analysis, loop invariants, and swap logic.' },
    ],
    commonMistakes: [
      { wrong: 'Thinking Bubble Sort compares non-adjacent elements across the array.', right: 'Bubble sort strictly compares adjacent neighbors (index j with index j+1).' },
    ],
    didYouKnow: 'Former US President Barack Obama was once asked in an interview at Google how to sort 1 million 32-bit integers, and he correctly answered: "Bubble sort would be the wrong way to go!"',
    keyTakeaway: 'Bubble sort repeatedly swaps adjacent neighbors until the list is sorted in n(n-1)/2 worst-case steps.',
  },
  {
    id: 'c8-cs-binary-search-intuition',
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Binary Search Intuition on Sorted Data',
    description: 'Learn the power of Divide and Conquer: halve the search space at every step to find items in logarithmic time.',
    estimatedTime: 20,
    conceptId: 'searching-algorithms',
    tags: ['search', 'binary search', 'divide and conquer', 'midpoint', 'logarithmic', 'sorted list'],
    simulationId: 'search-visualizer',
    ncertChapters: [3],
    learningObjectives: [
      'Explain the precondition for Binary Search: the dataset MUST be sorted in advance.',
      'Calculate the midpoint index: mid = (low + high) // 2.',
      'Understand how discarding half the search interval at each check leads to logarithmic O(log₂ n) speed.',
    ],
    overview:
      'Binary Search is a remarkably fast searching algorithm for sorted datasets. It compares the target key with the middle element. If the target is smaller, it eliminates the entire right half; if larger, it eliminates the left half.',
    keyConcepts: [
      { term: 'Divide and Conquer', detail: 'Breaking a problem into smaller sub-problems of half the original size.' },
      { term: 'Midpoint (mid)', detail: 'The center index of the current active search bounds: mid = floor((low + high) / 2).' },
      { term: 'Bound Adjustment', detail: 'If target < A[mid], set high = mid - 1; if target > A[mid], set low = mid + 1.' },
    ],
    importantPoints: [
      'Binary Search CANNOT run on unsorted data.',
      'With each comparison, the number of candidate elements is divided by 2.',
      'For a list of 1,024 sorted elements, Binary Search takes at most 10 comparisons (since 2¹⁰ = 1024).',
    ],
    formulas: [
      { name: 'Binary Search Max Steps', expression: 'Max Comparisons = ⌈log₂ (n + 1)⌉', description: 'Logarithmic worst-case comparisons.' },
    ],
    variables: [
      { symbol: 'low, high', name: 'Search Bounds', unit: 'index', description: 'Current boundary pointers.' },
      { symbol: 'mid', name: 'Midpoint', unit: 'index', description: 'Active element being inspected.' },
    ],
    examples: [
      {
        title: 'Binary Search for 42 in [10, 20, 30, 42, 50, 60, 70]',
        scenario: 'Find 42 in a sorted 7-element array.',
        steps: [
          'Pass 1: low=0, high=6 ⇒ mid=(0+6)/2=3. Element A[3]=42.',
          '42 == 42 ? Yes! Found on the very first comparison.',
        ],
        answer: 'Found at index 3 in 1 comparison (Best Case)',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the maximum number of comparisons Binary Search needs to find any word in a dictionary of 1,000,000 words?',
        hint: 'Find the power of 2 closest to 1,000,000 (2²⁰ = 1,048,576).',
        answer: 'At most 20 comparisons.',
      },
    ],
    applications: [
      { icon: '📖', title: 'Dictionary & Library Search', description: 'Opening a dictionary in the middle to see if your word comes before or after is the human implementation of Binary Search.' },
    ],
    commonMistakes: [
      { wrong: 'Attempting Binary Search on an unsorted list without sorting it first.', right: 'Binary Search logic relies entirely on monotonic ordering to know which half to discard.' },
    ],
    didYouKnow: 'Even though binary search is a simple idea, the first bug-free implementation in programming literature took over 16 years to be published!',
    keyTakeaway: 'Binary search halves the remaining search interval every check, requiring only O(log n) comparisons.',
  },
  {
    id: 'c8-cs-python-language-syntax',
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Introduction to Python Language Syntax',
    description: 'Learn clear Python syntax: print statements, variables, user inputs, indentation, and basic math operations.',
    estimatedTime: 20,
    conceptId: 'python-programming',
    tags: ['python', 'syntax', 'indentation', 'print', 'input', 'variables', 'comments'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [4],
    learningObjectives: [
      'Write basic Python programs using print(), input(), and arithmetic operators (+, -, *, /, //, %).',
      'Understand that Python uses strict whitespace indentation (4 spaces) instead of curly braces.',
      'Use comments (#) to document code clarity.',
    ],
    overview:
      'Python is a high-level, human-readable, interpreted programming language created by Guido van Rossum. Its clean syntax emphasizes readability, making it the most popular language for beginners, data science, and AI.',
    keyConcepts: [
      { term: 'Interpreted Language', detail: 'Python executes code line-by-line without requiring pre-compilation into machine binaries.' },
      { term: 'Indentation', detail: 'Leading whitespace used to delimit code blocks inside functions, conditionals, and loops.' },
      { term: 'Floor Division & Modulo', detail: '// divides and rounds down to integer; % returns the division remainder.' },
    ],
    importantPoints: [
      'Python is case-sensitive: Total and total are two completely separate variables.',
      'The input() function always returns data as a string (str); use int(input()) for numerical math.',
      'Comments begin with # and are completely ignored by the Python interpreter.',
    ],
    formulas: [
      { name: 'Modulo Remainder', expression: 'r = a % b', description: 'Returns remainder of a divided by b (e.g. 7 % 3 = 1).' },
    ],
    variables: [],
    examples: [
      {
        title: 'Calculating Rectangle Area in Python',
        scenario: 'Write Python code to compute area of a rectangle with length 10 and width 5.',
        steps: [
          'length = 10',
          'width = 5',
          'area = length * width',
          'print("Area is:", area)',
        ],
        answer: 'Output: Area is: 50',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the output of the Python expression: 17 // 5 ?',
        hint: '// is integer floor division.',
        answer: '3  (17 ÷ 5 = 3.4, floor rounded to 3).',
      },
    ],
    applications: [
      { icon: '🐍', title: 'Data Science & Artificial Intelligence', description: 'Python powers machine learning frameworks (TensorFlow, PyTorch), NASA space telemetry, and web backends (YouTube, Instagram).' },
    ],
    commonMistakes: [
      { wrong: 'Mixing tabs and spaces for indentation, leading to IndentationError.', right: 'Always use standard 4 spaces consistently for indentation in Python.' },
    ],
    didYouKnow: 'Python was named after the British comedy television show "Monty Python\'s Flying Circus", not after the snake!',
    keyTakeaway: 'Python combines English-like syntax with powerful readability, using indentation to define code structure.',
  },
  {
    id: 'c8-cs-database-tables-records',
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Relational Database Tables & Columns',
    description: 'Understand how organizations store structured data using relational tables, primary keys, rows (records), and columns (fields).',
    estimatedTime: 20,
    conceptId: 'databases-and-sql',
    tags: ['database', 'rdbms', 'table', 'row', 'record', 'column', 'field', 'primary key'],
    simulationId: 'search-visualizer',
    ncertChapters: [5],
    learningObjectives: [
      'Define a Database Management System (DBMS) and Relational Database (RDBMS).',
      'Understand table terminology: Relation (Table), Tuple (Row/Record), Attribute (Column/Field).',
      'Explain the purpose of a Primary Key as a unique identifier for each record.',
    ],
    overview:
      'A database is an organized collection of structured data stored electronically. In a Relational Database, data is organized into two-dimensional tables with rows and columns, linked by common keys.',
    keyConcepts: [
      { term: 'Table / Relation', detail: 'A two-dimensional grid of rows and columns storing related information.' },
      { term: 'Record / Tuple (Row)', detail: 'A horizontal row containing all data attributes for one specific entity (e.g. one student).' },
      { term: 'Field / Attribute (Column)', detail: 'A vertical column representing a specific data property (e.g. Age, Grade, Email).' },
      { term: 'Primary Key', detail: 'A column or set of columns that uniquely identifies every row in the table (e.g. StudentID).' },
    ],
    importantPoints: [
      'A primary key must never contain null (empty) values and must never have duplicate values.',
      'Databases eliminate data redundancy and ensure data consistency across large systems.',
      'Structured Query Language (SQL) is the standard language used to interact with relational databases.',
    ],
    formulas: [],
    variables: [],
    examples: [
      {
        title: 'Designing a Student Table Schema',
        scenario: 'A school table has columns: RollNo, StudentName, Class, Marks. Identify the primary key.',
        steps: [
          'StudentName can have duplicates (two students named Rahul)',
          'Class and Marks have multiple duplicates',
          'RollNo is unique to every single student in the class',
        ],
        answer: 'Primary Key = RollNo',
      },
    ],
    practiceQuestions: [
      {
        question: 'In database terminology, what is a single horizontal row of information called?',
        hint: 'It represents one complete record.',
        answer: 'A Record or Tuple.',
      },
    ],
    applications: [
      { icon: '🗄️', title: 'Airline Flight Booking Systems', description: 'Airlines use relational databases to manage millions of real-time seat reservations, flight schedules, and passenger manifests without double-booking.' },
    ],
    commonMistakes: [
      { wrong: 'Choosing a non-unique field like "FirstName" as a Primary Key.', right: 'Primary keys must be guaranteed unique across every record (e.g. Aadhaar ID, Roll Number, Passport No).' },
    ],
    didYouKnow: 'Edgar F. Codd invented the relational database model at IBM in 1970, revolutionizing how the entire world stores business data!',
    keyTakeaway: 'Relational databases store structured data in tables of rows and columns governed by unique primary keys.',
  },
]
