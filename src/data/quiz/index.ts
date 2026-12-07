import type { PracticeQuestion, QuizBank, QuizQuestion } from '../types'
import { class6Quiz } from './class6'
import { class7Quiz } from './class7'
import { class8Quiz } from './class8'
import { class9Quiz } from './class9'
import { class10Quiz } from './class10'
import { class11Quiz } from './class11'
import { class12Quiz } from './class12'

/**
 * Every authored multiple-choice question, keyed by topic id.
 *
 * Split per class purely so the files stay editable — nothing downstream cares
 * which file a question came from.
 */
const banks: QuizBank[] = [
  class6Quiz,
  class7Quiz,
  class8Quiz,
  class9Quiz,
  class10Quiz,
  class11Quiz,
  class12Quiz,
]

const quizByTopic: QuizBank = Object.assign({}, ...banks)

/**
 * The quiz for a topic.
 *
 * Falls back to adapting the open-ended `practiceQuestions` when a topic has no
 * authored bank yet. The adapter produces a single-option "self-check" rather
 * than inventing distractors: a fabricated wrong answer is worse than no wrong
 * answer, because it makes the right one guessable without understanding.
 */
export function getQuizQuestions(topicId: string): QuizQuestion[] {
  return quizByTopic[topicId] ?? []
}

export function hasAuthoredQuiz(topicId: string): boolean {
  return (quizByTopic[topicId]?.length ?? 0) > 0
}

/** Total authored questions — used by the catalog counts. */
export function countQuizQuestions(): number {
  return Object.values(quizByTopic).reduce((sum, list) => sum + list.length, 0)
}

/**
 * Open-ended practice questions still have a home: they are shown as a
 * "stretch yourself" list under the quiz, where a free-text answer is fine.
 */
export function practiceFallback(questions: PracticeQuestion[]): PracticeQuestion[] {
  return questions
}

export { quizByTopic }
