/**
 * Content model.
 *
 * Everything a student reads lives in this shape — never inside a component.
 * Presentation (`components/`, `pages/`) reads these objects; simulation
 * behaviour lives separately in `simulation-engine/`. A topic points at a
 * simulation by id only, so the same simulation can back several classes.
 */

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

/**
 * Subjects, as NCERT organises them.
 *
 * `science` is the single combined subject NCERT uses for classes 6–10;
 * physics, chemistry and biology only appear as separate subjects from
 * class 11. Within a Science chapter, `Topic.stream` records which of the
 * three it belongs to, so the colour coding survives.
 */
export type SubjectId = 'science' | 'physics' | 'chemistry' | 'biology' | 'mathematics' | 'computer-science'

/** Which strand of science a class 6–10 chapter belongs to. */
export type ScienceStream = 'physics' | 'chemistry' | 'biology'

export type ClassId = 'class-6' | 'class-7' | 'class-8' | 'class-9' | 'class-10' | 'class-11' | 'class-12'

/** A school class (grade). */
export interface ClassLevel {
  id: ClassId
  /** 6 … 12 — used for sorting and for the big number on the card. */
  grade: number
  title: string
  /** One line a 12-year-old would understand. */
  description: string
  /** Broad stage label, e.g. "Middle school". */
  stage: string
  accent: string
  accent2: string
}

/** A subject offered by the platform. */
export interface Subject {
  id: SubjectId
  name: string
  /** Short uppercase line shown above the name on the card. */
  tagline: string
  description: string
  /** Icon key resolved by `components/icons`. */
  icon: string
  accent: string
  accent2: string
}

export interface KeyConcept {
  term: string
  detail: string
}

export interface Formula {
  name: string
  /** Plain-text/unicode expression, e.g. "F = m × a". */
  expression: string
  description: string
  /** Rearranged forms, e.g. ["a = F / m", "m = F / a"]. */
  rearranged?: string[]
}

export interface VariableInfo {
  symbol: string
  name: string
  unit: string
  description: string
}

export interface WorkedExample {
  title: string
  /** The question or situation. */
  scenario: string
  /** Short working steps — one idea per line, never a paragraph. */
  steps: string[]
  answer?: string
}

/**
 * A question the student answers themselves. The answer is hidden until they
 * ask for it, so the same topic can be practised repeatedly.
 */
export interface PracticeQuestion {
  question: string
  /** A nudge, shown before the answer. */
  hint?: string
  answer: string
}

export type QuizDifficulty = 'easy' | 'medium' | 'hard'

/**
 * A real multiple-choice question.
 *
 * Every distractor is authored alongside the question, because plausible wrong
 * answers are the whole point — a distractor has to be something a student who
 * misunderstands the topic would actually pick. Generated filler ("cannot be
 * determined") makes the correct option obvious and teaches nothing.
 *
 * Options are stored in a fixed order with `correctIndex` pointing into them;
 * the quiz shuffles at render time, so the position of the answer in the data
 * carries no signal.
 */
export interface QuizQuestion {
  question: string
  /** Exactly four choices. Never leak the working into the correct one. */
  options: [string, string, string, string]
  /** Index into `options` of the correct choice. */
  correctIndex: number
  /** Why the answer is right — shown after the student commits. */
  explanation: string
  difficulty?: QuizDifficulty
}

/** Quiz bank for one class, keyed by topic id. */
export type QuizBank = Record<string, QuizQuestion[]>

export interface Application {
  icon: string
  title: string
  description: string
}

export interface Mistake {
  wrong: string
  right: string
}

/**
 * A topic: one learnable idea for one class, in one subject.
 * `simulationId` is the only link into the simulation engine.
 */
export interface Topic {
  id: string
  classId: ClassId
  subjectId: SubjectId
  title: string
  description: string
  /**
   * Only classes 11 and 12 carry a difficulty. Up to class 10 a chapter is
   * simply part of the syllabus — labelling it "advanced" tells a student
   * nothing useful and puts them off before they start.
   */
  difficulty?: Difficulty
  /** Minutes. */
  estimatedTime: number
  /** Groups the same idea across classes ("force", "motion"). */
  conceptId?: string
  /** Free-text keywords for global search. */
  tags: string[]
  simulationId?: string

  /**
   * Chapter number(s) this topic covers in the NCERT book for its class and
   * subject. The book itself — title, code, chapter titles, official links —
   * lives in `data/ncert.ts`, so nothing is duplicated here.
   */
  ncertChapters?: number[]
  /** For a class 6–10 Science chapter: which strand it belongs to. */
  stream?: ScienceStream

  /* ---- information panel ---- */
  learningObjectives: string[]
  overview: string
  keyConcepts: KeyConcept[]
  importantPoints: string[]
  formulas: Formula[]
  variables: VariableInfo[]
  examples: WorkedExample[]
  /** Self-check questions with hidden answers — the practice set. */
  practiceQuestions: PracticeQuestion[]
  applications: Application[]
  commonMistakes: Mistake[]
  didYouKnow: string
  keyTakeaway: string
}

/** Catalog entry for a simulation, derived from the engine registry. */
export interface SimulationSummary {
  id: string
  title: string
  summary: string
  subjectId: SubjectId
  tags: string[]
}

/** Counts shown on class and subject cards — always derived, never stored. */
export interface CatalogCounts {
  subjects: number
  topics: number
  simulations: number
}
