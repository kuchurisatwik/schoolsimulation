import { useEffect, useState } from 'react'
import {
  ALL_ACHIEVEMENTS,
  AVATARS,
  getLevelInfo,
  getProfile,
  subscribeProfile,
  updateProfile,
  type StudentProfile,
} from '../services/profileService'
import { sound } from '../services/audioService'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export function ProfileDrawer({ isOpen, onClose }: Props) {
  const [profile, setProfile] = useState<StudentProfile>(getProfile)
  const [editingName, setEditingName] = useState(false)
  const [tempName, setTempName] = useState(profile.name)

  useEffect(() => {
    return subscribeProfile(setProfile)
  }, [])

  if (!isOpen) return null

  const levelInfo = getLevelInfo(profile.xp)

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault()
    if (!tempName.trim()) return
    sound.playClick()
    updateProfile({ name: tempName.trim() })
    setEditingName(false)
  }

  const handleSelectAvatar = (av: string) => {
    sound.playClick()
    updateProfile({ avatar: av })
  }

  const handleToggleTeacher = () => {
    sound.playClick()
    updateProfile({ isTeacherMode: !profile.isTeacherMode })
  }

  return (
    <div className="tools-drawer-backdrop" role="dialog" aria-label="Student Profile">
      <div className="profile-drawer">
        <div className="profile-drawer__head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-3)' }}>
            <span className="profile-drawer__avatar-big">{profile.avatar}</span>
            <div>
              {editingName ? (
                <form onSubmit={handleSaveName} style={{ display: 'flex', gap: 'var(--s-1)' }}>
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="profile-name-input"
                    autoFocus
                  />
                  <button type="submit" className="btn btn--primary btn--xs">
                    Save
                  </button>
                </form>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
                  <h3 className="profile-drawer__name">{profile.name}</h3>
                  <button
                    type="button"
                    className="btn btn--ghost btn--xs"
                    onClick={() => {
                      setTempName(profile.name)
                      setEditingName(true)
                    }}
                  >
                    ✏️
                  </button>
                </div>
              )}
              <p className="profile-drawer__tier">
                Level {levelInfo.level} · {levelInfo.title}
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
            aria-label="Close profile"
          >
            ✕
          </button>
        </div>

        {/* Level XP Progress Bar */}
        <div className="profile-xp-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--t-xs)', fontWeight: 600 }}>
            <span>
              ⭐ {profile.xp} Total XP
            </span>
            <span>
              Next Level: {levelInfo.nextLevelXp} XP ({levelInfo.progressPercent}%)
            </span>
          </div>
          <div className="profile-xp-bar">
            <div className="profile-xp-fill" style={{ width: `${levelInfo.progressPercent}%` }} />
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="profile-stats-grid">
          <div className="profile-stat-box">
            <span className="profile-stat-val">🔥 {profile.streak}</span>
            <span className="profile-stat-lbl">Day Streak</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-val">🎯 {profile.missionsCompleted}</span>
            <span className="profile-stat-lbl">Missions Solved</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-val">🧠 {profile.quizzesCompleted}</span>
            <span className="profile-stat-lbl">Quizzes Taken</span>
          </div>
          <div className="profile-stat-box">
            <span className="profile-stat-val">📜 {profile.reportsGenerated}</span>
            <span className="profile-stat-lbl">Lab Reports</span>
          </div>
        </div>

        {/* Avatar Picker */}
        <div className="profile-section">
          <h4 className="profile-section-title">Choose Your Scientist Avatar</h4>
          <div className="avatar-picker-grid">
            {AVATARS.map((av) => (
              <button
                key={av}
                type="button"
                className={`avatar-btn${profile.avatar === av ? ' is-active' : ''}`}
                onClick={() => handleSelectAvatar(av)}
              >
                {av}
              </button>
            ))}
          </div>
        </div>

        {/* Target Grade Selector */}
        <div className="profile-section">
          <h4 className="profile-section-title">Your Target Grade Level</h4>
          <select
            className="profile-grade-select"
            value={profile.targetGrade}
            onChange={(e) => {
              sound.playClick()
              updateProfile({ targetGrade: e.target.value })
            }}
          >
            {[6, 7, 8, 9, 10, 11, 12].map((g) => (
              <option key={g} value={`class-${g}`}>
                Class {g} {g <= 10 ? '(Science & Mathematics)' : '(Physics, Chem, Bio, Maths, CS)'}
              </option>
            ))}
          </select>
        </div>

        {/* Achievements Showcase */}
        <div className="profile-section">
          <h4 className="profile-section-title">
            🏆 Achievements & Badges ({profile.achievements.length} of {ALL_ACHIEVEMENTS.length})
          </h4>
          <div className="profile-achievements-list">
            {ALL_ACHIEVEMENTS.map((ach) => {
              const isUnlocked = profile.achievements.includes(ach.id)
              return (
                <div key={ach.id} className={`profile-ach-card${isUnlocked ? ' is-unlocked' : ''}`}>
                  <span className="profile-ach-icon">{ach.icon}</span>
                  <div>
                    <div className="profile-ach-title">{ach.title}</div>
                    <div className="profile-ach-desc">{ach.description}</div>
                  </div>
                  {isUnlocked && <span className="profile-ach-check">✓</span>}
                </div>
              )
            })}
          </div>
        </div>

        {/* Teacher / Classroom Mode Switcher */}
        <div className="profile-teacher-toggle-box">
          <div>
            <strong>👨‍🏫 Teacher / Classroom Mode</strong>
            <p style={{ fontSize: 'var(--t-xs)', color: 'var(--text-muted)' }}>
              Enable student performance analytics and grading tools
            </p>
          </div>
          <button
            type="button"
            className={`btn btn--sm ${profile.isTeacherMode ? 'btn--primary' : 'btn--secondary'}`}
            onClick={handleToggleTeacher}
          >
            {profile.isTeacherMode ? 'Active' : 'Enable'}
          </button>
        </div>
      </div>
    </div>
  )
}
