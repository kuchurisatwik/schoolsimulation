import { useEffect, useState } from 'react'
import { sound } from '../../services/audioService'
import { completeMission, isMissionCompleted } from '../../services/missionService'
import { getMissionsForSimulation } from './missionCatalog'

interface Props {
  simId: string
  state: Record<string, unknown>
  time: number
  interactions: number
  isOpen: boolean
  onClose: () => void
}

export function MissionDrawer({ simId, state, time, interactions, isOpen, onClose }: Props) {
  const missions = getMissionsForSimulation(simId)
  const [completedIds, setCompletedIds] = useState<string[]>(() => missions.map((m) => m.id).filter(isMissionCompleted))
  const [activeHintId, setActiveHintId] = useState<string | null>(null)
  const [celebration, setCelebration] = useState<string | null>(null)

  // Real-time evaluation loop
  useEffect(() => {
    missions.forEach((mission) => {
      if (!completedIds.includes(mission.id)) {
        if (mission.isCompleted(state, time, interactions)) {
          completeMission(mission.id)
          setCompletedIds((prev) => [...prev, mission.id])
          setCelebration(`Challenge complete: ${mission.title} (+${mission.xpReward} XP)`)
          sound.playFanfare()
          setTimeout(() => setCelebration(null), 4500)
        }
      }
    })
  }, [missions, state, time, interactions, completedIds])

  if (!isOpen) {
    if (celebration) {
      return (
        <div className="mission-toast" role="alert">
          <span className="mission-toast__icon">⭐</span>
          <span>{celebration}</span>
        </div>
      )
    }
    return null
  }

  const completedCount = completedIds.filter((id) => missions.some((m) => m.id === id)).length

  return (
    <div className="mission-drawer" role="dialog" aria-label="Guided Lab Challenges">
      <div className="mission-drawer__head">
        <div>
          <h3 className="mission-drawer__title">Guided challenges</h3>
          <p className="mission-drawer__sub">
            Completed {completedCount} of {missions.length} challenges
          </p>
        </div>
        <button type="button" className="btn btn--ghost btn--sm btn--icon" onClick={onClose} aria-label="Close missions">
          ✕
        </button>
      </div>

      {celebration && (
        <div className="mission-toast" style={{ margin: 'var(--s-3) 0' }}>
          <span className="mission-toast__icon">⭐</span>
          <span>{celebration}</span>
        </div>
      )}

      <div className="mission-drawer__list">
        {missions.map((mission, idx) => {
          const isDone = completedIds.includes(mission.id)
          const isHintOpen = activeHintId === mission.id

          return (
            <div key={mission.id} className={`mission-card${isDone ? ' is-done' : ''}`}>
              <div className="mission-card__header">
                <span className="mission-card__num">{isDone ? '✓' : idx + 1}</span>
                <div style={{ flex: 1 }}>
                  <h4 className="mission-card__title">{mission.title}</h4>
                  <p className="mission-card__desc">{mission.description}</p>
                </div>
                <span className={`mission-badge${isDone ? ' is-done' : ''}`}>
                  {isDone ? `+${mission.xpReward} XP` : `${mission.xpReward} XP`}
                </span>
              </div>

              <div className="mission-card__footer">
                <button
                  type="button"
                  className="btn btn--ghost btn--xs"
                  onClick={() => {
                    sound.playClick()
                    setActiveHintId(isHintOpen ? null : mission.id)
                  }}
                >
                  {isHintOpen ? 'Hide hint' : 'Show hint'}
                </button>
                {isDone && <span className="mission-done-tag">Solved</span>}
              </div>

              {isHintOpen && <div className="mission-hint-box">{mission.hint}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
