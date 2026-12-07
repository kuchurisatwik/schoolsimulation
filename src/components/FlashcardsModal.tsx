import { useState } from 'react'
import { sound } from '../services/audioService'
import { unlockAchievement } from '../services/profileService'
import type { Topic } from '../data/types'

interface Props {
  topic: Topic
  isOpen: boolean
  onClose: () => void
}

export function FlashcardsModal({ topic, isOpen, onClose }: Props) {
  const cards = [
    ...topic.keyConcepts.map((c) => ({ front: c.term, back: c.detail, type: 'Concept' })),
    ...topic.formulas.map((f) => ({ front: `Formula for ${f.name}`, back: `${f.expression}\n\n${f.description}`, type: 'Formula' })),
    ...topic.importantPoints.map((p, i) => ({ front: `Key Principle #${i + 1}`, back: p, type: 'Principle' })),
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [reviewedCount, setReviewedCount] = useState(0)

  if (!isOpen || cards.length === 0) return null

  const card = cards[currentIndex]

  const handleFlip = () => {
    sound.playClick()
    setIsFlipped((v) => !v)
  }

  const handleNext = () => {
    sound.playClick()
    setIsFlipped(false)
    const nextCount = reviewedCount + 1
    setReviewedCount(nextCount)
    if (nextCount >= 10) {
      unlockAchievement('flashcard_pro')
    }

    if (currentIndex < cards.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      setCurrentIndex(0)
    }
  }

  const handlePrev = () => {
    sound.playClick()
    setIsFlipped(false)
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1)
    } else {
      setCurrentIndex(cards.length - 1)
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Active Recall Flashcards">
      <div className="flashcard-modal">
        <div className="flashcard-modal__header">
          <div>
            <h3>📇 Active Recall Flashcards</h3>
            <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
              {topic.title} · Card {currentIndex + 1} of {cards.length}
            </p>
          </div>
          <button type="button" className="btn btn--ghost btn--sm btn--icon" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div className="flashcard-container" onClick={handleFlip}>
          <div className={`flashcard-inner${isFlipped ? ' is-flipped' : ''}`}>
            <div className="flashcard-front">
              <span className="flashcard-tag">{card.type}</span>
              <p className="flashcard-text">{card.front}</p>
              <span className="flashcard-tap-hint">👆 Tap or click to flip</span>
            </div>
            <div className="flashcard-back">
              <span className="flashcard-tag">{card.type} Explanation</span>
              <p className="flashcard-text" style={{ whiteSpace: 'pre-line' }}>
                {card.back}
              </p>
              <span className="flashcard-tap-hint">👆 Tap to flip back</span>
            </div>
          </div>
        </div>

        <div className="flashcard-footer">
          <button type="button" className="btn btn--secondary btn--sm" onClick={handlePrev}>
            ← Previous
          </button>

          <div className="flashcard-rating-buttons">
            <button
              type="button"
              className="btn btn--danger btn--xs"
              onClick={() => {
                sound.playAlert()
                handleNext()
              }}
            >
              Hard
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--xs"
              onClick={() => {
                sound.playClick()
                handleNext()
              }}
            >
              Good
            </button>
            <button
              type="button"
              className="btn btn--primary btn--xs"
              onClick={() => {
                sound.playSuccess()
                handleNext()
              }}
            >
              Easy ⭐
            </button>
          </div>

          <button type="button" className="btn btn--secondary btn--sm" onClick={handleNext}>
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
