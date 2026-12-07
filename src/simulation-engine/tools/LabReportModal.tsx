import { useState } from 'react'
import { sound } from '../../services/audioService'
import { getNote } from '../../services/notesService'
import { getProfile, recordReportGenerated } from '../../services/profileService'
import type { Topic } from '../../data/types'
import { getNcertReference } from '../../data'

interface Props {
  topic: Topic
  isOpen: boolean
  onClose: () => void
}

export function LabReportModal({ topic, isOpen, onClose }: Props) {
  const profile = getProfile()
  const ncert = getNcertReference(topic)
  const savedNote = getNote(topic.id)

  const [studentName, setStudentName] = useState(profile.name)
  const [grade, setGrade] = useState(topic.classId.replace('class-', 'Class '))
  const [hypothesis, setHypothesis] = useState(
    `When variables in ${topic.title} are manipulated, the experimental outcomes follow the theoretical principles outlined in ${ncert?.label ?? 'the NCERT curriculum'}.`,
  )
  const [observations, setObservations] = useState(
    savedNote || 'Detailed experimental observations, variable readings, and graphical responses were recorded during the simulation run.',
  )
  const [conclusion, setConclusion] = useState(
    `The experimental results corroborate the mathematical and physical models of ${topic.title}. All measured parameters align with theoretical predictions.`,
  )

  if (!isOpen) return null

  const handlePrint = () => {
    sound.playSuccess()
    recordReportGenerated()
    window.print()
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Formal Lab Report">
      <div className="lab-report-modal print-area">
        <div className="lab-report__header no-print">
          <div>
            <h2>Lab record</h2>
            <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
              Fill in your hypotheses and conclusions, then print or save as PDF.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
            <button type="button" className="btn btn--primary btn--sm" onClick={handlePrint}>
              Print / Save PDF
            </button>
            <button type="button" className="btn btn--ghost btn--sm btn--icon" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
          </div>
        </div>

        {/* Printable Report Document */}
        <div className="lab-report-sheet">
          <div className="report-doc-head">
            <div className="report-doc-brand">
              <span className="report-logo">⚡ LabMate Virtual Science Academy</span>
              <span className="report-meta-tag">NCERT Experiment Report</span>
            </div>
            <h1 className="report-doc-title">{topic.title}</h1>
            <p className="report-doc-subtitle">
              Subject: <strong>{topic.subjectId.toUpperCase()}</strong> · Grade:{' '}
              <input
                type="text"
                className="no-print-border"
                style={{ width: '80px', fontWeight: 700, background: 'transparent', border: 'none', borderBottom: '1px solid #d1d5db' }}
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />{' '}
              · NCERT Book: <strong>{ncert?.label ?? 'NCERT Textbook'}</strong>
            </p>
          </div>

          <div className="report-student-bar">
            <div>
              <strong>Student Name:</strong>{' '}
              <input
                type="text"
                className="no-print-border"
                style={{ fontWeight: 600, background: 'transparent', border: 'none', borderBottom: '1px solid #d1d5db', marginLeft: 4 }}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
            </div>
            <div>
              <strong>Date:</strong> <span className="report-fill">{new Date().toLocaleDateString()}</span>
            </div>
            <div>
              <strong>Status:</strong> <span className="report-fill">Verified Experiment</span>
            </div>
          </div>

          <section className="report-section">
            <h3 className="report-section-title">1. Aim & Learning Objectives</h3>
            <p style={{ margin: '4px 0 8px 0', fontSize: '13px' }}>{topic.overview}</p>
            <ul className="report-bullet-list">
              {topic.learningObjectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">2. Apparatus & Simulation Variables</h3>
            <div className="report-variables-grid">
              {topic.variables.map((v) => (
                <div key={v.symbol} className="report-var-chip">
                  <strong>{v.name}</strong> ({v.symbol}), unit <code>{v.unit}</code>
                </div>
              ))}
            </div>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">3. Hypothesis</h3>
            <textarea
              className="report-textarea no-print-border"
              rows={2}
              value={hypothesis}
              onChange={(e) => setHypothesis(e.target.value)}
            />
          </section>

          <section className="report-section">
            <h3 className="report-section-title">4. Experimental Observations & Notes</h3>
            <textarea
              className="report-textarea no-print-border"
              rows={4}
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
            />
          </section>

          <section className="report-section">
            <h3 className="report-section-title">5. Core Governing Formulas</h3>
            <div className="report-formulas-list">
              {topic.formulas.map((f) => (
                <div key={f.name} className="report-formula-item">
                  <strong>{f.name}:</strong> <code>{f.expression}</code> <em>{f.description}</em>
                </div>
              ))}
            </div>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">6. Conclusion & Discussion</h3>
            <textarea
              className="report-textarea no-print-border"
              rows={2}
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
            />
          </section>

          <div className="report-signature-block">
            <div className="sig-box">
              <div className="sig-line" />
              <span>Student Signature</span>
            </div>
            <div className="sig-box">
              <div className="sig-line" />
              <span>Instructor / Evaluator Grade & Signature</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
