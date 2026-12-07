import type { ClassLevel } from './types'

/**
 * Classes 6 → 12. Adding a class is a matter of adding a row here and some
 * topics; no UI change is required.
 */
export const classes: ClassLevel[] = [
  {
    id: 'class-6',
    grade: 6,
    title: 'Class 6',
    description: 'First steps into science: measuring, observing and spotting patterns around you.',
    stage: 'Middle school',
    accent: '#0ea5e9',
    accent2: '#38bdf8',
  },
  {
    id: 'class-7',
    grade: 7,
    title: 'Class 7',
    description: 'Heat, light and shapes. Building the habits of a careful experimenter.',
    stage: 'Middle school',
    accent: '#0d9488',
    accent2: '#2dd4bf',
  },
  {
    id: 'class-8',
    grade: 8,
    title: 'Class 8',
    description: 'Forces, pressure and chemical change, where everyday life meets science.',
    stage: 'Middle school',
    accent: '#7c3aed',
    accent2: '#a78bfa',
  },
  {
    id: 'class-9',
    grade: 9,
    title: 'Class 9',
    description: 'Motion, matter and graphs. Science starts to be written with numbers.',
    stage: 'Secondary',
    accent: '#e11d48',
    accent2: '#fb7185',
  },
  {
    id: 'class-10',
    grade: 10,
    title: 'Class 10',
    description: 'Electricity and reactions: board-exam ideas you can actually play with.',
    stage: 'Secondary',
    accent: '#ea580c',
    accent2: '#fbbf24',
  },
  {
    id: 'class-11',
    grade: 11,
    title: 'Class 11',
    description: 'Newton, vectors and trigonometry: the real toolkit of physics and maths.',
    stage: 'Senior secondary',
    accent: '#2563eb',
    accent2: '#22d3ee',
  },
  {
    id: 'class-12',
    grade: 12,
    title: 'Class 12',
    description: 'Fields, charges and probability: abstract ideas made visible.',
    stage: 'Senior secondary',
    accent: '#4f46e5',
    accent2: '#818cf8',
  },
]
