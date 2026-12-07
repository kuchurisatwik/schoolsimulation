import type { SimConceptGuide, SimExplanation, SimPreset, SimState } from '../core/types'

export interface SimulationGuidance {
  presets: SimPreset<SimState>[]
  guide: SimConceptGuide
  explain: (state: SimState) => SimExplanation
}

export const GUIDANCE_MAP: Record<string, SimulationGuidance> = {
  'ohms-law': {
    presets: [
      {
        id: 'standard',
        label: '⚡ Standard Ohmic Circuit',
        description: 'Moderate voltage (12 V) across a 20 Ω resistor. Safe operating current.',
        badge: '12V · 20Ω',
        state: { voltage: 12, r1: 20, useSecond: false, burnt: false },
      },
      {
        id: 'high-current',
        label: '🔥 High Current Heating (I²Rt)',
        description: 'Maximum voltage (24 V) across a small 2 Ω resistor. Watch Joule heating spike.',
        badge: '24V · 2Ω Burnout Risk',
        state: { voltage: 24, r1: 2, useSecond: false, burnt: false },
      },
      {
        id: 'series-resistors',
        label: '⛓️ Series Resistors (R_eq = R₁ + R₂)',
        description: 'Two resistors in series divide voltage; total resistance increases, reducing current.',
        badge: 'R₁ + R₂',
        state: { voltage: 18, r1: 20, r2: 40, useSecond: true, wiring: 'series', burnt: false },
      },
      {
        id: 'parallel-resistors',
        label: '🔀 Parallel Resistors (1/R_eq = 1/R₁ + 1/R₂)',
        description: 'Parallel branches share voltage and split current; equivalent resistance drops.',
        badge: 'Parallel Low R',
        state: { voltage: 12, r1: 20, r2: 20, useSecond: true, wiring: 'parallel', burnt: false },
      },
    ],
    guide: {
      concept: "Ohm's Law states that electric current flowing through a conductor is directly proportional to the potential difference across its ends, provided temperature remains constant: V = I × R.",
      keyFormula: 'V = I × R  ⇒  I = V / R  |  P = V × I = I²R',
      formulaExplanation: 'V = Voltage in Volts (V), I = Current in Amperes (A), R = Resistance in Ohms (Ω), P = Dissipated Electric Power in Watts (W).',
      whatToObserve: [
        'Notice how electron drift velocity increases when Voltage increases.',
        'Increasing Resistance slows down current and dims the bulb.',
        'In series wiring, total resistance is always greater than any single resistor.',
        'In parallel wiring, total resistance is smaller than the smallest branch.',
      ],
      steps: [
        { title: 'Step 1: Set 12 V and 20 Ω', action: 'Move the Voltage slider to 12 V and Resistor R₁ to 20 Ω.', outcome: 'Current reads exactly 0.600 A (600 mA).' },
        { title: 'Step 2: Double the Voltage', action: 'Increase Voltage from 12 V to 24 V keeping Resistance at 20 Ω.', outcome: 'Current doubles to 1.200 A, confirming linear direct proportionality (I ∝ V).' },
        { title: 'Step 3: Test Series vs Parallel', action: 'Toggle "Add a second resistor" and switch between Series and Parallel.', outcome: 'Series increases resistance (less current), while Parallel halves resistance (more current).' },
      ],
      misconceptions: [
        { misconception: 'Batteries supply a constant current regardless of what is connected.', truth: 'Batteries supply a constant potential difference (voltage); current depends on the connected circuit resistance (I = V/R).' },
        { misconception: 'Electricity is "used up" as it travels through a resistor.', truth: 'Electric charge is conserved. Current entering a resistor equals current exiting; only electrical potential energy is transformed into heat/light.' },
      ],
      realWorldConnection: 'Household appliances (fans, heaters, bulbs) are wired in parallel so each receives full 230V mains voltage independently.',
    },
    explain: (state) => {
      const v = Number(state.voltage ?? 12)
      const r = Number(state.totalR ?? state.r1 ?? 20)
      const i = Number(state.current ?? (v / (r || 1)))
      const p = Number(state.power ?? (v * i))
      const burnt = Boolean(state.burnt)
      if (burnt) {
        return {
          headline: 'Resistor Burnt Out (Open Circuit)',
          detail: 'Extreme Joule heating (H = I²Rt) exceeded 320°C, causing the resistor to fuse open. Current has dropped to 0 A. Click "Replace Resistor" to restore the circuit.',
          mathHighlight: 'I = 0.000 A  (Open Circuit)',
        }
      }
      return {
        headline: `Current Flowing: ${i.toFixed(3)} A at ${v.toFixed(1)} V`,
        detail: `Supply voltage pushes charges through ${r.toFixed(1)} Ω total resistance. The bulb dissipates ${p.toFixed(2)} W of electrical power as light and heat.`,
        mathHighlight: `I = ${v.toFixed(1)} V ÷ ${r.toFixed(1)} Ω = ${i.toFixed(3)} A`,
      }
    },
  },

  'newtons-second-law': {
    presets: [
      {
        id: 'frictionless-accel',
        label: '🚀 Zero Friction Free Acceleration',
        description: 'Applied force acts purely to accelerate the mass with zero resistance.',
        badge: 'μ = 0 (Smooth)',
        state: { force: 25, mass: 5, friction: 0, velocity: 0, position: 0 },
      },
      {
        id: 'heavy-inertia',
        label: '🏋️ Heavy Mass (High Inertia)',
        description: 'A heavy 15 kg crate resists acceleration, demonstrating Newton\'s first/second laws.',
        badge: '15 kg Mass',
        state: { force: 30, mass: 15, friction: 0.1, velocity: 0, position: 0 },
      },
      {
        id: 'friction-balance',
        label: '⚖️ Static Equilibrium (F_push = f_friction)',
        description: 'Applied force is not strong enough to overcome static friction; net force is 0 N.',
        badge: 'F_net = 0 N',
        state: { force: 5, mass: 8, friction: 0.3, velocity: 0, position: 0 },
      },
    ],
    guide: {
      concept: "Newton's Second Law states that the rate of change of momentum of an object is proportional to the applied unbalanced force in the direction of force: F_net = m × a.",
      keyFormula: 'F_net = F_applied − f_friction  |  a = F_net / m',
      formulaExplanation: 'F_net = Net unbalanced force in Newtons (N), m = mass in kg, a = acceleration in m/s², f_friction = μ × m × g.',
      whatToObserve: [
        'When Applied Force > Friction, the block accelerates continuously towards the right.',
        'Doubling the mass halves acceleration for the same applied force (inversely proportional: a ∝ 1/m).',
        'Friction heats the track as kinetic energy is dissipated into thermal energy.',
      ],
      steps: [
        { title: 'Step 1: Set Force = 20 N, Mass = 4 kg, Friction = 0', action: 'Adjust sliders to 20 N push with zero friction and click Start.', outcome: 'Acceleration is exactly a = 20/4 = 5.00 m/s².' },
        { title: 'Step 2: Increase Mass to 8 kg', action: 'Double the mass to 8 kg and observe the new acceleration readout.', outcome: 'Acceleration drops to 2.50 m/s² (inertia doubles).' },
        { title: 'Step 3: Add Friction (μ = 0.2)', action: 'Increase friction slider to 0.2.', outcome: 'Friction opposes motion with f ≈ 15.7 N, reducing net force and acceleration.' },
      ],
      misconceptions: [
        { misconception: 'A continuous force is required to keep an object moving at constant speed.', truth: 'According to Newton\'s First Law, an object continues moving at constant velocity unless an external net force acts on it. In everyday life, friction is the opposing force.' },
        { misconception: 'Heavier objects always accelerate slower under gravity.', truth: 'In free fall, both gravitational force (F = mg) and inertia (m) scale proportionally, giving identical gravitational acceleration g = 9.8 m/s² for all masses.' },
      ],
      realWorldConnection: 'Vehicle braking distance, rocket staging thrust-to-weight ratio, and sports aerodynamics all rely directly on F = ma.',
    },
    explain: (state) => {
      const f = Number(state.force ?? 20)
      const m = Number(state.mass ?? 4)
      const fNet = Number(state.netForce ?? f)
      const a = Number(state.acceleration ?? (fNet / (m || 1)))
      const v = Number(state.velocity ?? 0)
      const pos = Number(state.position ?? 0)
      if (fNet <= 0.01 && f > 0) {
        return {
          headline: 'Static Friction Exceeds Applied Force',
          detail: `Your applied push of ${f} N is completely balanced by opposing static friction. Net force is 0 N, so the object remains at rest.`,
          mathHighlight: `F_net = ${f} N − ${f} N = 0.0 N  ⇒  a = 0.00 m/s²`,
        }
      }
      return {
        headline: `Accelerating at ${a.toFixed(2)} m/s² (v = ${v.toFixed(1)} m/s, d = ${pos.toFixed(1)} m)`,
        detail: `Net forward force of ${fNet.toFixed(1)} N acting on ${m.toFixed(1)} kg mass produces constant linear acceleration.`,
        mathHighlight: `a = F_net / m = ${fNet.toFixed(1)} N ÷ ${m.toFixed(1)} kg = ${a.toFixed(2)} m/s²`,
      }
    },
  },

  'sorting-visualizer': {
    presets: [
      {
        id: 'bubble-worst',
        label: '🔄 Bubble Sort Worst Case (Reversed Array)',
        description: 'Reversed array requires maximum comparisons and swaps for Bubble Sort: n(n-1)/2 work.',
        badge: 'O(n²) Worst Case',
        state: { algorithm: 'bubble', size: 14, arrangement: 'reversed', done: false, comparisons: 0, swaps: 0 },
      },
      {
        id: 'insertion-best',
        label: '⚡ Insertion Sort on Nearly Sorted Array',
        description: 'Insertion Sort only needs O(n) linear comparisons when elements are already mostly in order.',
        badge: 'O(n) Best Case',
        state: { algorithm: 'insertion', size: 16, arrangement: 'nearly', done: false, comparisons: 0, swaps: 0 },
      },
      {
        id: 'selection-comparison',
        label: '🎯 Selection Sort Minimum Search',
        description: 'Selection Sort searches for the smallest unsorted element and performs only 1 swap per pass.',
        badge: 'Min-Element Search',
        state: { algorithm: 'selection', size: 16, arrangement: 'random', done: false, comparisons: 0, swaps: 0 },
      },
    ],
    guide: {
      concept: 'Sorting algorithms arrange elements in ascending numerical order. Different algorithms use different comparison strategies, dramatically affecting time complexity (work required).',
      keyFormula: 'Bubble/Selection: O(n²) worst-case comparisons | Insertion: O(n) best-case, O(n²) worst-case',
      formulaExplanation: 'For n = 16 elements, an O(n²) algorithm performs up to 16 × 15 ÷ 2 = 120 comparisons.',
      whatToObserve: [
        'Bubble Sort bubbles the largest unsorted element to the right on each pass.',
        'Selection Sort scans the entire unsorted partition to find the minimum element, placing it at the front.',
        'Insertion Sort shifts sorted elements rightward to insert each new item in its proper slot.',
      ],
      steps: [
        { title: 'Step 1: Run Bubble Sort on Reversed Array', action: 'Choose Bubble Sort with "Reversed" starting list and press Start.', outcome: 'Count the large number of comparisons and swaps needed.' },
        { title: 'Step 2: Switch to Insertion Sort on Nearly Sorted', action: 'Select Insertion Sort with "Nearly sorted" list and run it.', outcome: 'Notice how rapidly it finishes with very few comparisons.' },
      ],
      misconceptions: [
        { misconception: 'All sorting algorithms take the same amount of time to sort the same data.', truth: 'Algorithms vary dramatically; Insertion Sort is nearly instantaneous on pre-sorted data, while Selection Sort always does n(n-1)/2 comparisons regardless of initial order.' },
      ],
      realWorldConnection: 'Database indexing, e-commerce price filters, leaderboard rankings, and search engines all rely on optimized sorting routines.',
    },
    explain: (state) => {
      const alg = String(state.algorithm ?? 'bubble')
      const comps = Number(state.comparisons ?? 0)
      const swaps = Number(state.swaps ?? 0)
      const done = Boolean(state.done)
      if (done) {
        return {
          headline: `Array Successfully Sorted in ${comps} Comparisons!`,
          detail: `Algorithm completed using ${swaps} swaps. All elements are now monotonically ascending from left to right.`,
          mathHighlight: `Total Work: ${comps} comparisons, ${swaps} swaps`,
        }
      }
      const names: Record<string, string> = {
        bubble: 'Bubble Sort: Comparing adjacent pairs and bubbling larger items right.',
        selection: 'Selection Sort: Scanning unsorted partition to locate smallest element.',
        insertion: 'Insertion Sort: Inserting current item into the growing sorted left partition.',
      }
      return {
        headline: `Running ${alg.toUpperCase()} Sort (${comps} comparisons, ${swaps} swaps)`,
        detail: names[alg] ?? 'Comparing elements...',
        mathHighlight: `Pass ${Number(state.i ?? 0) + 1} · Active elements highlighted in red`,
      }
    },
  },

  'search-visualizer': {
    presets: [
      {
        id: 'binary-fast',
        label: '⚡ Binary Search Target in Middle',
        description: 'Binary search finds the middle element in just 1 comparison: O(1) best case.',
        badge: 'O(log n) Speed',
        state: { algorithm: 'binary', size: 16, done: false, comparisons: 0, found: false },
      },
      {
        id: 'linear-worst',
        label: '🐢 Linear Search Worst Case (Last Item)',
        description: 'Linear search must inspect every single box one by one from left to right.',
        badge: 'O(n) Linear Scan',
        state: { algorithm: 'linear', size: 16, done: false, comparisons: 0, found: false },
      },
    ],
    guide: {
      concept: 'Searching is finding the position of a target key in a dataset. Linear Search scans sequentially, whereas Binary Search repeatedly divides a sorted search interval in half.',
      keyFormula: 'Linear: T(n) = O(n) comparisons | Binary: T(n) = O(log₂ n) comparisons',
      formulaExplanation: 'For n = 1,000,000 items, Linear Search takes up to 1,000,000 checks; Binary Search needs at most 20 checks!',
      whatToObserve: [
        'Binary search discards half of all remaining candidates with every single comparison.',
        'Binary search requires that elements be sorted in advance.',
      ],
      steps: [
        { title: 'Step 1: Search with Linear Search', action: 'Select Linear Search and set target near the right end.', outcome: 'Inspects each index sequentially until found.' },
        { title: 'Step 2: Search with Binary Search', action: 'Switch to Binary Search with the same target.', outcome: 'Finds the item in 3 to 4 comparisons by halving the search space.' },
      ],
      misconceptions: [
        { misconception: 'Binary search can be used on any random unsorted list.', truth: 'Binary search strictly requires pre-sorted data so it knows whether to search left or right of the midpoint.' },
      ],
      realWorldConnection: 'Dictionary word lookups, phonebook search, database B-tree queries, and git bisect bug finding all use binary search.',
    },
    explain: (state) => {
      const alg = String(state.algorithm ?? 'binary')
      const target = Number(state.target ?? 0)
      const comps = Number(state.comparisons ?? 0)
      const done = Boolean(state.done)
      const found = Boolean(state.found)
      if (done) {
        return {
          headline: found ? `Target ${target} Found in ${comps} Comparisons!` : `Target ${target} Not Present (${comps} checks)`,
          detail: alg === 'binary' ? `Binary search halved the search space at each step (O(log n)).` : `Linear search scanned elements sequentially (O(n)).`,
          mathHighlight: `${comps} comparisons completed`,
        }
      }
      return {
        headline: `Searching for ${target} using ${alg === 'binary' ? 'Binary' : 'Linear'} Search`,
        detail: alg === 'binary' ? `Inspecting midpoint between low and high indices.` : `Checking element at current sequential index.`,
        mathHighlight: `Comparisons so far: ${comps}`,
      }
    },
  },

  'states-of-matter': {
    presets: [
      {
        id: 'ice-melting',
        label: '🧊 Ice Melting at 0°C (Latent Heat of Fusion)',
        description: 'Observe the flat temperature plateau while ice absorbs latent heat to become water.',
        badge: '0°C Melting Point',
        state: { substance: 'water', temperature: -15, power: 60, meltProgress: 0, boilProgress: 0 },
      },
      {
        id: 'water-boiling',
        label: '💨 Water Boiling at 100°C (Latent Heat of Vaporization)',
        description: 'Temperature pauses firmly at 100°C while energy breaks all intermolecular hydrogen bonds.',
        badge: '100°C Boiling Point',
        state: { substance: 'water', temperature: 85, power: 80, meltProgress: 1, boilProgress: 0 },
      },
      {
        id: 'cooling-condensation',
        label: '❄️ Cooling & Condensation',
        description: 'Apply negative power to cool steam back into liquid water and solid ice.',
        badge: 'Cooling Curve',
        state: { substance: 'water', temperature: 110, power: -70, meltProgress: 1, boilProgress: 1 },
      },
    ],
    guide: {
      concept: 'Matter exists in solid, liquid, and gas phases. During a phase change, heat energy supplied is absorbed as latent heat to overcome intermolecular forces without increasing temperature.',
      keyFormula: 'Sensible Heat: Q = m × c × ΔT  |  Latent Heat: Q = m × L',
      formulaExplanation: 'c = Specific heat capacity (J/kg·°C), L = Latent heat of fusion/vaporization (J/kg), ΔT = Temperature change.',
      whatToObserve: [
        'Solid particles vibrate in fixed lattice positions.',
        'Liquid particles slide over each other and flow to the container bottom.',
        'Gas particles fly freely with high kinetic velocity and fill the entire volume.',
        'The heating curve is completely flat during melting and boiling.',
      ],
      steps: [
        { title: 'Step 1: Start at -20°C Ice', action: 'Set heater power to +60% and click Start.', outcome: 'Temperature climbs to 0°C, then halts while melting progress reaches 100%.' },
        { title: 'Step 2: Liquid Phase', action: 'Watch temperature climb smoothly from 0°C to 100°C.', outcome: 'Particles gain kinetic energy and move faster.' },
        { title: 'Step 3: Boiling Plateau', action: 'Observe the 100°C plateau as water converts to steam.', outcome: 'Gas particles bounce freely against the container walls.' },
      ],
      misconceptions: [
        { misconception: 'Heating a substance always causes its temperature to rise.', truth: 'During phase changes (melting/boiling), heat energy goes entirely into breaking intermolecular bonds (latent heat), keeping temperature constant.' },
      ],
      realWorldConnection: 'Sweating cools the human body via latent heat of evaporation; ice keeps beverages at 0°C until fully melted.',
    },
    explain: (state) => {
      const temp = Number(state.temperature ?? 0)
      const phase = String(state.phase ?? 'solid').toUpperCase()
      const melt = Number(state.meltProgress ?? 0)
      const boil = Number(state.boilProgress ?? 0)
      if (phase === 'MELTING') {
        return {
          headline: `Melting in Progress: ${(melt * 100).toFixed(0)}% Melted (Temp held at 0°C)`,
          detail: 'Thermal energy is being consumed as Latent Heat of Fusion to disrupt crystalline lattice bonds. Temperature will not rise until all solid has turned to liquid.',
          mathHighlight: 'Q = m × L_fusion  (ΔT = 0)',
        }
      }
      if (phase === 'BOILING') {
        return {
          headline: `Boiling in Progress: ${(boil * 100).toFixed(0)}% Vaporized (Temp held at 100°C)`,
          detail: 'Energy is breaking liquid intermolecular attractions into high-speed gas molecules. Temperature remains strictly at the boiling point.',
          mathHighlight: 'Q = m × L_vaporization  (ΔT = 0)',
        }
      }
      return {
        headline: `State: ${phase} at ${temp.toFixed(1)}°C (${(temp + 273).toFixed(0)} K)`,
        detail: `Kinetic energy of molecules corresponds to thermal temperature. Average particle speed scales with √T.`,
        mathHighlight: `T = ${temp.toFixed(1)} °C`,
      }
    },
  },

  'ray-optics': {
    presets: [
      {
        id: 'convex-real-inverted',
        label: '🔍 Convex Lens Real & Inverted Image',
        description: 'Object placed beyond focal point (u > f) produces a real, inverted image on the far side.',
        badge: 'Real Image (u > f)',
        state: { device: 'convex-lens', objectDistance: 25, focalLength: 10, objectHeight: 5, showRays: true },
      },
      {
        id: 'magnifying-glass',
        label: '🔎 Magnifying Glass Virtual Image',
        description: 'Object placed inside focal length (u < f) produces an enlarged, upright virtual image.',
        badge: 'Virtual & Enlarged (u < f)',
        state: { device: 'convex-lens', objectDistance: 6, focalLength: 12, objectHeight: 4, showRays: true },
      },
      {
        id: 'concave-mirror-focal',
        label: '🪞 Concave Mirror at 2F Center of Curvature',
        description: 'Object at 2F produces an image of the exact same size at 2F: magnification m = -1.0.',
        badge: 'Object at 2F (m = -1)',
        state: { device: 'concave-mirror', objectDistance: 24, focalLength: 12, objectHeight: 5, showRays: true },
      },
    ],
    guide: {
      concept: 'Light rays refract through lenses and reflect off mirrors according to Snell\'s Law and the Law of Reflection. Ray tracing diagrams predict image position, nature, and size.',
      keyFormula: 'Lens Formula: 1/f = 1/v − 1/u  |  Mirror Formula: 1/f = 1/v + 1/u  |  Magnification: m = v/u (lenses) or −v/u (mirrors)',
      formulaExplanation: 'f = Focal length, u = Object distance from optical center, v = Image distance, m = Magnification ratio (height_image / height_object).',
      whatToObserve: [
        'Ray 1 parallel to the principal axis passes through the principal focus F after refraction.',
        'Ray 2 passing through optical centre O emerges without deviation.',
        'When u < f for a convex lens, refracted rays diverge; extending them backward forms a virtual upright image.',
      ],
      steps: [
        { title: 'Step 1: Set Convex Lens with f = 12 cm', action: 'Set device to Convex lens and focal length to 12 cm.', outcome: 'Focal markers appear at F = 12 cm and 2F = 24 cm.' },
        { title: 'Step 2: Move Object to u = 30 cm', action: 'Slide object distance to 30 cm (beyond 2F).', outcome: 'Image forms between F and 2F, diminished and inverted (real image).' },
        { title: 'Step 3: Move Object Inside Focus (u = 6 cm)', action: 'Slide object distance to 6 cm (inside F).', outcome: 'Image becomes virtual, upright, and magnified behind the object.' },
      ],
      misconceptions: [
        { misconception: 'Virtual images can be caught on a screen.', truth: 'Virtual images are formed where diverging rays only appear to meet; they cannot be focused onto a physical screen, but can be seen with the human eye.' },
      ],
      realWorldConnection: 'Camera lenses, eyeglasses, astronomical telescopes, magnifying lenses, and vehicle rear-view mirrors.',
    },
    explain: (state) => {
      const dev = String(state.device ?? 'convex-lens')
      const u = Number(state.objectDistance ?? 25)
      const f = Number(state.focalLength ?? 12)
      const v = Number(state.imageDistance ?? 0)
      const m = Number(state.magnification ?? 0)
      const type = String(state.imageType ?? 'Real Image')
      return {
        headline: `Image Formed: ${type} at v = ${v.toFixed(1)} cm`,
        detail: `Object at u = ${u} cm in front of ${dev.replace('-', ' ')} with f = ${f} cm produces magnification m = ${m.toFixed(2)}.`,
        mathHighlight: `1/v = 1/f − 1/u  ⇒  v = ${v.toFixed(1)} cm,  m = ${m.toFixed(2)}`,
      }
    },
  },

  'cell-explorer': {
    presets: [
      {
        id: 'plant-cell-view',
        label: '🌿 Plant Cell (Cell Wall & Chloroplasts)',
        description: 'Explore rigid cellulose cell wall, green chloroplasts for photosynthesis, and central vacuole.',
        badge: 'Plant Ultrastructure',
        state: { cellType: 'plant', zoom: 1.2, selected: 'chloroplast', showLabels: true },
      },
      {
        id: 'animal-cell-view',
        label: '🧬 Animal Cell (Flexible Membrane & Lysosomes)',
        description: 'Explore flexible plasma membrane, lysosomes for waste digestion, and mitochondria.',
        badge: 'Animal Ultrastructure',
        state: { cellType: 'animal', zoom: 1.2, selected: 'mitochondria', showLabels: true },
      },
      {
        id: 'nucleus-dna',
        label: '👑 Nucleus (Genetic Control Center)',
        description: 'Zoom into the nucleus containing chromosomes, chromatin network, and nucleolus.',
        badge: 'Nucleus & DNA',
        state: { cellType: 'plant', zoom: 1.8, selected: 'nucleus', showLabels: true },
      },
    ],
    guide: {
      concept: 'The cell is the basic structural and functional unit of all living organisms. Plant and animal cells share core organelles (nucleus, mitochondria, cytoplasm) but differ in walls, plastids, and vacuoles.',
      keyFormula: 'Total Magnification = Objective Lens Magnification × Eyepiece Lens Magnification',
      formulaExplanation: 'Light microscope magnification typically ranges from 40× (low power) to 1000× (oil immersion).',
      whatToObserve: [
        'Mitochondria carry inner folded cristae for aerobic ATP synthesis.',
        'Plant cells have a thick outer cellulose cell wall that gives mechanical rigidity and prevents bursting.',
        'Chloroplasts contain chlorophyll pigments that trap sunlight for photosynthesis.',
        'Cytoplasmic streaming circulates nutrients throughout the cell.',
      ],
      steps: [
        { title: 'Step 1: Inspect Plant Cell', action: 'Select Plant Cell and tap on Chloroplast.', outcome: 'Identifies chloroplast as site of photosynthesis, unique to plant cells.' },
        { title: 'Step 2: Switch to Animal Cell', action: 'Click Animal Cell button.', outcome: 'Cell wall, chloroplast, and large vacuole disappear; cell boundary becomes flexible.' },
      ],
      misconceptions: [
        { misconception: 'Plant cells do not have mitochondria because they have chloroplasts.', truth: 'Plant cells have both chloroplasts (to make glucose from sunlight) and mitochondria (to break down glucose for cellular ATP energy).' },
      ],
      realWorldConnection: 'Understanding cell biology is the foundation of modern medicine, vaccine design, genetics, and biotechnology.',
    },
    explain: (state) => {
      const type = String(state.cellType ?? 'plant').toUpperCase()
      const sel = String(state.selected ?? 'nucleus')
      const job = String(state.selectedJob ?? 'Controls cell functions')
      return {
        headline: `${type} CELL: Observing ${sel.toUpperCase()}`,
        detail: job,
        mathHighlight: `Organelle: ${sel} · Found in ${type.toLowerCase()} cells`,
      }
    },
  },

  'photosynthesis': {
    presets: [
      {
        id: 'optimal-sunlight',
        label: '☀️ Optimal Sunlight & High CO2 (Max Rate)',
        description: 'High light intensity (80%) and CO2 saturation drive maximum glucose & O2 production.',
        badge: 'Peak Photosynthesis',
        state: { light: 85, co2: 75, temperature: 25, wavelength: 'white', stomataOpen: true },
      },
      {
        id: 'night-darkness',
        label: '🌙 Night / Zero Light (Stomata Closed)',
        description: 'In the dark, light-dependent photolysis halts completely; O2 rate drops to 0.',
        badge: 'Dark Reactions Only',
        state: { light: 0, co2: 50, temperature: 20, wavelength: 'white', stomataOpen: false },
      },
      {
        id: 'red-blue-action',
        label: '🔴 Red Light Chlorophyll Absorption Peak',
        description: 'Chlorophyll a and b strongly absorb red (~660 nm) and blue (~430 nm) wavelengths.',
        badge: 'Chlorophyll Action Spectrum',
        state: { light: 75, co2: 60, temperature: 25, wavelength: 'red', stomataOpen: true },
      },
    ],
    guide: {
      concept: 'Photosynthesis is the photochemical process by which green plants synthesize glucose from carbon dioxide and water in the presence of sunlight and chlorophyll, releasing oxygen as a byproduct.',
      keyFormula: '6 CO₂ + 6 H₂O + Light Energy  →  C₆H₁₂O₆ + 6 O₂',
      formulaExplanation: 'Carbon Dioxide + Water in presence of Chlorophyll & Photons yields Glucose carbohydrate + Oxygen gas.',
      whatToObserve: [
        'Oxygen bubbles emerge from stomata when light and CO2 are available.',
        'Photosynthesis rate follows Blackman\'s Law of Limiting Factors (light, CO2, temperature).',
        'Green light produces the lowest rate because chlorophyll reflects green wavelengths.',
      ],
      steps: [
        { title: 'Step 1: Increase Light Intensity', action: 'Drag Light slider from 10% to 90%.', outcome: 'Oxygen bubble rate and glucose output rise rapidly.' },
        { title: 'Step 2: Change Light Wavelength to Green', action: 'Select "Green" light wavelength.', outcome: 'Rate plummets because chlorophyll cannot effectively absorb green light.' },
      ],
      misconceptions: [
        { misconception: 'Plants only photosynthesize and do not respire.', truth: 'Plants photosynthesize in sunlight AND continuously respire day and night to produce ATP.' },
      ],
      realWorldConnection: 'Greenhouse crop cultivation uses supplemental red-blue LED lighting and CO2 enrichment to double harvest yields.',
    },
    explain: (state) => {
      const light = Number(state.light ?? 50)
      const co2 = Number(state.co2 ?? 50)
      const rate = Number(state.rate ?? ((light * co2) / 100))
      return {
        headline: `Photosynthesis Rate: ${rate.toFixed(1)}% of maximum`,
        detail: `Chloroplasts are converting photons, water, and CO2 into glucose (C6H12O6) and releasing oxygen bubbles at ${rate.toFixed(1)}% capacity.`,
        mathHighlight: `6 CO₂ + 6 H₂O + Photons  →  C₆H₁₂O₆ + 6 O₂`,
      }
    },
  },

  'ph-lab': {
    presets: [
      {
        id: 'strong-acid',
        label: '🍋 Strong Acid (HCl pH ≈ 1.0)',
        description: 'High hydronium ion [H₃O⁺] concentration turns universal indicator bright red.',
        badge: 'Strong Acid (pH 1)',
        state: { acidVol: 50, baseVol: 0, acidConc: 0.1, baseConc: 0.1, indicator: 'universal' },
      },
      {
        id: 'neutral-point',
        label: '💧 Neutral Equivalence Point (pH = 7.0)',
        description: 'Equal moles of H⁺ and OH⁻ neutralize to form water and salt: H⁺ + OH⁻ → H₂O.',
        badge: 'Neutral pH 7.0',
        state: { acidVol: 50, baseVol: 50, acidConc: 0.1, baseConc: 0.1, indicator: 'universal' },
      },
      {
        id: 'strong-base',
        label: '🧼 Strong Alkaline Base (NaOH pH ≈ 13.0)',
        description: 'Excess hydroxide [OH⁻] ions turn universal indicator deep violet-blue.',
        badge: 'Strong Base (pH 13)',
        state: { acidVol: 10, baseVol: 60, acidConc: 0.1, baseConc: 0.1, indicator: 'universal' },
      },
    ],
    guide: {
      concept: 'The pH scale (0 to 14) measures the logarithmic concentration of hydrogen ions [H⁺] in an aqueous solution. pH < 7 is acidic, pH = 7 is neutral, and pH > 7 is basic/alkaline.',
      keyFormula: 'pH = −log₁₀[H⁺]  |  pOH = −log₁₀[OH⁻]  |  pH + pOH = 14 (at 25°C)',
      formulaExplanation: 'Each 1 unit change on the pH scale represents a 10-fold change in hydrogen ion concentration.',
      whatToObserve: [
        'Universal indicator transitions through Red (pH 1-3), Orange/Yellow (pH 4-6), Green (pH 7), Blue (pH 8-10), and Violet (pH 11-14).',
        'Adding base to an acid titration curve shows a steep vertical pH jump at the equivalence point.',
      ],
      steps: [
        { title: 'Step 1: Start with Pure Acid', action: 'Set 50 mL acid with 0 mL base to observe red pH 1 solution.', outcome: 'Hydronium ions [H⁺] dominate the solution.' },
        { title: 'Step 2: Add Base Dropwise to 50 mL', action: 'Slowly increase base volume to 50 mL.', outcome: 'Color shifts to neutral green as neutralization reaches pH 7.0.' },
      ],
      misconceptions: [
        { misconception: 'A pH of 0 means there is no acid in the solution.', truth: 'A pH of 0 means 1.0 M [H⁺] concentration; strong concentrated acids can even have negative pH values.' },
      ],
      realWorldConnection: 'Human blood is tightly buffered at pH 7.35–7.45; soil pH governs crop fertilizer uptake.',
    },
    explain: (state) => {
      const ph = Number(state.ph ?? 7.0)
      const nature = ph < 6.8 ? 'Acidic' : ph > 7.2 ? 'Basic / Alkaline' : 'Neutral'
      return {
        headline: `Solution pH: ${ph.toFixed(2)} (${nature})`,
        detail: `Hydronium ion concentration [H⁺] = 10^(−${ph.toFixed(2)}) M. ${nature === 'Acidic' ? 'Contains excess H+ ions.' : nature === 'Basic / Alkaline' ? 'Contains excess OH- hydroxide ions.' : 'Equal balance of H+ and OH- ions.'}`,
        mathHighlight: `pH = −log₁₀[H⁺] = ${ph.toFixed(2)}`,
      }
    },
  },

  'kinematics-graphs': {
    presets: [
      {
        id: 'uniform-velocity',
        label: '🚗 Uniform Velocity (Zero Acceleration)',
        description: 'Car moves at constant 15 m/s. Flat v-t line and straight linear s-t slope.',
        badge: 'a = 0 m/s²',
        state: { u: 15, a: 0, s: 0, elapsed: 0, v: 15, skidMarks: [] },
      },
      {
        id: 'constant-accel',
        label: '🏎️ Uniform Positive Acceleration',
        description: 'Car accelerates from 5 m/s at a = +3.0 m/s². v-t graph slopes upward; s-t is parabolic.',
        badge: 'a = +3 m/s²',
        state: { u: 5, a: 3, s: 0, elapsed: 0, v: 5, skidMarks: [] },
      },
      {
        id: 'emergency-brake',
        label: '🛑 Emergency Braking (Negative Acceleration)',
        description: 'Car starts at 25 m/s and brakes hard at a = -4.0 m/s² until it comes to rest.',
        badge: 'a = −4 m/s² (Braking)',
        state: { u: 25, a: -4, s: 0, elapsed: 0, v: 25, skidMarks: [] },
      },
    ],
    guide: {
      concept: 'Kinematics describes motion without considering its causes. The three standard equations of motion relate displacement (s), initial velocity (u), final velocity (v), acceleration (a), and time (t).',
      keyFormula: '1) v = u + at  |  2) s = ut + ½at²  |  3) v² = u² + 2as',
      formulaExplanation: 'The slope of a displacement-time graph is velocity (ds/dt = v). The slope of a velocity-time graph is acceleration (dv/dt = a). The area under a v-t graph equals displacement (s).',
      whatToObserve: [
        'When acceleration is zero, the v-t graph is a horizontal flat line and the s-t graph is a straight diagonal line.',
        'When acceleration is constant positive, the v-t graph is a straight line sloping upward and the s-t graph curves upward parabolically.',
        'During braking (negative acceleration), brake lights illuminate and skid marks appear on the road.',
      ],
      steps: [
        { title: 'Step 1: Test Uniform Motion', action: 'Set u = 10 m/s and a = 0 m/s² and press Start.', outcome: 'Car covers equal distances in equal time intervals.' },
        { title: 'Step 2: Add Positive Acceleration', action: 'Set a = 2.5 m/s² and watch the velocity gauge climb.', outcome: 'Area under v-t graph grows quadratically according to s = ut + ½at².' },
      ],
      misconceptions: [
        { misconception: 'Zero velocity means zero acceleration.', truth: 'A ball thrown vertically upward has zero velocity at its peak, yet its acceleration is still 9.8 m/s² downward.' },
      ],
      realWorldConnection: 'Traffic speed cameras, automotive braking distance testing, and GPS trajectory calculation.',
    },
    explain: (state) => {
      const u = Number(state.u ?? 5)
      const a = Number(state.a ?? 2)
      const v = Number(state.v ?? 5)
      const s = Number(state.s ?? 0)
      const t = Number(state.elapsed ?? 0)
      return {
        headline: `Speed: ${v.toFixed(1)} m/s, Distance: ${s.toFixed(1)} m (t = ${t.toFixed(1)} s)`,
        detail: a === 0 ? `Moving at constant uniform velocity (a = 0 m/s²).` : a > 0 ? `Accelerating forward at +${a.toFixed(1)} m/s².` : `Braking / Decelerating at ${a.toFixed(1)} m/s².`,
        mathHighlight: `v = ${u} + (${a})(${t.toFixed(1)}) = ${v.toFixed(2)} m/s`,
      }
    },
  },

  'pendulum-shm': {
    presets: [
      {
        id: 'earth-gravity',
        label: '🌍 Earth Gravity (g = 9.8 m/s²)',
        description: 'Standard Simple Harmonic Motion with 1.0 m string length (Period T ≈ 2.0 s).',
        badge: 'Earth g = 9.8',
        state: { length: 1, angleDeg: 15, gravity: 9.8, damping: 0.05 },
      },
      {
        id: 'moon-gravity',
        label: '🌙 Moon Gravity (g = 1.6 m/s²)',
        description: 'Low lunar gravity results in a much slower oscillation period (T ≈ 5.0 s).',
        badge: 'Moon g = 1.6',
        state: { length: 1, angleDeg: 15, gravity: 1.6, damping: 0.02 },
      },
      {
        id: 'large-amplitude',
        label: '📐 High Initial Amplitude (45°)',
        description: 'Observe phase space velocity peaks and potential-kinetic energy exchange.',
        badge: 'θ₀ = 45°',
        state: { length: 1.2, angleDeg: 45, gravity: 9.8, damping: 0.05 },
      },
    ],
    guide: {
      concept: 'A simple pendulum consists of a point mass suspended from a frictionless pivot. For small angles (θ < 15°), the restoring force is proportional to displacement, exhibiting Simple Harmonic Motion (SHM).',
      keyFormula: 'Period: T = 2π √(L / g)  |  Frequency: f = 1 / T',
      formulaExplanation: 'L = Pendulum string length in meters, g = acceleration due to gravity (m/s²), T = time for one complete oscillation in seconds.',
      whatToObserve: [
        'Pendulum period depends ONLY on length L and gravity g, NOT on bob mass (isochronism).',
        'At maximum displacement (extremes), kinetic energy is 0 and potential energy is maximum.',
        'At the lowest point (mean position), velocity is maximum and potential energy is zero.',
      ],
      steps: [
        { title: 'Step 1: Set L = 1.0 m on Earth', action: 'Set length to 1.0 m with Earth gravity (9.8 m/s²).', outcome: 'Period reads T ≈ 2.01 seconds.' },
        { title: 'Step 2: Quadruple Length to 4.0 m', action: 'Increase length to observe period doubling (T ∝ √L).', outcome: 'Period doubles to T ≈ 4.01 seconds.' },
      ],
      misconceptions: [
        { misconception: 'A heavier pendulum bob swings faster than a lighter bob.', truth: 'Mass cancels out completely in the equation of motion; period is independent of bob mass.' },
      ],
      realWorldConnection: 'Grandfather clocks, seismometers for earthquake detection, and Foucault pendulums proving Earth\'s rotation.',
    },
    explain: (state) => {
      const l = Number(state.length ?? 1)
      const g = Number(state.gravity ?? 9.8)
      const period = 2 * Math.PI * Math.sqrt(l / g)
      const angle = Number(state.angleDeg ?? 15)
      return {
        headline: `Period T = ${period.toFixed(2)} s (f = ${(1 / period).toFixed(2)} Hz)`,
        detail: `Bob swinging with length ${l.toFixed(2)} m under g = ${g.toFixed(1)} m/s² at amplitude ${angle.toFixed(0)}°.`,
        mathHighlight: `T = 2π √(L/g) = 2π √(${l.toFixed(2)} / ${g.toFixed(1)}) = ${period.toFixed(2)} s`,
      }
    },
  },

  'coulomb-field': {
    presets: [
      {
        id: 'dipole-field',
        label: '⚡ Electric Dipole (+q and −q)',
        description: 'Opposite charges attract; electric field lines emerge from positive and terminate on negative.',
        badge: 'Dipole (+ / −)',
        state: { q1: 5, q2: -5, distance: 20 },
      },
      {
        id: 'like-repulsion',
        label: '💥 Like Charge Repulsion (+q and +q)',
        description: 'Identical positive charges repel; field lines diverge and create a central neutral point (E = 0).',
        badge: 'Repulsion (+ / +)',
        state: { q1: 5, q2: 5, distance: 20 },
      },
    ],
    guide: {
      concept: "Coulomb's Law states that the electrostatic force between two stationary point charges is directly proportional to the product of charges and inversely proportional to the square of distance: F = k × |q₁q₂| / r².",
      keyFormula: 'F = k × (|q₁ × q₂|) / r²  |  k = 1 / (4πε₀) ≈ 8.99 × 10⁹ N·m²/C²',
      formulaExplanation: 'q₁, q₂ = Electric charges in Coulombs (C), r = separation distance in meters, F = Electrostatic force in Newtons (N).',
      whatToObserve: [
        'Field vectors point radially outward from positive charges and radially inward toward negative charges.',
        'Halving distance quadruples force (Inverse Square Law: F ∝ 1/r²).',
      ],
      steps: [
        { title: 'Step 1: Set Dipole (+5 μC, -5 μC)', action: 'Configure one positive and one negative charge.', outcome: 'Attractive force pulls charges together; field lines connect them.' },
        { title: 'Step 2: Change Distance', action: 'Drag distance slider to observe inverse square drop in force.', outcome: 'Force drops rapidly as 1/r².' },
      ],
      misconceptions: [
        { misconception: 'Electric field lines can cross each other.', truth: 'Electric field lines never cross because the net electric field at any point in space has a unique direction.' },
      ],
      realWorldConnection: 'Laser printers, photocopiers, electrostatic precipitators, and atomic bond stability.',
    },
    explain: (state) => {
      const q1 = Number(state.q1 ?? 5)
      const q2 = Number(state.q2 ?? -5)
      const r = Number(state.distance ?? 20)
      const attr = (q1 * q2) < 0
      return {
        headline: `Electrostatic Force: ${attr ? 'ATTRACTIVE' : 'REPULSIVE'} (${Math.abs(q1)} μC & ${Math.abs(q2)} μC)`,
        detail: `Charges separated by ${r} cm obey Coulomb's inverse-square law. Field lines ${attr ? 'connect opposite charges' : 'repel each other'}.`,
        mathHighlight: `F ∝ |q₁ q₂| / r²`,
      }
    },
  },

  'heat-transfer': {
    presets: [
      {
        id: 'copper-conduction',
        label: '🔴 High Thermal Conduction (Copper Metal)',
        description: 'Copper has high thermal conductivity k = 385 W/m·K, rapidly conducting heat along the rod.',
        badge: 'High Conduction (Copper)',
        state: { material: 'copper', sourceTemp: 100, rodLength: 20 },
      },
      {
        id: 'insulator-glass',
        label: '🛡️ Thermal Insulator (Glass / Wood)',
        description: 'Low conductivity k = 0.8 W/m·K restricts heat flow, maintaining a sharp thermal gradient.',
        badge: 'Insulator',
        state: { material: 'glass', sourceTemp: 100, rodLength: 20 },
      },
    ],
    guide: {
      concept: 'Heat transfers through conduction (direct molecular collisions), convection (bulk fluid circulation), and thermal radiation (electromagnetic infrared waves).',
      keyFormula: "Fourier's Law of Conduction: Q/t = k × A × (T_hot − T_cold) / L",
      formulaExplanation: 'k = Thermal conductivity (W/m·K), A = Cross-sectional area (m²), L = Length of rod (m), ΔT = Temperature difference.',
      whatToObserve: [
        'Metals conduct heat rapidly via free conduction electrons.',
        'Thermal gradient forms linearly along the length of a uniform conducting bar.',
      ],
      steps: [
        { title: 'Step 1: Test Copper Rod', action: 'Select Copper and watch heat propagate across the bar.', outcome: 'Temperature rises rapidly from hot end to cool end.' },
        { title: 'Step 2: Switch to Insulator', action: 'Select Glass or Wood with the same 100°C source.', outcome: 'Heat travels extremely slowly, proving insulation properties.' },
      ],
      misconceptions: [
        { misconception: 'Metals are naturally cold objects.', truth: 'Metals feel cold because their high thermal conductivity draws heat away from your hand faster than insulators.' },
      ],
      realWorldConnection: 'Cooking utensils with copper bottoms and wooden handles; double-pane window thermal insulation.',
    },
    explain: (state) => {
      const mat = String(state.material ?? 'copper')
      const tHot = Number(state.sourceTemp ?? 100)
      return {
        headline: `Conduction along ${mat.toUpperCase()} bar from ${tHot}°C source`,
        detail: `Heat energy transfers through molecular vibration and electron collisions according to Fourier's Conduction Law.`,
        mathHighlight: `Q/t = k × A × (ΔT / L)`,
      }
    },
  },

  'pressure': {
    presets: [
      {
        id: 'boyles-law',
        label: '🎈 Boyle\'s Law (P ∝ 1/V at Constant T)',
        description: 'Compressing gas into half the volume doubles particle collision frequency and pressure.',
        badge: 'P₁V₁ = P₂V₂',
        state: { volume: 50, temperature: 300, moles: 1 },
      },
      {
        id: 'gay-lussac',
        label: '🔥 Pressure-Temperature Law (P ∝ T at Constant V)',
        description: 'Heating gas inside a rigid container increases molecular speeds, driving up pressure.',
        badge: 'P ∝ T',
        state: { volume: 50, temperature: 500, moles: 1 },
      },
    ],
    guide: {
      concept: 'Pressure is force exerted per unit area by gas particle collisions: P = F / A. Ideal gases obey the Ideal Gas Law: P × V = n × R × T.',
      keyFormula: 'P × V = n × R × T  |  P = F / A',
      formulaExplanation: 'P = Pressure (Pascals / atm), V = Volume (L), n = Moles of gas, R = Gas constant (8.314 J/mol·K), T = Absolute temperature (Kelvin).',
      whatToObserve: [
        'Shrinking container volume forces particles closer together, increasing wall collisions.',
        'Raising temperature makes particles move faster with higher kinetic momentum.',
      ],
      steps: [
        { title: 'Step 1: Reduce Volume to Half', action: 'Drag Volume slider from 100 L to 50 L.', outcome: 'Pressure gauge doubles (Boyle\'s Law: P₁V₁ = P₂V₂).' },
        { title: 'Step 2: Heat Container', action: 'Increase temperature from 300 K to 600 K.', outcome: 'Pressure doubles again as kinetic energy doubles.' },
      ],
      misconceptions: [
        { misconception: 'Gas particles push each other outward by static repulsion.', truth: 'Gas pressure arises solely from the impulse of millions of rapid elastic collisions against container walls.' },
      ],
      realWorldConnection: 'Car tyre pressure increases after long highway driving; pressure cookers raise water boiling temperature to cook food faster.',
    },
    explain: (state) => {
      const v = Number(state.volume ?? 50)
      const t = Number(state.temperature ?? 300)
      const p = Number(state.pressure ?? ((t / v) * 0.0821))
      return {
        headline: `Gas Pressure: ${p.toFixed(2)} atm at V = ${v} L, T = ${t} K`,
        detail: `Gas particles in container collide with walls to generate pressure according to PV = nRT.`,
        mathHighlight: `P = (nRT) / V = ${p.toFixed(2)} atm`,
      }
    },
  },

  'reaction-lab': {
    presets: [
      {
        id: 'exothermic-fast',
        label: '🔥 High-Temp Exothermic Reaction',
        description: 'Elevated temperature (50°C) with catalyst speeds up collisions and overcomes activation energy.',
        badge: 'High Rate (Catalyzed)',
        state: { temp: 50, catalyst: true, concA: 1.0, concB: 1.0 },
      },
      {
        id: 'cold-slow',
        label: '❄️ Cold Slow Reaction (Low Temp)',
        description: 'At 10°C, fewer molecules possess kinetic energy exceeding the activation energy threshold.',
        badge: 'Low Collision Rate',
        state: { temp: 10, catalyst: false, concA: 0.5, concB: 0.5 },
      },
    ],
    guide: {
      concept: 'Chemical reaction rates depend on collision frequency and effective collisions possessing energy greater than the activation energy (Ea) (Arrhenius collision theory).',
      keyFormula: 'Rate = k × [A]^m [B]^n  |  Arrhenius: k = A × e^(−Ea / RT)',
      formulaExplanation: 'k = Rate constant, Ea = Activation energy, R = Universal gas constant, T = Absolute temperature in Kelvin.',
      whatToObserve: [
        'Higher concentration increases collision frequency.',
        'Higher temperature exponentially increases the fraction of molecules with E ≥ Ea.',
        'Catalysts provide an alternate pathway with lower activation energy.',
      ],
      steps: [
        { title: 'Step 1: Test Baseline Reaction', action: 'Set conc = 1.0 M at 25°C without catalyst.', outcome: 'Reaction proceeds at moderate speed towards equilibrium.' },
        { title: 'Step 2: Add Catalyst', action: 'Toggle Catalyst ON.', outcome: 'Activation energy barrier drops, speeding up product formation.' },
      ],
      misconceptions: [
        { misconception: 'Catalysts are consumed during chemical reactions.', truth: 'Catalysts participate in intermediate steps but are regenerated unchanged at the end of the reaction.' },
      ],
      realWorldConnection: 'Automotive catalytic converters in exhaust systems convert toxic CO and NOx into harmless CO2 and N2.',
    },
    explain: (state) => {
      const temp = Number(state.temp ?? 25)
      const cat = Boolean(state.catalyst)
      return {
        headline: `Reaction Proceeding at ${temp}°C (${cat ? 'Catalyzed' : 'Uncatalyzed'})`,
        detail: `Reactant collisions produce product molecules. ${cat ? 'Catalyst lowers activation energy barrier Ea.' : 'Rate governed by thermal Maxwell-Boltzmann distribution.'}`,
        mathHighlight: `Rate = k[A][B]  |  k = A·e^(−Ea/RT)`,
      }
    },
  },
}

