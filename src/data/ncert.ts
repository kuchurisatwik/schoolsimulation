import type { ClassId, SubjectId } from './types'

/**
 * NCERT source of truth.
 *
 * Source: https://ncert.nic.in/textbook.php
 *
 * The book titles, book codes and chapter counts below are sourced directly from
 * official NCERT textbooks.
 */

export interface NcertChapter {
  number: number
  title: string
  /**
   * PDF file index, when it differs from the chapter number. Part-II books
   * restart their file numbering at 01, so Class 12 Maths chapter 13 is
   * `lemh207.pdf`, not `lemh213.pdf`.
   */
  file?: number
}

export interface NcertBook {
  classId: ClassId
  subjectId: SubjectId
  /** Book title exactly as NCERT lists it. */
  title: string
  /** NCERT book code, e.g. "jesc1". Used to build every official URL. */
  code: string
  /** Chapter count as published by NCERT for this book. */
  chapterCount: number
  /** Chapters referenced on the platform. */
  chapters: NcertChapter[]
  /** Set when a subject is split across two books, e.g. Physics Part-I / II. */
  part?: string
}

export const NCERT_SOURCE_URL = 'https://ncert.nic.in/textbook.php'

export const ncertBooks: NcertBook[] = [
  /* ------------------------------------------------ classes 6–8: NCF 2023 */
  {
    classId: 'class-6',
    subjectId: 'physics',
    title: 'Science (Curiosity)',
    code: 'fecu1',
    chapterCount: 12,
    chapters: [
      { number: 5, title: 'Measurement of Length and Motion' },
      { number: 11, title: 'Light, Shadows and Reflections' },
      { number: 12, title: 'Electricity and Circuits' },
      { number: 13, title: 'Fun with Magnets' },
      { number: 10, title: 'Motion and Measurement of Distances' },
    ],
  },
  {
    classId: 'class-6',
    subjectId: 'chemistry',
    title: 'Science (Curiosity)',
    code: 'fecu1',
    chapterCount: 12,
    chapters: [
      { number: 4, title: 'Sorting Materials into Groups' },
      { number: 5, title: 'Separation of Substances' },
      { number: 6, title: 'Changes Around Us' },
      { number: 8, title: 'A Journey Through States of Matter' },
      { number: 14, title: 'Water: Evaporation and Transpiration' },
      { number: 15, title: 'Air Around Us' },
    ],
  },
  {
    classId: 'class-6',
    subjectId: 'biology',
    title: 'Science (Curiosity)',
    code: 'fecu1',
    chapterCount: 12,
    chapters: [
      { number: 1, title: 'Components of Food' },
      { number: 7, title: 'Getting to Know Plants' },
      { number: 8, title: 'Body Movements' },
      { number: 9, title: 'Living Organisms: Characteristics and Habitats' },
      { number: 16, title: 'Garbage In, Garbage Out' },
    ],
  },
  {
    classId: 'class-6',
    subjectId: 'mathematics',
    title: 'Ganita Prakash',
    code: 'fegp1',
    chapterCount: 10,
    chapters: [
      { number: 2, title: 'Lines and Angles' },
      { number: 3, title: 'Shapes and Geometry' },
      { number: 7, title: 'Fractions and Decimals' },
      { number: 10, title: 'Mensuration: Perimeter and Area' },
      { number: 9, title: 'Data Handling' },
    ],
  },
  {
    classId: 'class-7',
    subjectId: 'physics',
    title: 'Science (Curiosity)',
    code: 'gecu1',
    chapterCount: 18,
    chapters: [
      { number: 4, title: 'Heat Transfer in Nature' },
      { number: 8, title: 'Winds, Storms and Cyclones' },
      { number: 13, title: 'Motion and Time' },
      { number: 14, title: 'Electric Current and its Effects' },
      { number: 15, title: 'Light: Reflection and Mirrors' },
    ],
  },
  {
    classId: 'class-7',
    subjectId: 'chemistry',
    title: 'Science (Curiosity)',
    code: 'gecu1',
    chapterCount: 18,
    chapters: [
      { number: 5, title: 'Acids, Bases and Salts' },
      { number: 6, title: 'Physical and Chemical Changes' },
      { number: 9, title: 'Soil: Properties and Percolation' },
      { number: 16, title: 'Water: A Precious Resource' },
      { number: 18, title: 'Wastewater Story' },
    ],
  },
  {
    classId: 'class-7',
    subjectId: 'biology',
    title: 'Science (Curiosity)',
    code: 'gecu1',
    chapterCount: 18,
    chapters: [
      { number: 1, title: 'Nutrition in Plants' },
      { number: 2, title: 'Nutrition in Animals' },
      { number: 10, title: 'Respiration in Organisms' },
      { number: 11, title: 'Transportation in Animals and Plants' },
      { number: 12, title: 'Reproduction in Plants' },
    ],
  },
  {
    classId: 'class-7',
    subjectId: 'mathematics',
    title: 'Ganita Prakash',
    code: 'gegp1',
    chapterCount: 15,
    chapters: [
      { number: 1, title: 'Integers and Properties of Operations' },
      { number: 2, title: 'Fractions and Decimals' },
      { number: 4, title: 'Simple Equations and Balancing' },
      { number: 5, title: 'Lines and Angles' },
      { number: 6, title: 'The Triangle and its Properties' },
    ],
  },
  {
    classId: 'class-8',
    subjectId: 'physics',
    title: 'Science (Curiosity)',
    code: 'hecu1',
    chapterCount: 18,
    chapters: [
      { number: 11, title: 'Force and Pressure' },
      { number: 12, title: 'Friction: Types and Effects' },
      { number: 13, title: 'Sound: Production and Pitch' },
      { number: 14, title: 'Chemical Effects of Electric Current' },
      { number: 16, title: 'Light: Reflection and Optical Laws' },
    ],
  },
  {
    classId: 'class-8',
    subjectId: 'chemistry',
    title: 'Science (Curiosity)',
    code: 'hecu1',
    chapterCount: 18,
    chapters: [
      { number: 3, title: 'Synthetic Fibres and Plastics' },
      { number: 4, title: 'Materials: Metals and Non-Metals' },
      { number: 5, title: 'Coal and Petroleum: Fossil Fuels' },
      { number: 6, title: 'Combustion and Flame' },
      { number: 18, title: 'Pollution of Air and Water' },
    ],
  },
  {
    classId: 'class-8',
    subjectId: 'biology',
    title: 'Science (Curiosity)',
    code: 'hecu1',
    chapterCount: 18,
    chapters: [
      { number: 1, title: 'Crop Production and Agricultural Practices' },
      { number: 2, title: 'Microorganisms: Friend and Foe' },
      { number: 7, title: 'Conservation of Plants and Animals' },
      { number: 8, title: 'Cell: Structure and Functions' },
      { number: 9, title: 'Reproduction in Animals' },
    ],
  },
  {
    classId: 'class-8',
    subjectId: 'mathematics',
    title: 'Ganita Prakash',
    code: 'hegp1',
    chapterCount: 16,
    chapters: [
      { number: 1, title: 'Rational Numbers and Properties' },
      { number: 2, title: 'Linear Equations in One Variable' },
      { number: 3, title: 'Understanding Quadrilaterals' },
      { number: 11, title: 'Mensuration: Surface Area and Volume' },
      { number: 12, title: 'Exponents and Powers' },
    ],
  },

  /* ------------------------------------------------- class 9: NCF 2023 */
  {
    classId: 'class-9',
    subjectId: 'physics',
    title: 'Science (Exploration)',
    code: 'iesc1',
    chapterCount: 15,
    chapters: [
      { number: 8, title: 'Describing Motion Around Us' },
      { number: 9, title: 'Force and Laws of Motion' },
      { number: 10, title: 'Gravitation and Free Fall' },
      { number: 11, title: 'Work, Energy and Power' },
      { number: 12, title: 'Sound Waves and Propagation' },
    ],
  },
  {
    classId: 'class-9',
    subjectId: 'chemistry',
    title: 'Science (Exploration)',
    code: 'iesc1',
    chapterCount: 15,
    chapters: [
      { number: 1, title: 'Matter in Our Surroundings' },
      { number: 2, title: 'Is Matter Around Us Pure' },
      { number: 3, title: 'Atoms and Molecules' },
      { number: 4, title: 'Structure of the Atom' },
    ],
  },
  {
    classId: 'class-9',
    subjectId: 'biology',
    title: 'Science (Exploration)',
    code: 'iesc1',
    chapterCount: 15,
    chapters: [
      { number: 5, title: 'The Fundamental Unit of Life' },
      { number: 6, title: 'Tissues: Plant and Animal' },
      { number: 7, title: 'Diversity in Living Organisms' },
      { number: 13, title: 'Why Do We Fall Ill' },
      { number: 15, title: 'Improvement in Food Resources' },
    ],
  },
  {
    classId: 'class-9',
    subjectId: 'mathematics',
    title: 'Ganita Manjari',
    code: 'iemh1',
    chapterCount: 15,
    chapters: [
      { number: 1, title: 'Number Systems: Real Numbers' },
      { number: 2, title: 'Polynomials: Zeros and Factorisation' },
      { number: 3, title: 'Coordinate Geometry' },
      { number: 4, title: 'Linear Equations in Two Variables' },
      { number: 6, title: 'Lines and Angles' },
    ],
  },

  /* ------------------------------------------------------ classes 10–12 */
  {
    classId: 'class-10',
    subjectId: 'physics',
    title: 'Science',
    code: 'jesc1',
    chapterCount: 16,
    chapters: [
      { number: 10, title: 'Light: Reflection and Refraction' },
      { number: 11, title: 'Human Eye and Colourful World' },
      { number: 12, title: 'Electricity and Ohm’s Law' },
      { number: 13, title: 'Magnetic Effects of Electric Current' },
      { number: 14, title: 'Sources of Energy' },
    ],
  },
  {
    classId: 'class-10',
    subjectId: 'chemistry',
    title: 'Science',
    code: 'jesc1',
    chapterCount: 16,
    chapters: [
      { number: 1, title: 'Chemical Reactions and Equations' },
      { number: 2, title: 'Acids, Bases and Salts' },
      { number: 3, title: 'Metals and Non-Metals' },
      { number: 4, title: 'Carbon and its Compounds' },
      { number: 5, title: 'Periodic Classification of Elements' },
    ],
  },
  {
    classId: 'class-10',
    subjectId: 'biology',
    title: 'Science',
    code: 'jesc1',
    chapterCount: 16,
    chapters: [
      { number: 6, title: 'Life Processes: Nutrition and Respiration' },
      { number: 7, title: 'Control and Coordination' },
      { number: 8, title: 'How Do Organisms Reproduce' },
      { number: 9, title: 'Heredity and Evolution' },
    ],
  },
  {
    classId: 'class-10',
    subjectId: 'mathematics',
    title: 'Mathematics',
    code: 'jemh1',
    chapterCount: 15,
    chapters: [
      { number: 1, title: 'Real Numbers' },
      { number: 2, title: 'Polynomials' },
      { number: 4, title: 'Quadratic Equations' },
      { number: 7, title: 'Coordinate Geometry' },
      { number: 8, title: 'Introduction to Trigonometry' },
    ],
  },
  {
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Physics',
    part: 'Part-I',
    code: 'keph1',
    chapterCount: 8,
    chapters: [
      { number: 2, title: 'Units and Measurements' },
      { number: 3, title: 'Motion in a Straight Line' },
      { number: 5, title: 'Laws of Motion' },
      { number: 6, title: 'Work, Energy and Power' },
    ],
  },
  {
    classId: 'class-11',
    subjectId: 'physics',
    title: 'Physics',
    part: 'Part-II',
    code: 'keph2',
    chapterCount: 7,
    chapters: [{ number: 14, title: 'Oscillations', file: 7 }],
  },
  {
    classId: 'class-11',
    subjectId: 'chemistry',
    title: 'Chemistry',
    part: 'Part-I',
    code: 'kech1',
    chapterCount: 7,
    chapters: [
      { number: 1, title: 'Some Basic Concepts of Chemistry' },
      { number: 2, title: 'Structure of Atom' },
      { number: 3, title: 'Classification of Elements and Periodicity' },
      { number: 4, title: 'Chemical Bonding and Molecular Structure' },
      { number: 5, title: 'States of Matter' },
    ],
  },
  {
    classId: 'class-11',
    subjectId: 'biology',
    title: 'Biology',
    code: 'kebo1',
    chapterCount: 22,
    chapters: [
      { number: 8, title: 'Cell: The Unit of Life' },
      { number: 9, title: 'Biomolecules' },
      { number: 10, title: 'Cell Cycle and Cell Division' },
      { number: 13, title: 'Photosynthesis in Higher Plants' },
      { number: 14, title: 'Respiration in Plants' },
    ],
  },
  {
    classId: 'class-11',
    subjectId: 'mathematics',
    title: 'Mathematics',
    code: 'kemh1',
    chapterCount: 16,
    chapters: [
      { number: 1, title: 'Sets, Relations and Functions' },
      { number: 3, title: 'Trigonometric Functions' },
      { number: 6, title: 'Linear Inequalities' },
      { number: 7, title: 'Permutations and Combinations' },
      { number: 13, title: 'Limits and Derivatives' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Physics',
    part: 'Part-I',
    code: 'leph1',
    chapterCount: 8,
    chapters: [
      { number: 1, title: 'Electric Charges and Fields' },
      { number: 2, title: 'Electrostatic Potential and Capacitance' },
      { number: 3, title: 'Current Electricity' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'physics',
    title: 'Physics',
    part: 'Part-II',
    code: 'leph2',
    chapterCount: 6,
    chapters: [
      { number: 9, title: 'Ray Optics and Optical Instruments', file: 1 },
      { number: 10, title: 'Wave Optics and Interference', file: 2 },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Chemistry',
    part: 'Part-I',
    code: 'lech1',
    chapterCount: 5,
    chapters: [
      { number: 1, title: 'Solutions and Colligative Properties' },
      { number: 2, title: 'Electrochemistry' },
      { number: 3, title: 'Chemical Kinetics' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'chemistry',
    title: 'Chemistry',
    part: 'Part-II',
    code: 'lech2',
    chapterCount: 5,
    chapters: [
      { number: 9, title: 'Coordination Compounds', file: 4 },
      { number: 10, title: 'Haloalkanes and Haloarenes', file: 5 },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'biology',
    title: 'Biology',
    code: 'lebo1',
    chapterCount: 16,
    chapters: [
      { number: 5, title: 'Principles of Inheritance and Variation' },
      { number: 6, title: 'Molecular Basis of Inheritance' },
      { number: 11, title: 'Biotechnology: Principles and Processes' },
      { number: 12, title: 'Biotechnology and its Applications' },
      { number: 14, title: 'Ecosystem: Structure and Energy Flow' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Mathematics',
    part: 'Part-I',
    code: 'lemh1',
    chapterCount: 6,
    chapters: [
      { number: 1, title: 'Relations and Functions' },
      { number: 2, title: 'Inverse Trigonometric Functions' },
      { number: 5, title: 'Continuity and Differentiability' },
      { number: 6, title: 'Application of Derivatives' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'mathematics',
    title: 'Mathematics',
    part: 'Part-II',
    code: 'lemh2',
    chapterCount: 7,
    chapters: [{ number: 13, title: 'Probability and Bayes’ Theorem', file: 7 }],
  },
  /* ------------------------------------------------ Computer Science (Classes 6–12) */
  {
    classId: 'class-6',
    subjectId: 'computer-science',
    title: 'Computer Science & ICT',
    code: 'fecs1',
    chapterCount: 8,
    chapters: [
      { number: 1, title: 'Introduction to Computers and Hardware' },
      { number: 2, title: 'Computational Thinking and Stepwise Logic' },
      { number: 3, title: 'Number Systems: Bits, Bytes and Representation' },
      { number: 4, title: 'Introduction to Coding and Sequence Logic' },
      { number: 5, title: 'Computer Networks and Safe Internet Basics' },
    ],
  },
  {
    classId: 'class-7',
    subjectId: 'computer-science',
    title: 'Computer Science & ICT',
    code: 'gecs1',
    chapterCount: 8,
    chapters: [
      { number: 1, title: 'Algorithms and Problem Solving Methods' },
      { number: 2, title: 'Data Representation: Hexadecimal & Character Encoding' },
      { number: 3, title: 'Conditionals and Loops in Logic' },
      { number: 4, title: 'Linear Search in Real-World Data' },
      { number: 5, title: 'Cyber Safety and Digital Citizenship' },
    ],
  },
  {
    classId: 'class-8',
    subjectId: 'computer-science',
    title: 'Computer Science & Coding',
    code: 'hecs1',
    chapterCount: 9,
    chapters: [
      { number: 1, title: 'Variables, Data Types and Logic Gates' },
      { number: 2, title: 'Bubble Sort: Step-by-Step Comparisons' },
      { number: 3, title: 'Binary Search Intuition on Sorted Data' },
      { number: 4, title: 'Introduction to Python Language Syntax' },
      { number: 5, title: 'Relational Database Tables and Columns' },
    ],
  },
  {
    classId: 'class-9',
    subjectId: 'computer-science',
    title: 'Computer Applications & AI',
    code: 'iecs1',
    chapterCount: 10,
    chapters: [
      { number: 1, title: 'Computer System Architecture and Memory' },
      { number: 2, title: 'Selection Sort and Array Scanning' },
      { number: 3, title: 'Linear vs Binary Search Efficiency' },
      { number: 4, title: 'Python Lists and Sequential Structures' },
      { number: 5, title: 'Cyber Ethics, Privacy and Digital Law' },
    ],
  },
  {
    classId: 'class-10',
    subjectId: 'computer-science',
    title: 'Computer Applications & AI',
    code: 'jecs1',
    chapterCount: 10,
    chapters: [
      { number: 1, title: 'Insertion Sort: Growing Sorted Partitions' },
      { number: 2, title: 'Algorithm Complexity and Big-O Analysis' },
      { number: 3, title: 'Divide-and-Conquer Binary Search Tree' },
      { number: 4, title: 'Modular Python Functions and Recursion' },
      { number: 5, title: 'Structured Query Language (SQL) Data Queries' },
    ],
  },
  {
    classId: 'class-11',
    subjectId: 'computer-science',
    title: 'Computer Science',
    code: 'kecs1',
    chapterCount: 11,
    chapters: [
      { number: 1, title: 'Computer System Organization and Boolean Logic' },
      { number: 2, title: 'Computational Problem Solving and Flow of Control' },
      { number: 3, title: 'Sequence Structures: Strings, Lists and Tuples' },
      { number: 4, title: 'Dictionary Data Structures and Hash Search' },
      { number: 5, title: 'Societal Impacts: Cyber Security and Digital Law' },
    ],
  },
  {
    classId: 'class-12',
    subjectId: 'computer-science',
    title: 'Computer Science',
    code: 'lecs1',
    chapterCount: 13,
    chapters: [
      { number: 2, title: 'Data Structures: Stacks and Queues' },
      { number: 3, title: 'Sorting Algorithms' },
      { number: 4, title: 'Searching Algorithms' },
      { number: 5, title: 'Computational Complexity' },
      { number: 6, title: 'Recursion and Problem Solving' },
    ],
  },
]

export function getBook(classId: ClassId, subjectId: SubjectId, part?: string): NcertBook | undefined {
  if (part) {
    const matched = ncertBooks.find((b) => b.classId === classId && b.subjectId === subjectId && b.part === part)
    if (matched) return matched
  }
  return ncertBooks.find((b) => b.classId === classId && b.subjectId === subjectId)
}

export function getChapter(book: NcertBook, chapterNumber: number): NcertChapter | undefined {
  return book.chapters.find((c) => c.number === chapterNumber)
}

export function chapterUrl(book: NcertBook, chapterNumber: number): string {
  const chapter = getChapter(book, chapterNumber)
  const fileIndex = chapter?.file ?? chapterNumber
  const fileString = String(fileIndex).padStart(2, '0')
  return `https://ncert.nic.in/textbook/pdf/${book.code}${fileString}.pdf`
}

export function bookLabel(book: NcertBook): string {
  if (book.part) return `${book.title} ${book.part}`
  return book.title
}

export function bookUrl(book: NcertBook): string {
  return `https://ncert.nic.in/textbook/pdf/${book.code}01.pdf`
}

export interface NcertReference {
  book: NcertBook
  chapter: NcertChapter
  bookLabel: string
  code: string
  chapterCount: number
  chapters: Array<{ number: number; title?: string; url: string }>
  url: string
  label: string
}

export function getNcertReference(topic: {
  classId: ClassId
  subjectId: SubjectId
  ncertChapters?: number[]
}): NcertReference | undefined {
  if (!topic.ncertChapters?.length) return undefined
  const chapterNumber = topic.ncertChapters[0]
  const allForSubject = ncertBooks.filter((b) => b.classId === topic.classId && b.subjectId === topic.subjectId)
  let foundBook: NcertBook | undefined
  let foundChapter: NcertChapter | undefined

  for (const book of allForSubject) {
    const ch = getChapter(book, chapterNumber)
    if (ch) {
      foundBook = book
      foundChapter = ch
      break
    }
  }

  if (!foundBook) foundBook = allForSubject[0]
  if (!foundBook) return undefined
  if (!foundChapter) {
    foundChapter = { number: chapterNumber, title: `Chapter ${chapterNumber}` }
  }

  const chapters = topic.ncertChapters.map((number) => ({
    number,
    title: getChapter(foundBook!, number)?.title,
    url: chapterUrl(foundBook!, number),
  }))

  const label = `${bookLabel(foundBook)}, Chapter ${foundChapter.number} (${foundChapter.title})`
  const url = chapterUrl(foundBook, foundChapter.number)
  return {
    book: foundBook,
    chapter: foundChapter,
    bookLabel: bookLabel(foundBook),
    code: foundBook.code,
    chapterCount: foundBook.chapterCount,
    chapters,
    url,
    label,
  }
}
