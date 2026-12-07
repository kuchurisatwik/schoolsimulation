import { useState } from 'react'
import { sound } from '../services/audioService'
import { getProfile } from '../services/profileService'

interface Props {
  title: string
  subtitle: string
  isOpen: boolean
  onClose: () => void
}

export function CertificateModal({ title, subtitle, isOpen, onClose }: Props) {
  const profile = getProfile()
  const [recipientName, setRecipientName] = useState(profile.name)

  if (!isOpen) return null

  const handlePrint = () => {
    sound.playSuccess()
    window.print()
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Certificate of Mastery">
      <div className="certificate-modal-wrapper print-area">
        <div className="certificate-modal-toolbar no-print">
          <div>
            <h3>🏆 Certificate of Scientific Mastery</h3>
            <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
              Official recognition of completed virtual laboratory curriculum
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--s-2)' }}>
            <button type="button" className="btn btn--primary btn--sm" onClick={handlePrint}>
              🖨️ Print / Save Certificate
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--sm btn--icon"
              onClick={() => {
                sound.playClick()
                onClose()
              }}
              aria-label="Close certificate"
            >
              ✕
            </button>
          </div>
        </div>

        {/* The Certificate Sheet */}
        <div className="certificate-sheet">
          <div className="cert-border-outer">
            <div className="cert-border-inner">
              <div className="cert-header">
                <span className="cert-emblem">⚡ 🏛️ ⚡</span>
                <h1 className="cert-org">LABMATE VIRTUAL SCIENCE ACADEMY</h1>
                <p className="cert-tagline">Excellence in Simulation-Based Science & Mathematical Discovery</p>
              </div>

              <div className="cert-body">
                <p className="cert-intro">This is to certify that</p>
                <input
                  type="text"
                  className="cert-name-input no-print-border"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Enter Student Name"
                />
                <p className="cert-reason">
                  has successfully demonstrated scientific inquiry, conducted hands-on virtual laboratory experiments, and
                  achieved mastery in
                </p>
                <h2 className="cert-achievement-title">{title}</h2>
                <p className="cert-achievement-desc">{subtitle}</p>
              </div>

              <div className="cert-footer">
                <div className="cert-sig-block">
                  <div className="cert-sig-line">Director of Science Curriculum</div>
                  <div className="cert-sig-sub">NCERT Science Simulation Division</div>
                </div>

                <div className="cert-seal">
                  <div className="cert-seal-inner">
                    <span>★ VERIFIED ★</span>
                    <strong>ACADEMIC EXCELLENCE</strong>
                    <span>{new Date().getFullYear()}</span>
                  </div>
                </div>

                <div className="cert-sig-block">
                  <div className="cert-sig-line">{new Date().toLocaleDateString()}</div>
                  <div className="cert-sig-sub">Date of Issue</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
