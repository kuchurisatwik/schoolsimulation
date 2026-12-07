import { useMemo, useState } from 'react'
import { sound } from '../services/audioService'
import { recordQuizCompletion } from '../services/profileService'
import { getQuizQuestions } from '../data/quiz'
import { createRandom } from '../simulation-engine/physics'
import type { QuizQuestion } from '../data/types'

interface Props {
  topicId: string
  topicTitle: string
}

interface PreparedQuestion {
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
}

/**
 * Shuffle the options so the correct answer is not always in the position it
 * was authored in, but do it deterministically from the question text — the
 * same student revisiting the same question sees the same layout, which makes
 * the quiz feel stable rather than randomly reshuffling under them.
 */
function prepare(questions: QuizQuestion[]): PreparedQuestion[] {
  return questions.map((q) => {
    // Seed from the question text so the same question always shuffles the
    // same way. Math.imul keeps the hash in 32-bit territory — a plain
    // multiply loses the low bits past 2^53, and the low bits are exactly
    // what the shuffle indexes with, which skews the answer position badly.
    let seed = 0x811c9dc5
    for (const ch of q.question) seed = Math.imul(seed ^ ch.charCodeAt(0), 0x01000193)

    const random = createRandom(seed)
    const order = q.options.map((option, index) => ({ option, index }))

    // Fisher-Yates.
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }

    return {
      prompt: q.question,
      options: order.map((entry) => entry.option),
      correctIndex: order.findIndex((entry) => entry.index === q.correctIndex),
      explanation: q.explanation,
    }
  })
}

export function InteractiveQuiz({ topicId, topicTitle }: Props) {
  const questions = useMemo(() => getQuizQuestions(topicId), [topicId])
  const quizItems = useMemo(() => prepare(questions), [questions])

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  if (quizItems.length === 0) {
    return (
      <div className="empty-state">
        <p>No quiz questions for this topic yet.</p>
      </div>
    )
  }

  const q = quizItems[currentQuestionIndex]
  const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined
  const scoreOf = (answers: Record<number, number>) =>
    Object.keys(answers).filter((idx) => answers[Number(idx)] === quizItems[Number(idx)]?.correctIndex).length
  const score = scoreOf(selectedAnswers)

  const handleSelectOption = (optIndex: number) => {
    if (submitted || isAnswered) return
    if (optIndex === q.correctIndex) {
      sound.playSuccess()
    } else {
      sound.playAlert()
    }
    setSelectedAnswers((prev) => ({ ...prev, [currentQuestionIndex]: optIndex }))
  }

  const handleNext = () => {
    sound.playClick()
    if (currentQuestionIndex < quizItems.length - 1) {
      setCurrentQuestionIndex((i) => i + 1)
    } else {
      setSubmitted(true)
      recordQuizCompletion(scoreOf(selectedAnswers), quizItems.length)
    }
  }

  const handleRetake = () => {
    sound.playClick()
    setSelectedAnswers({})
    setSubmitted(false)
    setCurrentQuestionIndex(0)
  }

  if (submitted) {
    const pct = Math.round((score / quizItems.length) * 100)
    return (
      <div className="quiz-result-card">
        <div className="quiz-result__score-circle">
          <span className="quiz-result__score-num">{pct}%</span>
          <span className="quiz-result__score-label">Score</span>
        </div>
        <h3 className="quiz-result__title">
          {pct === 100 ? 'Perfect' : pct >= 70 ? 'Well done' : 'Keep practising'}
        </h3>
        <p className="quiz-result__desc">
          {score} of {quizItems.length} correct in {topicTitle}.
        </p>
        <div className="quiz-result__actions">
          <button type="button" className="btn btn--primary" onClick={handleRetake}>
            Retake quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="interactive-quiz">
      <div className="quiz-progress-bar">
        <div
          className="quiz-progress-fill"
          style={{ width: `${((currentQuestionIndex + 1) / quizItems.length) * 100}%` }}
        />
      </div>

      <div className="quiz-card-head">
        <span className="quiz-q-num">
          {currentQuestionIndex + 1} of {quizItems.length}
        </span>
        <span className="quiz-score-so-far">
          {score} correct
        </span>
      </div>

      <p className="quiz-question-text">{q.prompt}</p>

      <div className="quiz-options-list">
        {q.options.map((option, idx) => {
          let stateClass = ''
          if (isAnswered) {
            if (idx === q.correctIndex) stateClass = ' is-correct'
            else if (selectedAnswers[currentQuestionIndex] === idx) stateClass = ' is-wrong'
          }

          return (
            <button
              key={option}
              type="button"
              disabled={isAnswered}
              className={`quiz-option-btn${selectedAnswers[currentQuestionIndex] === idx ? ' is-selected' : ''}${stateClass}`}
              onClick={() => handleSelectOption(idx)}
            >
              <span className="quiz-opt-letter">{String.fromCharCode(65 + idx)}</span>
              <span className="quiz-opt-text">{option}</span>
              {isAnswered && idx === q.correctIndex && <span className="quiz-opt-icon">✓</span>}
              {isAnswered && selectedAnswers[currentQuestionIndex] === idx && idx !== q.correctIndex && (
                <span className="quiz-opt-icon">✗</span>
              )}
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <>
          <div className="quiz-explanation-box">
            <p className="quiz-explanation-title">
              {selectedAnswers[currentQuestionIndex] === q.correctIndex ? 'Correct' : 'Not quite'}
            </p>
            <p className="quiz-explanation-body">{q.explanation}</p>
          </div>

          <div className="quiz-next-row">
            <button type="button" className="btn btn--primary" onClick={handleNext}>
              {currentQuestionIndex < quizItems.length - 1 ? 'Next' : 'Finish'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
