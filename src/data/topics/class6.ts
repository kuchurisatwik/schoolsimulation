import type { Topic } from '../types'

export const class6Topics: Topic[] = [
  /* ========================================================================= */
  /* CLASS 6 - PHYSICS (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c6-phy-measurement-length-motion',
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Measurement of Length and Motion',
    description: 'Measure distance, time and speed: and discover why standard SI units are necessary.',
    estimatedTime: 15,
    conceptId: 'motion',
    ncertChapters: [5],
    tags: ['motion', 'speed', 'distance', 'time', 'measurement', 'metre', 'ruler', 'si units'],
    simulationId: 'motion-measurement',
    learningObjectives: [
      'Measure a distance using standard units (metres, centimetres) instead of hand spans or footsteps',
      'Use a stopwatch reading to work out how long a journey took',
      'Calculate speed as distance divided by time',
      'Predict what happens to time when speed goes up but distance stays the same',
    ],
    overview:
      'Something is in motion when its position changes as time passes. To compare two moving things fairly we need numbers, so we measure distance in metres and time in seconds. Put them together and you get speed: how much distance is covered in each second.',
    keyConcepts: [
      { term: 'Motion', detail: 'A change of position with time. Standing still is zero change.' },
      { term: 'Distance', detail: 'How much ground is covered, measured in metres (m) or kilometres (km).' },
      { term: 'Time', detail: 'How long the motion lasted, measured in seconds (s), minutes or hours.' },
      { term: 'Speed', detail: 'Distance covered in one unit of time. Bigger speed means less time for the same trip.' },
      { term: 'Standard Unit', detail: 'A universally accepted unit of measurement, such as the International System of Units (SI).' },
    ],
    importantPoints: [
      'Speed = distance ÷ time. Keep the units matching: metres with seconds.',
      'The SI unit of length is the metre (m); of time, the second (s); so speed is measured in m/s.',
      '1 km = 1000 m and 1 hour = 3600 s, so 1 km/h is a smaller speed than 1 m/s (1 m/s = 3.6 km/h).',
      'Body parts like handspans and cubits are non-standard because they vary from person to person.',
    ],
    formulas: [
      {
        name: 'Speed',
        expression: 'Speed = Distance ÷ Time',
        description: 'How much distance is covered in each second of the journey.',
        rearranged: ['Distance = Speed × Time', 'Time = Distance ÷ Speed'],
      },
    ],
    variables: [
      { symbol: 'd', name: 'Distance', unit: 'm', description: 'The length of the path covered.' },
      { symbol: 't', name: 'Time', unit: 's', description: 'How long the object took to cover that path.' },
      { symbol: 'v', name: 'Speed', unit: 'm/s', description: 'Distance covered per second.' },
    ],
    examples: [
      {
        title: 'Calculating sprint speed',
        scenario: 'A student runs 60 m in 12 s during sports day. What is their speed?',
        steps: ['Formula: speed = distance ÷ time', 'Substitute values: 60 m ÷ 12 s', 'Divide: 5'],
        answer: 'Speed = 5 m/s',
      },
    ],
    practiceQuestions: [
      {
        question: 'A cyclist rides 120 m in 20 s. What is their average speed?',
        hint: 'Divide distance by time.',
        answer: '6 m/s  (120 ÷ 20)',
      },
    ],
    applications: [
      { icon: '🚌', title: 'Vehicle Timetables', description: 'Bus and railway schedules calculate journey durations from average travel speeds.' },
    ],
    commonMistakes: [
      { wrong: 'Speed is just how far you went.', right: 'Speed always requires both distance covered and the time duration taken.' },
    ],
    didYouKnow: 'The standard metre was originally defined in 1793 as one ten-millionth of the distance from the equator to the North Pole!',
    keyTakeaway: 'Speed equals distance divided by time; standard SI units ensure measurements are consistent worldwide.',
  },
  {
    id: 'c6-phy-light-shadows-reflections',
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Light, Shadows and Reflections',
    description: 'Explore luminous sources, opaque vs transparent objects, shadow formation, and plane mirror reflection.',
    estimatedTime: 18,
    conceptId: 'optics',
    ncertChapters: [11],
    tags: ['light', 'shadow', 'opaque', 'transparent', 'translucent', 'pinhole camera', 'reflection'],
    simulationId: 'ray-optics',
    learningObjectives: [
      'Classify materials as transparent, translucent, or opaque based on light transmission',
      'Explain how shadows are formed when opaque objects block rectilinear propagation of light',
      'Understand how a pinhole camera forms an inverted image',
      'Observe light reflection from smooth shiny mirror surfaces',
    ],
    overview:
      'Light travels in straight lines (rectilinear propagation). When an opaque object obstructs the path of light, a dark region called a shadow is cast behind it. Shiny, polished surfaces like mirrors bounce light rays back, creating sharp reflections.',
    keyConcepts: [
      { term: 'Transparent', detail: 'Materials that allow almost all light to pass through clearly (e.g., clear glass, pure water).' },
      { term: 'Opaque', detail: 'Materials that do not allow any light to pass through, forming dark shadows (e.g., wood, metal).' },
      { term: 'Translucent', detail: 'Materials that allow light to pass partially, but objects cannot be seen clearly (e.g., butter paper, frosted glass).' },
      { term: 'Shadow', detail: 'A dark area formed where light rays are blocked by an opaque object.' },
      { term: 'Reflection', detail: 'The bouncing back of light rays when they strike a smooth polished surface.' },
    ],
    importantPoints: [
      'A shadow requires three things: a light source, an opaque object, and a screen behind it.',
      'Shadows give information only about the 2D outline/shape of an object, never its true colors.',
      'Pinhole camera images are always upside down (inverted) due to straight-line light travel.',
      'A mirror changes the direction of light that falls upon it.',
    ],
    formulas: [],
    variables: [
      { symbol: 'd_obj', name: 'Object Distance', unit: 'cm', description: 'Distance of the object from the light source.' },
      { symbol: 'd_screen', name: 'Screen Distance', unit: 'cm', description: 'Distance to the shadow projection screen.' },
    ],
    examples: [
      {
        title: 'Shadow size changes',
        scenario: 'What happens to the size of a shadow when you move an object closer to a torch light?',
        steps: [
          'Moving closer blocks a wider cone of light rays',
          'The intercepted ray angle expands outward',
          'The shadow cast on the wall grows larger',
        ],
        answer: 'The shadow becomes significantly larger.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Can you see a shadow in a completely dark room without any light source?',
        hint: 'What are the three essential requirements to form a shadow?',
        answer: 'No, a light source is required to create a shadow.',
      },
    ],
    applications: [
      { icon: '📸', title: 'Pinhole Photography', description: 'Simple pinhole apertures project sharp real images without glass lenses.' },
    ],
    commonMistakes: [
      { wrong: 'Shadows always show the exact color of clothes you wear.', right: 'Shadows are always dark/black regardless of the object color because light is blocked.' },
    ],
    didYouKnow: 'During a solar eclipse, tiny spaces between tree leaves act as natural pinhole cameras, projecting dozens of crescent sun images onto the ground!',
    keyTakeaway: 'Light travels in straight lines; opaque obstacles create shadows, and mirrors reflect light rays.',
  },
  {
    id: 'c6-phy-electricity-circuits',
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Electricity and Circuits',
    description: 'Connect cells, switches, wires and bulbs to build complete closed electric circuits and test conductors.',
    estimatedTime: 18,
    conceptId: 'electricity',
    ncertChapters: [12],
    tags: ['electricity', 'circuit', 'switch', 'bulb', 'cell', 'conductor', 'insulator', 'terminal'],
    simulationId: 'ohms-law',
    learningObjectives: [
      'Identify the positive and negative terminals of an electric cell and bulb filament',
      'Construct a continuous closed loop electric circuit to make a bulb glow',
      'Explain the function of a switch as a circuit breaker',
      'Differentiate between electrical conductors (metals) and insulators (plastic, rubber, wood)',
    ],
    overview:
      'An electric cell provides electrical energy from chemicals stored inside it. Electric current flows in a closed loop from the positive terminal to the negative terminal. A switch acts as a controllable bridge to complete or break the circuit.',
    keyConcepts: [
      { term: 'Electric Cell', detail: 'A device that converts chemical energy into electrical energy; has a positive metal cap and negative metal disc.' },
      { term: 'Electric Circuit', detail: 'The complete closed conducting loop through which electric current travels.' },
      { term: 'Filament', detail: 'The tiny coiled tungsten wire inside a bulb that gets white-hot and gives off light when current passes.' },
      { term: 'Conductor', detail: 'Materials that allow electric current to pass through them easily (e.g., copper, aluminium, iron).' },
      { term: 'Insulator', detail: 'Materials that do not allow electric current to pass (e.g., rubber, plastic, dry wood).' },
    ],
    importantPoints: [
      'Current flows only in a closed complete circuit; an open circuit has a gap and stops the flow.',
      'Never connect the two terminals of an electric cell directly with a wire without a bulb or resistor, as it rapidly discharges the cell.',
      'Electrician screwdrivers and wires are coated with rubber/plastic insulators to protect against electric shocks.',
    ],
    formulas: [],
    variables: [
      { symbol: 'V', name: 'Cell Voltage', unit: 'V', description: 'Potential difference supplied by the dry cell.' },
      { symbol: 'I', name: 'Electric Current', unit: 'A', description: 'Rate of electric charge flow.' },
    ],
    examples: [
      {
        title: 'Why a fused bulb does not light up',
        scenario: 'A bulb is connected to a fresh cell, but its filament is broken. Why does it not glow?',
        steps: [
          'The broken filament creates a physical gap in the circuit',
          'The loop is no longer continuous (open circuit)',
          'No current can flow across the air gap',
        ],
        answer: 'The circuit is broken at the snapped filament, preventing current flow.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are electrical wires made of copper but covered with plastic sleeves?',
        hint: 'Think about conductors and electrical safety.',
        answer: 'Copper conducts electricity efficiently, while the plastic insulator prevents accidental electric shocks and short circuits.',
      },
    ],
    applications: [
      { icon: '🔦', title: 'Torches and Flashlights', description: 'Simple series circuits with cells, a sliding switch, and a miniature reflector bulb.' },
    ],
    commonMistakes: [
      { wrong: 'Electricity only comes out of the positive terminal and disappears in the bulb.', right: 'Current must complete the entire return loop back to the negative terminal.' },
    ],
    didYouKnow: 'The human body is an electrical conductor, which is why touching exposed live wires causes electrical shocks!',
    keyTakeaway: 'Electric current flows through continuous closed circuits made of conductors; switches control circuit continuity.',
  },
  {
    id: 'c6-phy-fun-with-magnets',
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Fun with Magnets and Magnetic Poles',
    description: 'Explore North and South poles, magnetic attraction vs repulsion, and how a magnetic compass finds direction.',
    estimatedTime: 16,
    conceptId: 'magnetism',
    ncertChapters: [13],
    tags: ['magnet', 'magnetic poles', 'north pole', 'south pole', 'attraction', 'repulsion', 'compass'],
    simulationId: 'coulomb-field',
    learningObjectives: [
      'Identify magnetic materials (iron, nickel, cobalt) and non-magnetic materials (wood, plastic, copper)',
      'Locate the North (N) and South (S) poles at the ends of a bar magnet where attraction is strongest',
      'Verify the fundamental law of magnetism: like poles repel, unlike poles attract',
      'Explain how a freely suspended magnet aligns along the Earth’s North-South geographic axis',
    ],
    overview:
      'Magnets exert invisible magnetic forces on magnetic substances. Every magnet has two distinct poles: North and South. Opposite poles attract each other strongly, while matching poles push each other away. Freely suspended magnets act as directional compasses.',
    keyConcepts: [
      { term: 'Magnetic Poles', detail: 'The regions near the two ends of a magnet where magnetic attraction force is strongest.' },
      { term: 'Attraction', detail: 'The pulling force between opposite poles (North attracts South).' },
      { term: 'Repulsion', detail: 'The pushing force between identical poles (North repels North, South repels South). Repulsion is the only sure test of magnetism.' },
      { term: 'Magnetic Compass', detail: 'A magnetized needle pivoted freely inside a dial that always points along the geographic North-South direction.' },
    ],
    importantPoints: [
      'Poles always exist in pairs; cutting a magnet in half produces two smaller magnets, each with its own N and S poles.',
      'Magnetic attraction is strongest at the poles and weakest at the center.',
      'Heating, hammering, or dropping a magnet from a height weakens or destroys its magnetic properties.',
    ],
    formulas: [],
    variables: [
      { symbol: 'F_mag', name: 'Magnetic Force', unit: 'N', description: 'Attractive or repulsive force between poles.' },
    ],
    examples: [
      {
        title: 'Testing an unknown metal bar',
        scenario: 'How can you prove whether a metal bar is a permanent magnet or just an ordinary iron piece?',
        steps: [
          'Bring the North pole of a known magnet near one end of the bar (attraction occurs)',
          'Bring the North pole near the opposite end of the bar',
          'If the second end is repelled, the bar is a magnet; if both ends attract, it is plain iron',
        ],
        answer: 'Repulsion confirms the bar is a magnet.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Where is the magnetic force concentrated most strongly in a bar magnet?',
        hint: 'Dip a bar magnet into iron filings and see where most cling.',
        answer: 'At the two ends (the North and South poles).',
      },
    ],
    applications: [
      { icon: '🧭', title: 'Navigation & Marine Compasses', description: 'Ships and airplanes utilize magnetic compasses to establish bearings in open seas.' },
    ],
    commonMistakes: [
      { wrong: 'You can create an isolated single magnetic North pole by cutting a magnet in half.', right: 'Cutting a magnet immediately creates a new South pole at the cut face: magnetic monopoles do not exist.' },
    ],
    didYouKnow: 'The Earth itself acts as a colossal magnet with its magnetic South pole located near the geographic North Pole!',
    keyTakeaway: 'Magnets have North and South poles: like poles repel, unlike poles attract, and free magnets indicate direction.',
  },
  {
    id: 'c6-phy-motion-speed-distance',
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Motion, Speed and Distance Journeys',
    description: 'Compare fast and slow motion, calculate multi-stage journey times, and graph uniform motion.',
    estimatedTime: 18,
    conceptId: 'kinematics',
    ncertChapters: [5],
    tags: ['speed', 'motion', 'distance', 'time', 'travel', 'average speed'],
    simulationId: 'kinematics-graphs',
    learningObjectives: [
      'Compare relative speeds of moving bodies (walking, cycling, cars, airplanes)',
      'Calculate distance covered from speed and time: Distance = Speed × Time',
      'Understand why higher speed reduces travel time over a fixed route',
    ],
    overview:
      'Motion can be slow like a crawling snail or fast like a jet airplane. Speed quantifies the rate of movement. When moving at constant speed, the distance covered grows steadily with time, forming a straight diagonal line on a distance-time graph.',
    keyConcepts: [
      { term: 'Uniform Speed', detail: 'When an object covers equal distances in equal intervals of time.' },
      { term: 'Non-uniform Speed', detail: 'When speed fluctuates, covering different distances in equal time spans.' },
      { term: 'Average Speed', detail: 'Total distance traveled divided by the total time taken for the whole trip.' },
    ],
    importantPoints: [
      'Distance = Speed × Time.',
      'Time = Distance ÷ Speed.',
      'To travel a fixed distance in less time, speed must increase proportionally.',
    ],
    formulas: [
      {
        name: 'Distance Formula',
        expression: 'Distance = Speed × Time',
        description: 'Total distance covered under constant speed.',
        rearranged: ['Speed = Distance ÷ Time', 'Time = Distance ÷ Speed'],
      },
    ],
    variables: [
      { symbol: 'v', name: 'Speed', unit: 'm/s or km/h', description: 'Rate of motion.' },
      { symbol: 't', name: 'Time', unit: 's or h', description: 'Duration of movement.' },
      { symbol: 'd', name: 'Distance', unit: 'm or km', description: 'Path length covered.' },
    ],
    examples: [
      {
        title: 'Train journey calculation',
        scenario: 'An express train travels at a steady 60 km/h for 3 hours. How far does it go?',
        steps: ['Distance = Speed × Time', '60 km/h × 3 h = 180 km'],
        answer: 'Distance = 180 km',
      },
    ],
    practiceQuestions: [
      {
        question: 'How long will it take a car traveling at 50 km/h to cover a distance of 200 km?',
        hint: 'Time = Distance ÷ Speed.',
        answer: '4 hours  (200 ÷ 50)',
      },
    ],
    applications: [
      { icon: '🚗', title: 'Road Speed Limits', description: 'Traffic authorities set speed limits to ensure safe stopping distances for vehicles.' },
    ],
    commonMistakes: [
      { wrong: 'Multiplying km/h by seconds directly without unit conversion.', right: 'Always convert units so hours match km/h, or seconds match m/s.' },
    ],
    didYouKnow: 'Light travels at an astonishing speed of 300,000 kilometres every single second!',
    keyTakeaway: 'Distance is the product of speed and time; consistent units are crucial for correct calculations.',
  },

  /* ========================================================================= */
  /* CLASS 6 - CHEMISTRY (5 Topics)                                            */
  /* ========================================================================= */
  {
    id: 'c6-chem-states-of-matter',
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'A Journey Through States of Matter',
    description: 'Explore solids, liquids and gases: heat the particles and watch them change states.',
    estimatedTime: 15,
    conceptId: 'matter',
    ncertChapters: [8],
    tags: ['matter', 'solid', 'liquid', 'gas', 'melting', 'boiling', 'particles', 'temperature'],
    simulationId: 'states-of-matter',
    learningObjectives: [
      'Identify the three physical states of matter: solid, liquid and gas',
      'Observe how temperature changes the movement and spacing of particles',
      'Explain melting, evaporation, condensation, and freezing using particle behavior',
      'Understand why solids hold their shape while gases expand to fill any container',
    ],
    overview:
      'Everything around us is composed of tiny particles. In a solid like ice, particles are locked in place and vibrate gently. Warming them up causes them to slide past one another as a liquid. Heating them further lets them fly apart freely as an invisible gas.',
    keyConcepts: [
      { term: 'Solid', detail: 'Has a fixed shape and fixed volume because particles are packed tightly in rigid arrangements.' },
      { term: 'Liquid', detail: 'Has a fixed volume but takes the shape of its container because particles can flow past one another.' },
      { term: 'Gas', detail: 'Has no fixed shape or volume; particles move rapidly in all directions and fill any available container space.' },
      { term: 'Melting', detail: 'The physical change of state from solid to liquid when thermal energy is added.' },
      { term: 'Evaporation', detail: 'The change of state from liquid to gas as surface particles gain energy to break free.' },
    ],
    importantPoints: [
      'Adding heat increases the kinetic energy and vibration speed of particles.',
      'Cooling removes thermal energy, causing gas particles to condense into liquids and liquids to freeze into solids.',
      'Gases are easily compressed because of large empty spaces between gas particles.',
      'Solids and liquids have negligible compressibility.',
    ],
    formulas: [],
    variables: [
      { symbol: 'T', name: 'Temperature', unit: '°C', description: 'Thermal energy level of the substance.' },
      { symbol: 'v_p', name: 'Particle Speed', unit: 'm/s', description: 'Average thermal velocity of particles.' },
    ],
    examples: [
      {
        title: 'Melting ice into water',
        scenario: 'What happens to ice cubes at 0 °C when exposed to room temperature?',
        steps: [
          'Ice absorbs heat energy from the surrounding warmer air',
          'Particles vibrate faster until they break from rigid crystal positions',
          'Solid ice transforms into fluid liquid water',
        ],
        answer: 'Melting occurs at 0 °C turning rigid ice into fluid water.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does water take the shape of any glass it is poured into, while an iron nail does not?',
        hint: 'Think about whether particles can slide around each other.',
        answer: 'In liquid water, particles can flow and slide past each other, whereas in solid iron, particles are locked in rigid fixed positions.',
      },
    ],
    applications: [
      { icon: '🧊', title: 'Food Refrigeration', description: 'Freezers cool particles to slow bacterial growth and preserve perishables.' },
    ],
    commonMistakes: [
      { wrong: 'Particles themselves expand and swell when heated.', right: 'Particles stay the exact same size; they vibrate faster and move further apart.' },
    ],
    didYouKnow: 'Water expands when it freezes into ice, which is why ice floats on water and can crack glass bottles left in freezers!',
    keyTakeaway: 'Temperature controls particle kinetic energy, dictating whether matter exists as solid, liquid, or gas.',
  },
  {
    id: 'c6-chem-separation-substances',
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'Methods of Separation in Everyday Life',
    description: 'Explore handpicking, winnowing, sieving, sedimentation, decantation, filtration and evaporation.',
    estimatedTime: 18,
    conceptId: 'separation',
    ncertChapters: [9],
    tags: ['separation', 'filtration', 'sedimentation', 'decantation', 'evaporation', 'sieving', 'winnowing'],
    simulationId: 'change-lab',
    learningObjectives: [
      'Select appropriate separation techniques based on physical differences in particle size, weight, and solubility',
      'Distinguish between handpicking, sieving (size differences), and winnowing (weight differences in wind)',
      'Explain sedimentation, decantation, and filtration for insoluble solid-liquid mixtures',
      'Demonstrate evaporation to recover dissolved soluble solids from liquids',
    ],
    overview:
      'Most substances in nature exist as mixtures. To obtain pure components or remove harmful impurities, we utilize physical separation methods such as filtration for insoluble sediments and evaporation for soluble salts.',
    keyConcepts: [
      { term: 'Sedimentation', detail: 'The settling down of heavier insoluble solid particles at the bottom of a liquid.' },
      { term: 'Decantation', detail: 'Carefully pouring off the clear liquid layer above the sediment without disturbing the settled solids.' },
      { term: 'Filtration', detail: 'Passing a mixture through a fine porous filter to separate solid particles from a liquid.' },
      { term: 'Evaporation', detail: 'Heating a solution so the liquid vaporizes into gas, leaving the dissolved solid residue behind.' },
      { term: 'Saturated Solution', detail: 'A solution in which no more solute can be dissolved at that specific temperature.' },
    ],
    importantPoints: [
      'Filtration is much more effective than decantation for separating fine suspended tea leaves or mud particles.',
      'Common salt is obtained from seawater by trapping sea water in shallow pits and allowing solar evaporation.',
      'Sieving separates particles of different sizes (e.g., removing bran from wheat flour or pebbles from sand at construction sites).',
    ],
    formulas: [],
    variables: [
      { symbol: 'm_solid', name: 'Solute Mass', unit: 'g', description: 'Mass of dissolved salt or sediment.' },
      { symbol: 'V_liquid', name: 'Solvent Volume', unit: 'mL', description: 'Volume of the liquid medium.' },
    ],
    examples: [
      {
        title: 'Purifying muddy pond water',
        scenario: 'How can you obtain clear water from muddy water using laboratory steps?',
        steps: [
          'Allow muddy water to stand undisturbed for 30 minutes (Sedimentation)',
          'Pour the upper water into another beaker (Decantation)',
          'Pass the water through a folded cone of filter paper (Filtration)',
        ],
        answer: 'Filtration removes the remaining fine clay particles, leaving clear water.',
      },
    ],
    practiceQuestions: [
      {
        question: 'How is common salt separated from salty water in coastal salt pans?',
        hint: 'The sun heats the water over several days.',
        answer: 'By evaporation: sunlight evaporates the water, leaving crystalline common salt behind.',
      },
    ],
    applications: [
      { icon: '🌊', title: 'Desalination & Salt Production', description: 'Salt pans utilize solar evaporation along coastlines to produce millions of tons of table salt.' },
    ],
    commonMistakes: [
      { wrong: 'You can separate dissolved sugar from water using filter paper.', right: 'Dissolved sugar molecules pass straight through filter pores; evaporation is required.' },
    ],
    didYouKnow: 'The Dead Sea is nearly 10 times saltier than the ocean, so people can float effortlessly on its surface without sinking!',
    keyTakeaway: 'Mixtures are separated by exploiting differences in particle size, density, magnetic properties, or boiling points.',
  },
  {
    id: 'c6-chem-water-evaporation',
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'Water Cycle, Condensation and Evaporation',
    description: 'Investigate the continuous circulation of water between oceans, atmosphere, clouds, and land precipitation.',
    estimatedTime: 16,
    conceptId: 'water-cycle',
    ncertChapters: [14],
    tags: ['water cycle', 'evaporation', 'condensation', 'precipitation', 'clouds', 'groundwater', 'transpiration'],
    simulationId: 'states-of-matter',
    learningObjectives: [
      'Trace the stages of the global water cycle: evaporation, transpiration, condensation, precipitation, and groundwater recharge',
      'Explain how water vapor cools in the upper atmosphere to form tiny cloud droplets',
      'Understand why rainwater harvesting is vital for conserving groundwater tables',
    ],
    overview:
      'Water evaporates continuously from oceans, lakes, and rivers under solar heat. Plants release additional water vapor through leaf transpiration. As warm moist air rises, it cools at high altitudes and condenses into cloud droplets, returning to Earth as rain, snow, or hail.',
    keyConcepts: [
      { term: 'Transpiration', detail: 'The loss of water vapor from aerial parts of plants (mainly leaf stomata).' },
      { term: 'Condensation', detail: 'The phase transformation of water vapor into liquid droplets upon cooling.' },
      { term: 'Precipitation', detail: 'Water falling from clouds to Earth in the form of rain, snow, sleet, or hail.' },
      { term: 'Rainwater Harvesting', detail: 'Collecting and storing rainwater from rooftops to replenish depleted groundwater aquifers.' },
    ],
    importantPoints: [
      'Evaporation occurs at all temperatures, but speeds up with higher heat, wider surface area, and wind.',
      'Tiny dust particles in the air act as condensation nuclei around which water vapor condenses into cloud droplets.',
      'Excessive rain causes destructive floods, while prolonged absence of rain results in severe droughts.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Humidity', name: 'Air Moisture', unit: '%', description: 'Concentration of water vapor in the atmosphere.' },
    ],
    examples: [
      {
        title: 'Water droplets outside an iced glass',
        scenario: 'Why do tiny water droplets appear on the outer surface of a glass containing ice-cold water?',
        steps: [
          'The outer glass surface is very cold',
          'Water vapor present in ambient air touches the cold glass',
          'Vapor loses thermal energy and condenses into liquid water droplets',
        ],
        answer: 'Atmospheric water vapor condenses upon touching the cold glass surface.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Name the process by which plants release water vapor into the air.',
        hint: 'Occurs through microscopic leaf pores.',
        answer: 'Transpiration.',
      },
    ],
    applications: [
      { icon: '🌧️', title: 'Rainwater Harvesting', description: 'Rooftop rainwater channels direct clean runoff into underground recharge wells.' },
    ],
    commonMistakes: [
      { wrong: 'Water on the outside of an ice glass leaked through the glass walls.', right: 'It is atmospheric moisture condensing from the surrounding humid air.' },
    ],
    didYouKnow: 'The total amount of water on Earth today is essentially the exact same amount that existed when dinosaurs roamed the planet millions of years ago!',
    keyTakeaway: 'The water cycle continuously circulates water through evaporation, transpiration, condensation, and precipitation.',
  },
  {
    id: 'c6-chem-air-around-us',
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'Air Around Us: Composition & Gases',
    description: 'Discover the composition of air (Nitrogen, Oxygen, Carbon Dioxide, Water Vapor) and combustion requirements.',
    estimatedTime: 16,
    conceptId: 'atmosphere',
    ncertChapters: [15],
    tags: ['air', 'oxygen', 'nitrogen', 'carbon dioxide', 'combustion', 'atmosphere', 'respiration'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Identify the major components of air: Nitrogen (~78%), Oxygen (~21%), Carbon Dioxide (~0.04%), Water Vapor, and Dust',
      'Demonstrate that oxygen supports combustion (burning) and cellular respiration',
      'Explain how aquatic organisms breathe dissolved oxygen in water',
      'Understand the oxygen-carbon dioxide balance maintained by plants and animals',
    ],
    overview:
      'Air is a transparent mixture of gases forming the Earth’s atmosphere. Oxygen is essential for respiration in all living organisms and for the burning of fuels. Plants take in carbon dioxide and release fresh oxygen during photosynthesis, sustaining atmospheric balance.',
    keyConcepts: [
      { term: 'Atmosphere', detail: 'The thick blanket of air extending hundreds of kilometres above the Earth’s surface.' },
      { term: 'Oxygen (O₂)', detail: 'Gas comprising about 21% of air; required for burning and aerobic respiration.' },
      { term: 'Nitrogen (N₂)', detail: 'The major component of air (~78%); does not support burning and dilutes oxygen.' },
      { term: 'Carbon Dioxide (CO₂)', detail: 'Gas used by green plants for photosynthesis; turns lime water milky.' },
    ],
    importantPoints: [
      'Air occupies space, has mass, and exerts pressure in all directions.',
      'Covering a burning candle with a glass tumbler extinguishes it once the trapped oxygen is consumed.',
      'Mountaineers carry oxygen cylinders at high altitudes because air pressure and oxygen density decrease with elevation.',
    ],
    formulas: [
      {
        name: 'Combustion Reaction',
        expression: 'Fuel + Oxygen (O₂) → Carbon Dioxide (CO₂) + Water Vapor + Heat',
        description: 'Exothermic oxidation reaction requiring atmospheric oxygen.',
      },
    ],
    variables: [
      { symbol: '% O₂', name: 'Oxygen Fraction', unit: '%', description: 'Percentage of oxygen in ambient air (~21%).' },
    ],
    examples: [
      {
        title: 'Candle under a glass tumbler',
        scenario: 'A burning candle is covered with an inverted glass jar. Why does it flicker and go out?',
        steps: [
          'The flame consumes the limited oxygen trapped inside the jar',
          'When oxygen levels drop near zero, combustion halts',
          'The flame goes out',
        ],
        answer: 'Oxygen is required to sustain combustion; once exhausted, the flame extinguishes.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which gas turns clear lime water milky when exhaled into it?',
        hint: 'Produced during respiration.',
        answer: 'Carbon dioxide (CO₂), forming insoluble calcium carbonate precipitate.',
      },
    ],
    applications: [
      { icon: '💨', title: 'Windmills & Wind Energy', description: 'Moving air (wind) rotates giant turbine blades to generate electricity.' },
    ],
    commonMistakes: [
      { wrong: 'Air is a pure single chemical element.', right: 'Air is a homogeneous mixture of several gases including nitrogen, oxygen, argon, and carbon dioxide.' },
    ],
    didYouKnow: 'Earth is the only known planet in our solar system with an oxygen-rich atmosphere capable of supporting complex life!',
    keyTakeaway: 'Air is a mixture of nitrogen, oxygen, and carbon dioxide vital for combustion, respiration, and weather systems.',
  },
  {
    id: 'c6-chem-materials-sorting',
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'Sorting Materials into Groups',
    description: 'Classify objects by luster, hardness, solubility, density (float vs sink), and transparency.',
    estimatedTime: 15,
    conceptId: 'materials',
    ncertChapters: [4],
    tags: ['materials', 'metals', 'luster', 'hardness', 'solubility', 'density', 'transparency'],
    simulationId: 'change-lab',
    learningObjectives: [
      'Group everyday materials by observable physical properties: luster, hardness, texture, and appearance',
      'Distinguish soluble substances (salt, sugar) from insoluble substances (sand, chalk powder) in water',
      'Explain why substances float or sink based on relative density compared to water',
    ],
    overview:
      'Sorting materials into systematic groups makes it easy to study their properties and patterns. Materials can be lustrous metals, hard solids, soluble crystals, or low-density substances that float on water.',
    keyConcepts: [
      { term: 'Luster', detail: 'The characteristic metallic shine of freshly cut metal surfaces.' },
      { term: 'Hardness', detail: 'Resistance to being scratched or compressed (diamonds are hardest; chalk is soft).' },
      { term: 'Solubility', detail: 'The ability of a substance to dissolve completely in a solvent like water.' },
      { term: 'Density & Floating', detail: 'Substances less dense than water (oil, dry wood, ice) float; denser objects (iron nails, stones) sink.' },
    ],
    importantPoints: [
      'Metals (iron, copper, aluminium, gold) generally have luster, conduct electricity, and are hard.',
      'Immiscible liquids like cooking oil do not mix with water and form a separate layer floating on top.',
      'Grouping materials enables scientists and manufacturers to choose the right material for specific purposes (e.g., using glass for windows).',
    ],
    formulas: [],
    variables: [
      { symbol: 'ρ', name: 'Density', unit: 'g/cm³', description: 'Mass per unit volume (water = 1.0 g/cm³).' },
    ],
    examples: [
      {
        title: 'Why tumblers are made of glass/metal instead of cloth',
        scenario: 'Why do we not make cups or beakers out of cotton cloth?',
        steps: [
          'Cloth has large porous gaps between woven threads',
          'Liquid water immediately leaks through cloth pores',
          'Non-porous solid materials like glass or steel retain liquids securely',
        ],
        answer: 'Glass and metals are non-porous and hold liquids without leakage.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Name one lustrous material and one non-lustrous material.',
        hint: 'Think of metals vs wood.',
        answer: 'Lustrous: Copper, Gold, or Aluminium. Non-lustrous: Wood, Paper, or Rubber.',
      },
    ],
    applications: [
      { icon: '🧪', title: 'Materials Engineering', description: 'Selecting lightweight carbon composites for airplanes and rustproof stainless steel for surgical tools.' },
    ],
    commonMistakes: [
      { wrong: 'All heavy things sink in water.', right: 'A huge steel ship floats because its hollow shape makes its overall average density less than water.' },
    ],
    didYouKnow: 'Diamond is pure carbon arranged in a tight tetrahedral crystal lattice, making it the hardest naturally occurring substance on Earth!',
    keyTakeaway: 'Materials are grouped by luster, hardness, solubility, density, and transparency to understand their scientific uses.',
  },

  /* ========================================================================= */
  /* CLASS 6 - BIOLOGY (5 Topics)                                              */
  /* ========================================================================= */
  {
    id: 'c6-bio-living-organisms',
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Living Organisms: Characteristics and Habitats',
    description: 'Explore the characteristics of living things, plant and animal cell components, and adaptations to terrestrial and aquatic habitats.',
    estimatedTime: 15,
    conceptId: 'living-world',
    ncertChapters: [9],
    tags: ['biology', 'habitat', 'adaptation', 'living organisms', 'plants', 'animals', 'cell', 'respiration'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'List key characteristics of all living organisms: cellular structure, growth, respiration, response to stimuli, reproduction, and excretion',
      'Examine how plant cells differ from animal cells (cell wall, chloroplast, vacuole)',
      'Understand terrestrial (desert, mountain, grassland) and aquatic (ocean, pond) habitat adaptations',
    ],
    overview:
      'Living things inhabit every corner of our planet. From scorching deserts to freezing polar peaks. All living organisms share vital life processes: they grow, respire, excrete waste, respond to stimuli, and reproduce. Under a microscope, every living tissue reveals microscopic building blocks called cells.',
    keyConcepts: [
      { term: 'Habitat', detail: 'The natural environment where an organism lives and finds food, shelter, and water.' },
      { term: 'Adaptation', detail: 'Special features or habits that enable a plant or animal to survive in its specific surroundings.' },
      { term: 'Cell', detail: 'The structural and functional unit of all living organisms.' },
      { term: 'Biotic components', detail: 'Living elements of a habitat including plants, animals, and microorganisms.' },
      { term: 'Abiotic components', detail: 'Non-living factors such as sunlight, air, water, soil, and temperature.' },
    ],
    importantPoints: [
      'Desert plants (like cactus) have modified leaves into spines to reduce water loss via transpiration.',
      'Aquatic animals possess gills to absorb oxygen dissolved in water.',
      'Plants take in carbon dioxide and release oxygen during daytime photosynthesis.',
      'All living organisms undergo respiration 24 hours a day to release cellular energy.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Magnification', name: 'Microscope Zoom', unit: '×', description: 'Scale factor for viewing cellular structures.' },
    ],
    examples: [
      {
        title: 'Cactus in a desert habitat',
        scenario: 'How does a cactus survive in an extremely dry desert?',
        steps: [
          'Leaves are reduced to sharp spines to prevent water evaporation',
          'Stem is green, thick and fleshy to store water and carry out photosynthesis',
          'Roots penetrate deep underground to absorb moisture',
        ],
        answer: 'Structural adaptations conserve water and enable desert survival.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Name two abiotic factors that are essential for plant growth.',
        hint: 'Non-living elements needed for photosynthesis.',
        answer: 'Sunlight, water, soil, and air (carbon dioxide).',
      },
    ],
    applications: [
      { icon: '🌵', title: 'Agriculture in Arid Zones', description: 'Botanists study desert adaptations to breed drought-resistant crops.' },
    ],
    commonMistakes: [
      { wrong: 'Plants do not breathe or respire.', right: 'Plants respire continuously day and night, absorbing oxygen and releasing carbon dioxide at the cellular level.' },
    ],
    didYouKnow: 'Some desert seeds can stay dormant in dry soil for years, germinating within hours of a single rainfall!',
    keyTakeaway: 'Living organisms possess specialized adaptations suited to their habitats and are fundamentally composed of cells.',
  },
  {
    id: 'c6-bio-getting-to-know-plants',
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Getting to Know Plants: Leaves, Stems & Roots',
    description: 'Examine herbs, shrubs, trees, taproots vs fibrous roots, reticulate/parallel leaf venation, and flower anatomy.',
    estimatedTime: 18,
    conceptId: 'plant-biology',
    ncertChapters: [7],
    tags: ['plants', 'leaf', 'root', 'stem', 'venation', 'transpiration', 'flower', 'stamen', 'pistil'],
    simulationId: 'photosynthesis',
    learningObjectives: [
      'Classify plants into herbs (tender green stems), shrubs (woody branches near base), and trees (thick hard trunk)',
      'Distinguish taproot systems (with reticulate leaf venation) from fibrous root systems (with parallel leaf venation)',
      'Demonstrate transpiration in leaves and describe the parts of a flower (sepals, petals, stamens, pistil)',
    ],
    overview:
      'Plants exhibit diverse architectures adapted for photosynthesis and nutrient uptake. Roots anchor the plant and absorb water/minerals; stems conduct fluids; leaves carry out photosynthesis; and flowers serve as reproductive organs containing pollen-bearing stamens and ovule-bearing pistils.',
    keyConcepts: [
      { term: 'Reticulate Venation', detail: 'Net-like pattern of veins in leaves (e.g., peepal, rose); associated with taproots.' },
      { term: 'Parallel Venation', detail: 'Veins running parallel to each other (e.g., grass, wheat, banana); associated with fibrous roots.' },
      { term: 'Stamen', detail: 'Male reproductive part of a flower consisting of an anther and a filament.' },
      { term: 'Pistil / Carpel', detail: 'Female reproductive part of a flower consisting of stigma, style, and ovary.' },
    ],
    importantPoints: [
      'You can predict a plant’s root system simply by observing its leaf venation without uprooting it.',
      'Stem conducts water upwards from roots to leaves like a two-way street.',
      'Transpiration creates a suction pull that draws water from roots up to tall tree canopies.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Rate_transp', name: 'Transpiration Rate', unit: 'mL/h', description: 'Volume of water vapor transpired.' },
    ],
    examples: [
      {
        title: 'Determining root type from leaf',
        scenario: 'A student observes grass with long parallel veins. What root system does it have?',
        steps: [
          'Parallel venation is biologically correlated with fibrous roots',
          'Grass plants have a cluster of thin fibrous roots spreading from the stem base',
        ],
        answer: 'Fibrous root system.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Name the four main whorls of a complete flower.',
        hint: 'From outside to innermost.',
        answer: 'Sepals, Petals, Stamens (male), and Pistil/Carpel (female).',
      },
    ],
    applications: [
      { icon: '🌿', title: 'Horticulture & Botany', description: 'Understanding root systems and pollination guides grafting and greenhouse crop management.' },
    ],
    commonMistakes: [
      { wrong: 'Roots only absorb water and have no role in anchoring.', right: 'Roots provide essential physical anchorage preventing plants from being uprooted by strong winds.' },
    ],
    didYouKnow: 'The giant Amazon water lily produces leaves over 2.5 metres across that can support the weight of a small child on water!',
    keyTakeaway: 'Leaf venation correlates directly with root systems; leaves synthesize food while flowers enable reproduction.',
  },
  {
    id: 'c6-bio-components-of-food',
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Components of Food: Nutrients & Balanced Diet',
    description: 'Test foods for carbohydrates (starch), proteins, and fats; understand vitamins, dietary fibre, and deficiency diseases.',
    estimatedTime: 16,
    conceptId: 'nutrition',
    ncertChapters: [2],
    tags: ['food', 'nutrients', 'carbohydrates', 'proteins', 'fats', 'vitamins', 'minerals', 'deficiency diseases'],
    simulationId: 'reaction-lab',
    learningObjectives: [
      'Test for starch (iodine test turns blue-black), proteins (copper sulphate + caustic soda turns violet), and fats (oil patch on paper)',
      'List major nutrient groups: energy-givers (carbohydrates, fats), body-builders (proteins), and protectors (vitamins, minerals)',
      'Identify deficiency diseases: Scurvy (Vitamin C), Rickets (Vitamin D), Beri-beri (Vitamin B1), Goitre (Iodine), Anemia (Iron)',
    ],
    overview:
      'Food provides chemical energy and raw materials for bodily growth, cellular repair, and disease resistance. A balanced diet supplies all essential nutrients, carbohydrates, proteins, fats, vitamins, minerals, dietary fibre (roughage), and water, in adequate proportions.',
    keyConcepts: [
      { term: 'Carbohydrates & Fats', detail: 'Energy-giving nutrients (fats provide more than twice the energy of carbohydrates per gram).' },
      { term: 'Proteins', detail: 'Body-building nutrients essential for tissue growth, muscle development, and cellular repair.' },
      { term: 'Roughage / Dietary Fibre', detail: 'Indigestible plant cellulose that adds bulk to food and aids regular bowel movements.' },
      { term: 'Deficiency Disease', detail: 'Diseases caused by the prolonged lack of specific vitamins or minerals in the diet.' },
    ],
    importantPoints: [
      'Iodine solution turns blue-black in the presence of starch (e.g., boiled potato, rice).',
      'Vitamin C is easily destroyed by heat during cooking; fresh citrus fruits should be consumed raw.',
      'Goitre (swollen neck gland) is caused by iodine deficiency; iodized table salt prevents it.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Energy', name: 'Caloric Energy', unit: 'kcal / kJ', description: 'Energy liberated by nutrient metabolism.' },
    ],
    examples: [
      {
        title: 'Testing food for protein',
        scenario: 'Egg white solution is treated with 2 drops of Copper Sulphate and 10 drops of Caustic Soda (NaOH). What happens?',
        steps: [
          'Biuret reagent reacts with peptide bonds in proteins',
          'The clear solution develops a distinct violet/purple coloration',
        ],
        answer: 'Violet color confirms the presence of protein in egg white.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which deficiency disease causes weak bones and bleeding gums?',
        hint: 'Caused by lack of citrus vitamin.',
        answer: 'Scurvy (deficiency of Vitamin C).',
      },
    ],
    applications: [
      { icon: '🥗', title: 'Public Health Nutrition', description: 'Dietary guidelines and mid-day meal programs combat child malnutrition and stunting.' },
    ],
    commonMistakes: [
      { wrong: 'Fat is completely harmful and should be 100% eliminated from food.', right: 'Essential fats are required for cell membranes, brain function, and absorption of fat-soluble vitamins (A, D, E, K).' },
    ],
    didYouKnow: 'Carrots are rich in Beta-Carotene, which your liver converts into Vitamin A to produce rhodopsin, the pigment for night vision!',
    keyTakeaway: 'A balanced diet containing all nutrient classes prevents deficiency diseases and sustains optimal growth.',
  },
  {
    id: 'c6-bio-body-movements',
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Body Movements and Skeletal Joints',
    description: 'Explore the human skeleton, ball-and-socket, hinge, pivotal, and fixed joints, cartilage, and muscle contraction.',
    estimatedTime: 18,
    conceptId: 'skeleton',
    ncertChapters: [8],
    tags: ['skeleton', 'bones', 'joints', 'cartilage', 'muscles', 'hinge joint', 'ball and socket', 'locomotion'],
    simulationId: 'cell-explorer',
    learningObjectives: [
      'Identify major synovial joints: ball-and-socket (shoulder/hip), hinge (elbow/knee), pivotal (neck), and fixed joints (cranium/skull)',
      'Explain how muscles work in antagonistic pairs (contraction and relaxation) to move bones',
      'Compare human locomotion with animal gaits: earthworms (bristles), snails (muscular foot), birds (hollow bones), and fish (streamlined body)',
    ],
    overview:
      'The human skeleton forms a protective internal framework of bones and cartilage. Bones meet at specialized joints that allow various degrees of articulation. Muscles contract in coordinated antagonistic pairs (like biceps and triceps) to pull bones and produce movement.',
    keyConcepts: [
      { term: 'Ball and Socket Joint', detail: 'Allows circular 360° movement in all directions (e.g., shoulder and hip joints).' },
      { term: 'Hinge Joint', detail: 'Allows back-and-forth movement in one plane only (e.g., elbow and knee joints).' },
      { term: 'Cartilage', detail: 'Flexible connective tissue softer than bone, found in the ear pinna and joint cushioning.' },
      { term: 'Antagonistic Muscles', detail: 'Muscles work in pairs: when one contracts to pull, its partner relaxes.' },
    ],
    importantPoints: [
      'Bones cannot push; they can only be pulled by contracting muscles.',
      'The adult human skeleton consists of 206 bones.',
      'Fish possess streamlined bodies and paired fins that create swimming thrust in water.',
      'Earthworms move by alternate contraction and expansion of longitudinal and circular body muscles.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Angle_flex', name: 'Joint Flexion', unit: 'degrees (°)', description: 'Range of motion around a skeletal joint.' },
    ],
    examples: [
      {
        title: 'Bending the arm at the elbow',
        scenario: 'How do biceps and triceps muscles work together to lift your forearm?',
        steps: [
          'Biceps muscle contracts and shortens, pulling the forearm upward',
          'Triceps muscle relaxes and stretches',
          'To lower the arm, the triceps contracts while biceps relaxes',
        ],
        answer: 'Coordinated antagonistic contraction produces controlled limb movement.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which type of joint connects our head to the neck and allows rotation?',
        hint: 'Allows pivoting sideways and up/down.',
        answer: 'Pivotal joint.',
      },
    ],
    applications: [
      { icon: '🦾', title: 'Orthopedics & Prosthetics', description: 'Biomechanical engineers design robotic artificial limbs that mimic natural skeletal joint geometry.' },
    ],
    commonMistakes: [
      { wrong: 'Muscles can push bones back to their resting positions.', right: 'Muscles can only pull by contracting; opposing muscles are required to return bones to starting position.' },
    ],
    didYouKnow: 'Birds have lightweight hollow bones filled with air cavities that drastically reduce body weight for effortless flight!',
    keyTakeaway: 'Skeletal joints enable articulated movement powered by the pulling forces of contracting muscle pairs.',
  },
  {
    id: 'c6-bio-garbage-management',
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Garbage Management & Vermicomposting',
    description: 'Differentiate biodegradable and non-biodegradable waste, vermicomposting with redworms, and the 3Rs of recycling.',
    estimatedTime: 15,
    conceptId: 'ecology',
    ncertChapters: [16],
    tags: ['garbage', 'biodegradable', 'non-biodegradable', 'vermicomposting', 'recycling', 'redworms', 'landfills'],
    simulationId: 'change-lab',
    learningObjectives: [
      'Classify waste into biodegradable (kitchen peels, paper, leaves) and non-biodegradable (plastic, glass, metal cans)',
      'Explain vermicomposting using redworms (Eisenia foetida) with gizzard digestion to produce rich organic compost',
      'Apply the 3Rs principle: Reduce, Reuse, and Recycle to minimize municipal solid waste',
    ],
    overview:
      'Human activities generate enormous volumes of solid waste daily. Segregating waste at source into green bins (biodegradable organic waste) and blue bins (non-biodegradable recyclable items) prevents environmental pollution and enables redworms to convert kitchen refuse into nutrient-rich vermicompost.',
    keyConcepts: [
      { term: 'Biodegradable Waste', detail: 'Organic materials that rot and decompose naturally by microorganism action (e.g., fruit peels, paper).' },
      { term: 'Non-biodegradable Waste', detail: 'Synthetic materials that do not rot and persist in the environment for centuries (e.g., plastic bags, polythene).' },
      { term: 'Vermicomposting', detail: 'Method of preparing compost from organic waste using specialized earthworms called redworms.' },
      { term: 'Gizzard', detail: 'A muscular structure in redworms that grinds food particles using swallowed sand grains.' },
    ],
    importantPoints: [
      'Redworms do not have teeth; they grind organic waste in their gizzard.',
      'Never add salt, pickles, oil, vinegar, or meat to vermicompost pits, as they attract harmful disease-causing pests.',
      'Burning plastic releases toxic carcinogenic fumes into the atmosphere.',
    ],
    formulas: [],
    variables: [
      { symbol: 'Days', name: 'Composting Time', unit: 'days', description: 'Duration required for complete organic decomposition (~30-45 days).' },
    ],
    examples: [
      {
        title: 'Segregating household waste',
        scenario: 'A family generates vegetable peels, plastic bottles, newspaper, and broken glass. How should they sort them?',
        steps: [
          'Green Bin (Biodegradable): Vegetable peels and garden clippings for composting',
          'Blue Bin (Recyclable): Plastic bottles, newspapers, and glass for industrial recycling',
        ],
        answer: 'Source segregation prevents landfill overflow and enables safe resource recovery.',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why are redworms considered the best friends of farmers?',
        hint: 'Think about soil fertility.',
        answer: 'They convert bio-waste into nutrient-rich vermicompost, enhancing soil fertility naturally without synthetic chemicals.',
      },
    ],
    applications: [
      { icon: '♻️', title: 'Urban Waste Management', description: 'Municipal recycling plants and bio-methanation digesters convert city garbage into clean biogas and organic manure.' },
    ],
    commonMistakes: [
      { wrong: 'Throwing all garbage into a single mixed bin is harmless.', right: 'Mixed garbage contaminates recyclables and produces toxic leachate in open landfills.' },
    ],
    didYouKnow: 'A single redworm can consume organic waste equal to its own body weight every single day!',
    keyTakeaway: 'Segregating biodegradable waste and practicing vermicomposting turns organic refuse into valuable soil nutrients.',
  },

  /* ========================================================================= */
  /* CLASS 6 - MATHEMATICS (5 Topics)                                          */
  /* ========================================================================= */
  {
    id: 'c6-math-lines-angles',
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Lines, Angles and Degrees',
    description: 'Explore acute, right, obtuse and straight angles with an interactive protractor and intersecting rays.',
    estimatedTime: 15,
    conceptId: 'geometry',
    ncertChapters: [2],
    tags: ['geometry', 'angles', 'protractor', 'degrees', 'acute', 'obtuse', 'right angle', 'straight angle'],
    simulationId: 'lines-angles',
    learningObjectives: [
      'Measure angles accurately in degrees (°) using an interactive protractor',
      'Classify angles: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), and reflex (180°–360°)',
      'Recognise perpendicular lines and standard angular division of circles',
    ],
    overview:
      'When two rays diverge from a common endpoint (vertex), they form an angle. We quantify the rotational displacement in degrees (°). A quarter turn forms a sharp 90° right angle, smaller angles are acute, and wider angles up to 180° are obtuse.',
    keyConcepts: [
      { term: 'Angle', detail: 'The degree of rotation between two intersecting rays meeting at a common vertex.' },
      { term: 'Right Angle', detail: 'An exact 90° angle, forming perpendicular arms.' },
      { term: 'Acute Angle', detail: 'Any angle measuring strictly between 0° and 90°.' },
      { term: 'Obtuse Angle', detail: 'Any angle measuring strictly between 90° and 180°.' },
      { term: 'Straight Angle', detail: 'An exact 180° angle, forming a straight continuous line.' },
    ],
    importantPoints: [
      'A complete circle rotation measures 360°.',
      'Angle magnitude depends only on the rotation between arms, not on the length the arms are drawn.',
      'Perpendicular lines intersect at exactly 90° (symbol ⟂).',
    ],
    formulas: [
      {
        name: 'Angle Classification',
        expression: '0° < Acute < 90° < Obtuse < 180°',
        description: 'Degree ranges for standard plane geometric angles.',
      },
    ],
    variables: [
      { symbol: 'θ', name: 'Angle', unit: 'degrees (°)', description: 'Amount of angular turn between two rays.' },
    ],
    examples: [
      {
        title: 'Clock hands at 9 o’clock',
        scenario: 'What angle do the hour hand and minute hand make at exactly 9:00?',
        steps: ['Minute hand points at 12', 'Hour hand points at 9', 'The angular turn is 3 hour divisions = 3 × 30° = 90°'],
        answer: '90° (Right angle)',
      },
    ],
    practiceQuestions: [
      {
        question: 'An angle measures 135°. Classify its type.',
        hint: 'Is 135° between 90° and 180°?',
        answer: 'Obtuse angle.',
      },
    ],
    applications: [
      { icon: '📐', title: 'Architecture & Masonry', description: 'Builders verify true 90° right angles using set squares to ensure building walls are plumb.' },
    ],
    commonMistakes: [
      { wrong: 'Drawing longer line segments makes an angle bigger.', right: 'Angle size is purely rotational; extending arm lengths changes nothing.' },
    ],
    didYouKnow: 'The 360° circle system was developed in ancient Mesopotamia because their calendar had 360 days in a astronomical year!',
    keyTakeaway: 'Angles measure rotational separation: acute is less than 90°, right is 90°, and obtuse is between 90° and 180°.',
  },
  {
    id: 'c6-math-shapes-geometry',
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Basic Geometrical Ideas & Polygons',
    description: 'Explore points, lines, line segments, rays, polygons, triangles, quadrilaterals, and circles.',
    estimatedTime: 18,
    conceptId: 'geometry',
    ncertChapters: [3],
    tags: ['shapes', 'polygons', 'triangle', 'quadrilateral', 'circle', 'radius', 'diameter', 'chord'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Distinguish between a line (infinite both ways), line segment (fixed length), and ray (one endpoint)',
      'Classify polygons by number of sides: triangles (3), quadrilaterals (4), pentagons (5), hexagons (6)',
      'Identify parts of a circle: centre, radius, diameter, chord, sector, and segment',
    ],
    overview:
      'Geometry explores points, lines, surfaces, and closed shapes. A polygon is a closed 2D plane figure made up of line segments. A circle is a curved closed shape where every boundary point is equidistant from the central point.',
    keyConcepts: [
      { term: 'Line Segment', detail: 'The shortest straight distance between two definite endpoints.' },
      { term: 'Polygon', detail: 'A closed planar figure made entirely of straight line segments.' },
      { term: 'Diameter', detail: 'A chord that passes through the centre of a circle; exactly twice the radius (d = 2r).' },
      { term: 'Circumference', detail: 'The total perimeter boundary distance around a circle.' },
    ],
    importantPoints: [
      'A triangle is the polygon with the minimum possible number of sides (3 sides, 3 vertices).',
      'The diameter is the longest possible chord in any circle.',
      'Parallel lines never intersect, no matter how far they are extended.',
    ],
    formulas: [
      {
        name: 'Circle Diameter',
        expression: 'Diameter = 2 × Radius',
        description: 'Relationship between radius and diameter of a circle.',
        rearranged: ['Radius = Diameter ÷ 2'],
      },
    ],
    variables: [
      { symbol: 'r', name: 'Radius', unit: 'cm', description: 'Distance from centre to circumference.' },
      { symbol: 'd', name: 'Diameter', unit: 'cm', description: 'Distance across circle through centre.' },
    ],
    examples: [
      {
        title: 'Finding circle diameter',
        scenario: 'A circle has a radius of 4.5 cm. What is its diameter?',
        steps: ['Formula: d = 2 × r', '2 × 4.5 cm = 9.0 cm'],
        answer: 'Diameter = 9 cm',
      },
    ],
    practiceQuestions: [
      {
        question: 'If the diameter of a circular bicycle wheel is 70 cm, what is its radius?',
        hint: 'Radius is half the diameter.',
        answer: '35 cm  (70 ÷ 2)',
      },
    ],
    applications: [
      { icon: '🎡', title: 'Wheel Engineering', description: 'Wheel spokes act as radial segments transmitting load evenly from the axle to the rim.' },
    ],
    commonMistakes: [
      { wrong: 'A chord and a diameter are completely unrelated.', right: 'A diameter is simply a special chord that passes directly through the circle’s centre.' },
    ],
    didYouKnow: 'The ratio of a circle’s circumference to its diameter is the famous constant Pi (π ≈ 3.14159…), the same for every circle in the universe!',
    keyTakeaway: 'Polygons are closed shapes bounded by line segments; circles are defined by constant radius from a central point.',
  },
  {
    id: 'c6-math-fractions-decimals',
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Understanding Fractions & Number Line',
    description: 'Explore proper, improper and mixed fractions, equivalent fractions, and visual number line models.',
    estimatedTime: 18,
    conceptId: 'arithmetic',
    ncertChapters: [7],
    tags: ['fractions', 'numerator', 'denominator', 'equivalent fractions', 'mixed fractions', 'number line'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Represent fractions as parts of a whole (Numerator ÷ Denominator) and plot them on a number line',
      'Distinguish proper fractions (<1), improper fractions (>1), and mixed fractions',
      'Generate equivalent fractions by multiplying or dividing numerator and denominator by common factors',
    ],
    overview:
      'A fraction represents a numerical part of a whole or collection. The denominator indicates how many equal parts the whole is divided into, while the numerator tells how many parts are taken. Fractions allow exact arithmetic on quantities between whole numbers.',
    keyConcepts: [
      { term: 'Numerator', detail: 'The top number representing the parts selected.' },
      { term: 'Denominator', detail: 'The bottom number indicating total equal parts in the whole.' },
      { term: 'Proper Fraction', detail: 'A fraction where Numerator < Denominator (value is strictly less than 1).' },
      { term: 'Improper Fraction', detail: 'A fraction where Numerator ≥ Denominator (value is 1 or greater).' },
      { term: 'Equivalent Fractions', detail: 'Fractions that represent the exact same proportion (e.g., 1/2 = 2/4 = 3/6).' },
    ],
    importantPoints: [
      'To add like fractions with identical denominators, simply add the numerators: a/c + b/c = (a+b)/c.',
      'Multiplying both numerator and denominator by the same non-zero number produces an equivalent fraction.',
      'A mixed fraction like 2 ¾ can be converted to an improper fraction: (2×4 + 3)/4 = 11/4.',
    ],
    formulas: [
      {
        name: 'Equivalent Fraction Rule',
        expression: 'a/b = (a × k) / (b × k)',
        description: 'Multiplying top and bottom by k preserves fractional value.',
      },
    ],
    variables: [
      { symbol: 'n/d', name: 'Fraction', unit: '—', description: 'Ratio of parts taken to total parts.' },
    ],
    examples: [
      {
        title: 'Converting mixed fraction to improper',
        scenario: 'Convert 3 ⅖ into an improper fraction.',
        steps: ['Multiply whole number by denominator: 3 × 5 = 15', 'Add numerator: 15 + 2 = 17', 'Keep denominator: 17/5'],
        answer: '17/5',
      },
    ],
    practiceQuestions: [
      {
        question: 'Find the simplest form of the fraction 18/24.',
        hint: 'Divide numerator and denominator by their greatest common factor (6).',
        answer: '3/4  (18÷6 / 24÷6)',
      },
    ],
    applications: [
      { icon: '🍕', title: 'Culinary Recipes & Sharing', description: 'Bakers measure ingredients in fractional cups (1/2 cup sugar, 3/4 tsp baking powder).' },
    ],
    commonMistakes: [
      { wrong: 'Adding numerators and denominators together: 1/2 + 1/3 = 2/5.', right: 'You must find a common denominator first: 3/6 + 2/6 = 5/6.' },
    ],
    didYouKnow: 'Ancient Egyptian mathematicians wrote all fractions as sums of unit fractions (fractions with numerator 1)!',
    keyTakeaway: 'Fractions express parts of a whole; equivalent fractions represent the same point on a number line.',
  },
  {
    id: 'c6-math-mensuration-perimeter',
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Mensuration: Perimeter and Area',
    description: 'Calculate boundary perimeter and surface area for rectangles, squares, and regular polygons.',
    estimatedTime: 18,
    conceptId: 'mensuration',
    ncertChapters: [10],
    tags: ['perimeter', 'area', 'rectangle', 'square', 'regular polygon', 'mensuration', 'units'],
    simulationId: 'geometry-shapes',
    learningObjectives: [
      'Calculate the perimeter of polygons by summing all outer boundary edge lengths',
      'Apply formulas for the perimeter of rectangles (2(l+b)), squares (4s), and equilateral triangles (3s)',
      'Calculate the area of rectangles (length × breadth) and squares (side × side) in square units (cm², m²)',
    ],
    overview:
      'Mensuration deals with measuring dimensions of geometric figures. Perimeter is the 1D continuous distance around the outer boundary, while Area is the 2D surface enclosed inside the boundary.',
    keyConcepts: [
      { term: 'Perimeter', detail: 'The total outer boundary path length of a closed 2D shape (measured in metres or centimetres).' },
      { term: 'Area', detail: 'The amount of 2D flat surface enclosed inside a closed boundary (measured in m² or cm²).' },
      { term: 'Regular Polygon', detail: 'A polygon with all sides equal in length and all interior angles equal.' },
    ],
    importantPoints: [
      'Perimeter is a one-dimensional linear measure (units: cm, m). Area is two-dimensional (units: cm², m²).',
      'Two shapes can have the exact same perimeter but completely different enclosed areas.',
      'Perimeter of rectangle = 2 × (Length + Breadth); Area = Length × Breadth.',
    ],
    formulas: [
      {
        name: 'Perimeter of Rectangle',
        expression: 'Perimeter = 2 × (l + b)',
        description: 'Total boundary distance around a rectangle.',
        rearranged: ['Area = l × b'],
      },
      {
        name: 'Perimeter of Square',
        expression: 'Perimeter = 4 × s',
        description: 'Total boundary of a 4-sided equilateral shape.',
        rearranged: ['Area = s × s'],
      },
    ],
    variables: [
      { symbol: 'l', name: 'Length', unit: 'm', description: 'Longer dimension.' },
      { symbol: 'b', name: 'Breadth', unit: 'm', description: 'Shorter dimension.' },
      { symbol: 's', name: 'Side', unit: 'm', description: 'Side length of square.' },
      { symbol: 'P', name: 'Perimeter', unit: 'm', description: 'Total boundary length.' },
      { symbol: 'A', name: 'Area', unit: 'm²', description: 'Enclosed surface space.' },
    ],
    examples: [
      {
        title: 'Fencing and paving a playground',
        scenario: 'A rectangular playground is 30 m long and 20 m wide. Find fencing wire needed and paving area.',
        steps: [
          'Perimeter = 2 × (30 + 20) = 2 × 50 = 100 m',
          'Area = 30 × 20 = 600 m²',
        ],
        answer: 'Perimeter = 100 m (fence), Area = 600 m² (paving)',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the perimeter of a regular pentagon with each side measuring 8 cm?',
        hint: 'A pentagon has 5 equal sides: 5 × side.',
        answer: '40 cm  (5 × 8 cm)',
      },
    ],
    applications: [
      { icon: '🏡', title: 'Land Surveying & Flooring', description: 'Carpenters measure area to buy tiles and calculate room perimeter to install baseboard mouldings.' },
    ],
    commonMistakes: [
      { wrong: 'Writing area units as metres instead of square metres.', right: 'Perimeter is in metres (m), but Area is in square metres (m²).' },
    ],
    didYouKnow: 'For a given perimeter, a circle encloses the maximum possible area of any 2D geometric shape!',
    keyTakeaway: 'Perimeter measures outer boundary length (1D); area measures enclosed surface space (2D).',
  },
  {
    id: 'c6-math-data-handling',
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Data Handling, Pictographs & Bar Graphs',
    description: 'Record data with tally marks, construct pictographs with key scales, and interpret vertical/horizontal bar graphs.',
    estimatedTime: 16,
    conceptId: 'statistics',
    ncertChapters: [9],
    tags: ['data handling', 'tally marks', 'pictograph', 'bar graph', 'frequency', 'scale'],
    simulationId: 'probability-lab',
    learningObjectives: [
      'Organize raw observations using systematic tally mark counting tables',
      'Construct and read pictographs using symbol scales (e.g., 1 icon = 10 units)',
      'Interpret bar graphs with uniform width bars and equal spacing to answer analytical questions',
    ],
    overview:
      'Data is a collection of numbers gathered to give meaningful information. Recording observations in tally charts and drawing visual bar graphs enables quick comparisons, trend detection, and decision making.',
    keyConcepts: [
      { term: 'Data', detail: 'A collection of facts, numbers, or measurements recorded for analysis.' },
      { term: 'Tally Marks', detail: 'Grouping counts in bundles of 5 (four vertical strokes crossed by a fifth diagonal stroke: 卌).' },
      { term: 'Pictograph', detail: 'Representation of numerical data using pictures and symbols with a defined key.' },
      { term: 'Bar Graph', detail: 'Visual display using bars of uniform width where bar heights represent frequencies.' },
    ],
    importantPoints: [
      'Always check the scale or key on a pictograph (e.g., 🌟 = 5 students).',
      'In bar graphs, the spacing between adjacent bars must remain strictly uniform.',
      'Bar height or length is directly proportional to the numerical value it represents.',
    ],
    formulas: [],
    variables: [
      { symbol: 'f', name: 'Frequency', unit: 'counts', description: 'Number of occurrences of an observation.' },
    ],
    examples: [
      {
        title: 'Reading a book sales pictograph',
        scenario: 'On a chart where 📖 = 10 books, Monday shows 4 book icons. How many books were sold?',
        steps: ['Scale: 1 icon = 10 books', 'Total = 4 × 10 = 40 books'],
        answer: '40 books',
      },
    ],
    practiceQuestions: [
      {
        question: 'In a tally mark chart, what number is represented by 卌 卌 ||| ?',
        hint: 'Count each bundle of 5 and add remaining strokes.',
        answer: '13  (5 + 5 + 3)',
      },
    ],
    applications: [
      { icon: '📊', title: 'Census & Sports Analytics', description: 'Cricket scorecards display run-rate bar graphs and wagon wheels to analyze batting performance.' },
    ],
    commonMistakes: [
      { wrong: 'Ignoring the pictograph key scale and counting each symbol as 1.', right: 'Always multiply the symbol count by the key scale value.' },
    ],
    didYouKnow: 'Florence Nightingale pioneered modern statistical graphics in 1858 by inventing polar area charts to show British military hospital hygiene data!',
    keyTakeaway: 'Tally charts organize raw data, while pictographs and bar graphs provide intuitive visual comparisons.',
  },

  /* ------------------------------------------------ Class 6: Computer Science (5 Topics) */
  {
    id: 'c6-cs-intro-computers-hardware',
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Introduction to Computers & Hardware',
    description: 'Explore the central processing unit (CPU), primary memory, input/output devices, and how hardware works together.',
    estimatedTime: 20,
    conceptId: 'computer-architecture',
    tags: ['computer', 'hardware', 'cpu', 'memory', 'input', 'output', 'ram', 'rom'],
    simulationId: 'search-visualizer',
    ncertChapters: [1],
    learningObjectives: [
      'Identify the main functional units of a computer (Input, Processing, Output, Storage).',
      'Understand the role of the CPU (Central Processing Unit) as the brain of the computer.',
      'Differentiate between primary memory (RAM, ROM) and secondary storage devices.',
    ],
    overview:
      'A computer is an electronic data processing machine that accepts raw input data, processes it according to stored instructions, and produces meaningful output information (IPO Cycle: Input → Process → Output).',
    keyConcepts: [
      { term: 'Input Devices', detail: 'Keyboards, mice, scanners, and microphones that convert human inputs into digital signals.' },
      { term: 'Central Processing Unit (CPU)', detail: 'Contains the ALU (Arithmetic Logic Unit) and Control Unit (CU) to execute program instructions.' },
      { term: 'Primary Memory (RAM vs ROM)', detail: 'RAM is temporary volatile read-write memory; ROM holds permanent non-volatile startup firmware.' },
    ],
    importantPoints: [
      'All digital computer operations follow the Input-Process-Output (IPO) cycle.',
      'RAM loses all data immediately when power is turned off (volatile memory).',
      'Secondary storage (SSD, Hard Disk, USB drives) preserves files permanently.',
    ],
    formulas: [
      { name: 'IPO Cycle', expression: 'Input + Processing (CPU)  →  Output + Storage', description: 'Fundamental data flow architecture of computing systems.' },
    ],
    variables: [
      { symbol: 'Hz', name: 'Clock Speed', unit: 'gigahertz (GHz)', description: 'Number of CPU execution cycles per second.' },
    ],
    examples: [
      {
        title: 'Identifying the IPO Cycle of a Calculator',
        scenario: 'You type 15 + 27 on a keypad and see 42 on the screen. Identify the Input, Process, and Output.',
        steps: ['Input: Keypad key presses (15, +, 27)', 'Process: ALU performs addition arithmetic', 'Output: Display shows 42'],
        answer: 'Input: Keypad | Process: CPU/ALU | Output: Screen',
      },
    ],
    practiceQuestions: [
      {
        question: 'Why does unsaved work disappear when a computer unexpectedly restarts?',
        hint: 'Think about the volatility of RAM.',
        answer: 'Unsaved data resides in RAM (volatile memory), which loses all stored electrical charges when power is interrupted.',
      },
    ],
    applications: [
      { icon: '💻', title: 'Modern Embedded Systems', description: 'Microcontrollers inside smartphones, cars, washing machines, and microwave ovens use miniature CPU chips to execute programs.' },
    ],
    commonMistakes: [
      { wrong: 'Confusing RAM (working memory) with Hard Drive/SSD (storage).', right: 'RAM is temporary fast memory for active tasks; SSDs store persistent files permanently.' },
    ],
    didYouKnow: 'The first electronic general-purpose computer, ENIAC (1945), weighed over 27 tons and occupied an entire 1,800 sq ft room!',
    keyTakeaway: 'Computers process information via the Input-Process-Output cycle orchestrated by the CPU and memory.',
  },
  {
    id: 'c6-cs-computational-thinking-flowcharts',
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Computational Thinking & Stepwise Logic',
    description: 'Learn to decompose complex problems, design step-by-step algorithms, and draw standard flowchart diagrams.',
    estimatedTime: 20,
    conceptId: 'algorithms',
    tags: ['algorithm', 'computational thinking', 'flowchart', 'decomposition', 'logic', 'steps'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [2],
    learningObjectives: [
      'Define an algorithm as an unambiguous, finite sequence of step-by-step instructions.',
      'Use standard flowchart symbols (Ovals for Start/Stop, Rectangles for Process, Diamonds for Decision).',
      'Decompose everyday tasks into sequential, conditional, and repetitive steps.',
    ],
    overview:
      'Computational thinking is a problem-solving methodology that breaks down large challenges into structured steps that humans or computers can execute efficiently.',
    keyConcepts: [
      { term: 'Algorithm', detail: 'A precise, step-by-step procedure to solve a specific problem in a finite number of steps.' },
      { term: 'Flowchart', detail: 'A visual diagrammatic representation of an algorithm using standard geometrical shapes and flow lines.' },
      { term: 'Decision Diamond', detail: 'A flowchart symbol containing a Yes/No conditional test with two branching paths.' },
    ],
    importantPoints: [
      'Every algorithm must have a clear starting point and terminate after a finite number of steps.',
      'Flow lines with arrowheads indicate the strict sequence of execution.',
      'Rectangles denote actions/calculations, while diamonds denote conditional branching decisions.',
    ],
    formulas: [],
    variables: [
      { symbol: 'n', name: 'Step Count', unit: 'steps', description: 'Total sequential operations performed in the algorithm.' },
    ],
    examples: [
      {
        title: 'Algorithm to Find the Larger of Two Numbers',
        scenario: 'Write the step-by-step algorithm to compare two numbers A and B.',
        steps: [
          'Step 1: Start',
          'Step 2: Read values of A and B',
          'Step 3: If A > B, display "A is greater"',
          'Step 4: Else if B > A, display "B is greater", else display "Both are equal"',
          'Step 5: Stop',
        ],
        answer: 'Unambiguous 5-step decision algorithm',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which flowchart symbol is used to represent asking a question like "Is Score ≥ 50?"',
        hint: 'It has two outgoing arrows: Yes and No.',
        answer: 'A Diamond (Decision Symbol).',
      },
    ],
    applications: [
      { icon: '🤖', title: 'Robotics & Automation', description: 'Autonomous delivery robots follow precise algorithmic decision trees to avoid obstacles and navigate hallways.' },
    ],
    commonMistakes: [
      { wrong: 'Writing ambiguous algorithmic steps like "guess the answer" or leaving loops with no exit condition.', right: 'Algorithms must be completely precise and guaranteed to terminate.' },
    ],
    didYouKnow: 'The word "algorithm" is named after the 9th-century Persian mathematician Muhammad ibn Musa al-Khwarizmi!',
    keyTakeaway: 'Algorithms and flowcharts translate human problem solving into clear, deterministic step-by-step procedures.',
  },
  {
    id: 'c6-cs-number-systems-bits-bytes',
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Number Systems: Bits, Bytes & Data Units',
    description: 'Understand how digital machines store text, numbers, images, and sound using binary 0s and 1s.',
    estimatedTime: 20,
    conceptId: 'data-representation',
    tags: ['binary', 'bits', 'bytes', 'kilobyte', 'megabyte', 'gigabyte', 'data units', 'base-2'],
    simulationId: 'search-visualizer',
    ncertChapters: [3],
    learningObjectives: [
      'Define a bit (binary digit: 0 or 1) as the smallest fundamental unit of digital data.',
      'Understand that 1 Byte = 8 bits, capable of representing 256 unique symbols.',
      'Convert between storage hierarchy units: Byte, KB, MB, GB, and TB (powers of 1024 / 1000).',
    ],
    overview:
      'All digital computers represent data using binary electrical states: high voltage (1) and low voltage (0). Grouping bits into bytes allows computers to encode numbers, letters, colors, and sounds.',
    keyConcepts: [
      { term: 'Bit (b)', detail: 'Short for Binary Digit; holds a single binary state (0 or 1).' },
      { term: 'Byte (B)', detail: 'A group of 8 bits; can represent numbers from 0 to 255 or one alphanumeric character in ASCII.' },
      { term: 'Storage Multiples', detail: '1 KB = 1024 Bytes, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.' },
    ],
    importantPoints: [
      '8 bits = 1 Byte, 1024 Bytes = 1 Kilobyte (KB), 1024 KB = 1 Megabyte (MB), 1024 MB = 1 Gigabyte (GB).',
      'With n binary bits, you can represent exactly 2ⁿ distinct unique states.',
    ],
    formulas: [
      { name: 'Binary States Count', expression: 'N = 2ⁿ', description: 'Total distinct combinations representable by n binary bits.' },
      { name: 'Byte Conversion', expression: '1 Byte = 8 bits  |  1 KB = 1024 Bytes', description: 'Data measurement scale.' },
    ],
    variables: [
      { symbol: 'b', name: 'Bit', unit: 'binary state (0 or 1)', description: 'Atomic unit of digital information.' },
      { symbol: 'B', name: 'Byte', unit: '8 bits', description: 'Standard unit of computer storage.' },
    ],
    examples: [
      {
        title: 'Calculating Characters in a 4 KB Text Document',
        scenario: 'How many text characters (1 byte each) can be stored in a 4 KB file?',
        steps: ['1 KB = 1024 Bytes', '4 KB = 4 × 1024 Bytes = 4096 Bytes', 'Each character = 1 Byte', 'Total = 4096 characters'],
        answer: '4096 characters',
      },
    ],
    practiceQuestions: [
      {
        question: 'How many different numerical values can be represented with 4 binary bits?',
        hint: 'Use the formula 2ⁿ where n = 4.',
        answer: '16 values (from 0 to 15, since 2⁴ = 16).',
      },
    ],
    applications: [
      { icon: '💾', title: 'Storage & High-Speed Networks', description: 'Broadband internet speed is measured in Megabits per second (Mbps), while hard drives store Terabytes (TB) of media.' },
    ],
    commonMistakes: [
      { wrong: 'Confusing bits (lowercase b) with Bytes (uppercase B).', right: '1 Byte = 8 bits. An 80 Mbps network downloads data at 10 MB/s.' },
    ],
    didYouKnow: 'A single high-definition digital photo (4 MB) contains over 33 million individual binary bits of color information!',
    keyTakeaway: 'Binary 0s and 1s are the universal building blocks of all digital software, files, and communications.',
  },
  {
    id: 'c6-cs-coding-sequence-logic',
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Introduction to Coding & Sequence Logic',
    description: 'Learn the fundamental constructs of computer programming: sequence, selection (If/Else), and iteration (loops).',
    estimatedTime: 20,
    conceptId: 'programming-constructs',
    tags: ['coding', 'programming', 'sequence', 'selection', 'loops', 'iteration', 'conditionals'],
    simulationId: 'sorting-visualizer',
    ncertChapters: [4],
    learningObjectives: [
      'Understand the three universal building blocks of computer code: Sequence, Selection, and Iteration.',
      'Trace code execution step-by-step from top to bottom.',
      'Use conditional logic (If/Else) to create responsive, branching programs.',
    ],
    overview:
      'Computer programming is the craft of writing instructions in a formal language that a computer can parse and execute. Every program combines sequence, conditional choice, and repetition.',
    keyConcepts: [
      { term: 'Sequence', detail: 'Executing instructions sequentially one after another in order.' },
      { term: 'Selection (Conditionals)', detail: 'Making decisions based on conditions: IF condition is true, THEN execute branch A, ELSE execute branch B.' },
      { term: 'Iteration (Loops)', detail: 'Repeating a block of instructions multiple times until a terminating condition is met.' },
    ],
    importantPoints: [
      'Programs execute strictly line-by-line in sequential order unless altered by branching or loops.',
      'Loops reduce repetitive code: instead of writing 100 print statements, run 1 loop with 100 iterations.',
    ],
    formulas: [],
    variables: [
      { symbol: 'i', name: 'Loop Counter', unit: 'integer', description: 'Tracks the active iteration index in a loop.' },
    ],
    examples: [
      {
        title: 'Tracing a Counting Loop',
        scenario: 'A loop starts at count = 1 and repeats: "count = count + 2" while count < 7. What values are generated?',
        steps: ['Initial: count = 1', 'Pass 1: count becomes 3', 'Pass 2: count becomes 5', 'Pass 3: count becomes 7 (condition count < 7 is false, loop terminates)'],
        answer: 'Values: 1, 3, 5 (stops at 7)',
      },
    ],
    practiceQuestions: [
      {
        question: 'Which programming construct would you use to ring an alarm every morning at 7:00 AM?',
        hint: 'It involves repeating a test condition.',
        answer: 'A Loop (Iteration) combined with a conditional check (Selection).',
      },
    ],
    applications: [
      { icon: '🎮', title: 'Video Game Logic', description: 'Game engines run a 60 FPS "game loop" that continuously checks user input, updates player position, and renders animations.' },
    ],
    commonMistakes: [
      { wrong: 'Writing infinite loops where the counter is never incremented.', right: 'Always ensure loop variables update towards the termination condition.' },
    ],
    didYouKnow: 'Ada Lovelace wrote the world\'s first computer program in 1843 for Charles Babbage\'s mechanical Analytical Engine!',
    keyTakeaway: 'All computer software is built from three simple logic patterns: sequence, selection, and iteration.',
  },
  {
    id: 'c6-cs-networks-internet-basics',
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Computer Networks & Safe Internet Basics',
    description: 'Learn how computers connect across Local Area Networks (LAN) and the World Wide Web, and practice safe digital habits.',
    estimatedTime: 20,
    conceptId: 'networking-and-web',
    tags: ['network', 'lan', 'wan', 'internet', 'ip address', 'web browser', 'cyber safety', 'passwords'],
    simulationId: 'search-visualizer',
    ncertChapters: [5],
    learningObjectives: [
      'Understand what a computer network is and distinguish between LAN (Local) and WAN (Wide Area Network).',
      'Explain how the Internet and the World Wide Web (WWW) connect millions of servers worldwide.',
      'Practice essential cybersecurity habits: strong passwords, phishing awareness, and digital privacy.',
    ],
    overview:
      'A computer network consists of two or more interconnected computing devices sharing resources, files, and internet access. The Internet is a global network of networks connecting billions of devices.',
    keyConcepts: [
      { term: 'Local Area Network (LAN)', detail: 'A private network covering a small geographical area such as a school computer lab or home.' },
      { term: 'Wide Area Network (WAN)', detail: 'A network connecting devices across cities, countries, and continents; the Internet is the largest WAN.' },
      { term: 'IP Address & URL', detail: 'An IP address uniquely identifies each device; URLs (web addresses) translate numbers into readable domain names.' },
    ],
    importantPoints: [
      'The Internet is the physical network infrastructure; the World Wide Web is a service for accessing linked web pages over the internet.',
      'Always verify website URLs before entering credentials to avoid phishing scams.',
      'Never share private personal information or passwords with strangers online.',
    ],
    formulas: [],
    variables: [
      { symbol: 'IP', name: 'IP Address', unit: 'dot-decimal (IPv4)', description: 'Unique digital identifier for a networked machine (e.g. 192.168.1.1).' },
    ],
    examples: [
      {
        title: 'Tracing a Web Page Request',
        scenario: 'You type "https://ncert.nic.in" into your browser. How does the page reach your screen?',
        steps: [
          'Step 1: Browser asks DNS server to translate domain name to IP address',
          'Step 2: Browser sends HTTP request over the internet to the NCERT web server',
          'Step 3: Server sends back HTML, CSS, and images to render the webpage',
        ],
        answer: 'Client-Server HTTP Request & Response Cycle',
      },
    ],
    practiceQuestions: [
      {
        question: 'What is the main difference between a school computer lab network and the Internet?',
        hint: 'Consider the geographical area covered.',
        answer: 'The lab is a Local Area Network (LAN) confined to one room; the Internet is a global Wide Area Network (WAN).',
      },
    ],
    applications: [
      { icon: '🌐', title: 'Global Cloud Services', description: 'Online video streaming, multiplayer gaming, and cloud storage rely on high-speed fiber optic networks spanning ocean floors.' },
    ],
    commonMistakes: [
      { wrong: 'Thinking the Internet and the Web are the exact same thing.', right: 'The Internet is the global highway of connected computers; the Web (WWW) is the traffic of linked pages travelling on that highway.' },
    ],
    didYouKnow: 'Over 99% of international internet traffic travels through underwater submarine fiber-optic cables on the ocean floor!',
    keyTakeaway: 'Networks connect computers to share information; practicing digital safety protects your personal data.',
  },
]