/** Fallback helper to provide complete guidance for any simulation ID */
export function getSimulationGuidance(simId: string, _state?: SimState): SimulationGuidance {
  if (GUIDANCE_MAP[simId]) {
    return GUIDANCE_MAP[simId]
  }

  // Generic fallback with intelligent inference
  return {
    presets: [
      {
        id: 'default-preset-1',
        label: '🧪 Standard Exploration Mode',
        description: 'Standard baseline parameter values for exploring this concept.',
        badge: 'Baseline Setup',
        state: {},
      },
      {
        id: 'default-preset-2',
        label: '⚡ Maximum Range / High Value',
        description: 'Explore behavior under elevated parameter boundaries.',
        badge: 'High Value',
        state: {},
      },
    ],
    guide: {
      concept: `Explore the core scientific principles of ${simId.replace(/-/g, ' ')} through interactive direct parameter manipulation.`,
      keyFormula: 'Observe how adjusting input variables directly changes output readouts and graph curves.',
      formulaExplanation: 'Inputs = variables you control; Derived = calculated physical/mathematical quantities; State = time-dependent evolution.',
      whatToObserve: [
        'Watch how changes in control sliders dynamically transform the canvas visualization.',
        'Record experimental observations in the Data Logger to plot best-fit trendlines.',
      ],
      steps: [
        { title: 'Step 1: Set Initial Values', action: 'Adjust the sliders in the control panel to your desired starting conditions.', outcome: 'Visual stage updates immediately.' },
        { title: 'Step 2: Run & Observe', action: 'Press Start (or adjust controls) to observe the live physical response.', outcome: 'Readouts compute the scientific equations.' },
      ],
      misconceptions: [
        { misconception: 'Scientific formulas are abstract memorization.', truth: 'Formulas describe real physical relationships between measurable quantities.' },
      ],
      realWorldConnection: 'Used across engineering, research laboratories, and industrial technology.',
    },
    explain: (_st) => ({
      headline: `Active Simulation: ${simId.replace(/-/g, ' ').toUpperCase()}`,
      detail: 'Adjust parameters on the right to observe dynamic changes in real time.',
      mathHighlight: 'All readouts and graph plots update live.',
    }),
  }
}
