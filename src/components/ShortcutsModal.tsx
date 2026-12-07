import { sound } from '../services/audioService'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function ShortcutsModal({ isOpen, onClose }: Props) {
  if (!isOpen) return null

  const SHORTCUTS = [
    { key: 'Ctrl + K  /  Cmd + K', desc: 'Open global topic & simulation search' },
    { key: 'Space', desc: 'Play / Pause simulation animation loop' },
    { key: 'R', desc: 'Reset current simulation to default initial state' },
    { key: 'C', desc: 'Open Scientific Calculator & Constants Drawer' },
    { key: 'M', desc: 'Toggle Guided Lab Challenges Drawer' },
    { key: 'F', desc: 'Toggle Fullscreen immersive lab mode' },
    { key: '?', desc: 'Open this Keyboard Shortcuts cheat sheet' },
    { key: 'Esc', desc: 'Close open dialogs, drawers, or fullscreen' },
  ]

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Keyboard Shortcuts">
      <div className="shortcuts-modal">
        <div className="shortcuts-modal__head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
            <span style={{ fontSize: 'var(--t-xl)' }}>⌨️</span>
            <div>
              <h3>Keyboard Shortcuts</h3>
              <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
                Fast navigation and simulation control shortcuts
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn--ghost btn--sm btn--icon"
            onClick={() => {
              sound.playClick()
              onClose()
            }}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="shortcuts-list">
          {SHORTCUTS.map((s, i) => (
            <div key={i} className="shortcut-row">
              <span className="shortcut-desc">{s.desc}</span>
              <kbd className="shortcut-kbd">{s.key}</kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
