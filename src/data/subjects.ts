import type { Subject } from './types'

/**
 * Subjects supported by the platform. Which subjects appear for a given class
 * is derived from the topics that exist — nothing here is hard-coded per class.
 */
export const subjects: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    tagline: 'How things move',
    description: 'Push, pull, speed, heat, current and charge: rules that everything in the universe follows.',
    icon: 'atom',
    accent: 'var(--subj-physics)',
    accent2: 'var(--subj-physics-2)',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    tagline: 'What things are made of',
    description: 'Mix, heat, react. Watch particles rearrange themselves into brand-new substances.',
    icon: 'flask',
    accent: 'var(--subj-chemistry)',
    accent2: 'var(--subj-chemistry-2)',
  },
  {
    id: 'biology',
    name: 'Biology',
    tagline: 'How life works',
    description: 'Cells, leaves and living systems. Zoom in and change the environment to see what happens.',
    icon: 'leaf',
    accent: 'var(--subj-biology)',
    accent2: 'var(--subj-biology-2)',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    tagline: 'The language of patterns',
    description: 'Angles, graphs, triangles and chance. Drag the numbers and watch the maths respond.',
    icon: 'compass',
    accent: 'var(--subj-mathematics)',
    accent2: 'var(--subj-mathematics-2)',
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    tagline: 'How machines think',
    description: 'Step through algorithms one comparison at a time and see why some are faster than others.',
    icon: 'code',
    accent: 'var(--subj-cs)',
    accent2: 'var(--subj-cs-2)',
  },
]
