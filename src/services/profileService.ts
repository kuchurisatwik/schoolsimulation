import { api } from './apiClient'
import { sound } from './audioService'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: 'exploration' | 'experiment' | 'quiz' | 'mastery' | 'streak'
  unlockedAt?: string
}

export interface StudentProfile {
  id: string
  name: string
  avatar: string
  targetGrade: string
  xp: number
  level: number
  levelTitle: string
  streak: number
  lastActiveDate: string
  achievements: string[] // IDs of unlocked achievements
  bookmarks: string[] // Topic IDs
  quizzesCompleted: number
  perfectQuizzes: number
  missionsCompleted: number
  reportsGenerated: number
  isTeacherMode: boolean
}

export const ALL_ACHIEVEMENTS: Achievement[] = [
  // Exploration
  { id: 'first_step', title: 'First Discovery', description: 'Open your first virtual lab', icon: '🔭', category: 'exploration' },
  { id: 'explorer_5', title: 'Curious Mind', description: 'Explore 5 different topics across science & maths', icon: '🧭', category: 'exploration' },
  { id: 'explorer_15', title: 'Junior Researcher', description: 'Explore 15 different topics', icon: '🗺️', category: 'exploration' },
  { id: 'all_classes', title: 'Curriculum Master', description: 'Experiment with labs from 3 different grade levels', icon: '🎓', category: 'exploration' },

  // Experimentation & Physics
  { id: 'first_experiment', title: 'Hands-On Physicist', description: 'Run your first live experiment', icon: '⚡', category: 'experiment' },
  { id: 'experiments_50', title: 'Lab Veteran', description: 'Execute 50 experiments across all labs', icon: '🧪', category: 'experiment' },
  { id: 'experiments_150', title: 'Master of Variables', description: 'Execute 150 experiments with simulation controls', icon: '⚛️', category: 'experiment' },
  { id: 'ohm_master', title: "Ohm's Apprentice", description: 'Experiment with both series and parallel circuit loops', icon: '💡', category: 'experiment' },
  { id: 'newton_disciple', title: "Newton's Disciple", description: 'Run force and acceleration experiments', icon: '🍎', category: 'experiment' },
  { id: 'optics_ray', title: 'Light Bender', description: 'Explore ray refraction and critical angle', icon: '🌈', category: 'experiment' },
  { id: 'chemical_balancer', title: 'Reaction Chemist', description: 'Balance chemical reactions and observe heat changes', icon: '🔥', category: 'experiment' },

  // Missions & Data Logging
  { id: 'first_mission', title: 'Mission Accomplished', description: 'Complete your first guided lab challenge', icon: '🎯', category: 'mastery' },
  { id: 'missions_5', title: 'Challenge Champion', description: 'Complete 5 guided lab missions', icon: '🏅', category: 'mastery' },
  { id: 'first_data_log', title: 'Data Scientist', description: 'Record 5 experimental data points in the Data Logger', icon: '📊', category: 'mastery' },
  { id: 'first_report', title: 'Published Scholar', description: 'Generate a complete printable Lab Report', icon: '📜', category: 'mastery' },

  // Quizzes & Problem Solving
  { id: 'first_quiz', title: 'Brain Power', description: 'Complete your first interactive topic practice quiz', icon: '🧠', category: 'quiz' },
  { id: 'perfect_quiz', title: 'Flawless Knowledge', description: 'Score 100% on a practice quiz', icon: '⭐', category: 'quiz' },
  { id: 'quiz_streak_3', title: 'Triple Ace', description: 'Score 100% on 3 different practice quizzes', icon: '🏆', category: 'quiz' },
  { id: 'flashcard_pro', title: 'Memory Master', description: 'Review 10 flashcards in active recall mode', icon: '📇', category: 'quiz' },

  // Streaks & Dedication
  { id: 'streak_2', title: 'On a Roll', description: 'Maintain a 2-day daily learning streak', icon: '🔥', category: 'streak' },
  { id: 'streak_5', title: 'Unstoppable Scholar', description: 'Maintain a 5-day daily learning streak', icon: '⚡', category: 'streak' },
  { id: 'streak_7', title: 'Weekly Legend', description: 'Maintain a 7-day daily learning streak', icon: '👑', category: 'streak' },
  { id: 'time_scholar', title: 'Deep Thinker', description: 'Spend over 30 minutes experimenting in the labs', icon: '⏳', category: 'streak' },
]

export const AVATARS = ['🧪', '🚀', '⚛️', '🧬', '🤖', '🌟', '📐', '🪐', '💡', '🔍', '🦉', '🦊']

const PROFILE_KEY = 'labmate.profile.v1'
const STUDENT_KEY = 'labmate.studentId'

export const LEVEL_TIERS = [
  { level: 1, minXp: 0, title: 'Novice Explorer' },
  { level: 2, minXp: 100, title: 'Apprentice Scientist' },
  { level: 3, minXp: 300, title: 'Junior Researcher' },
  { level: 4, minXp: 600, title: 'Lab Specialist' },
  { level: 5, minXp: 1000, title: 'Senior Scholar' },
  { level: 6, minXp: 1600, title: 'Master Polymath' },
]

export function getLevelInfo(xp: number): { level: number; title: string; currentLevelMin: number; nextLevelXp: number; progressPercent: number } {
  let tier = LEVEL_TIERS[0]
  let nextTier = LEVEL_TIERS[1]

  for (let i = 0; i < LEVEL_TIERS.length; i++) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      tier = LEVEL_TIERS[i]
      nextTier = LEVEL_TIERS[i + 1] || { level: tier.level + 1, minXp: tier.minXp + 1000, title: 'Grandmaster' }
    }
  }

  const range = nextTier.minXp - tier.minXp
  const currentProgress = xp - tier.minXp
  const progressPercent = Math.min(100, Math.max(0, Math.round((currentProgress / range) * 100)))

  return {
    level: tier.level,
    title: tier.title,
    currentLevelMin: tier.minXp,
    nextLevelXp: nextTier.minXp,
    progressPercent,
  }
}

function getTodayString(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getStudentId(): string {
  if (typeof window === 'undefined') return 'student-guest'
  let id = localStorage.getItem(STUDENT_KEY)
  if (!id) {
    id = `student-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(STUDENT_KEY, id)
  }
  return id
}

function defaultProfile(id: string): StudentProfile {
  const today = getTodayString()
  return {
    id,
    name: 'Young Scientist',
    avatar: '🧪',
    targetGrade: 'class-9',
    xp: 20,
    level: 1,
    levelTitle: 'Novice Explorer',
    streak: 1,
    lastActiveDate: today,
    achievements: [],
    bookmarks: [],
    quizzesCompleted: 0,
    perfectQuizzes: 0,
    missionsCompleted: 0,
    reportsGenerated: 0,
    isTeacherMode: false,
  }
}

function loadProfile(): StudentProfile {
  if (typeof window === 'undefined') return defaultProfile('guest')
  const id = getStudentId()
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return defaultProfile(id)
    const parsed = JSON.parse(raw) as Partial<StudentProfile>
    const prof: StudentProfile = {
      ...defaultProfile(id),
      ...parsed,
      id,
    }

    // Check streak rollover
    const today = getTodayString()
    if (prof.lastActiveDate !== today) {
      const lastDate = new Date(prof.lastActiveDate)
      const nowDate = new Date(today)
      const diffDays = Math.round((nowDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24))

      if (diffDays === 1) {
        // Consecutive day
        prof.streak += 1
        prof.lastActiveDate = today
      } else if (diffDays > 1) {
        // Streak broken
        prof.streak = 1
        prof.lastActiveDate = today
      }
    }

    const { level, title } = getLevelInfo(prof.xp)
    prof.level = level
    prof.levelTitle = title

    return prof
  } catch {
    return defaultProfile(id)
  }
}

let profile: StudentProfile = loadProfile()
const listeners = new Set<(p: StudentProfile) => void>()
const achievementListeners = new Set<(a: Achievement) => void>()

function persistProfile(notifyBackend = true): void {
  const { level, title } = getLevelInfo(profile.xp)
  profile.level = level
  profile.levelTitle = title

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    } catch {
      // Storage full
    }
  }

  for (const listener of listeners) listener({ ...profile })

  if (notifyBackend) {
    void api.post(`/profile/${profile.id}`, profile)
  }
}

// Background sync on boot
if (typeof window !== 'undefined') {
  void api.get<StudentProfile>(`/profile/${profile.id}`).then((remote) => {
    if (remote && remote.xp > profile.xp) {
      profile = { ...profile, ...remote }
      persistProfile(false)
    }
  })
}

export function getProfile(): StudentProfile {
  return profile
}

export function updateProfile(updates: Partial<StudentProfile>): void {
  profile = { ...profile, ...updates }
  persistProfile()
}

export function addXp(amount: number, _reason?: string): void {
  if (amount <= 0) return
  const oldLevel = profile.level
  profile.xp += amount
  const { level } = getLevelInfo(profile.xp)

  persistProfile()

  if (level > oldLevel) {
    sound.playFanfare()
  } else {
    sound.playSuccess()
  }

  // Check level based achievements
  if (profile.xp >= 300) {
    unlockAchievement('explorer_5')
  }
}

export function unlockAchievement(achievementId: string): void {
  if (profile.achievements.includes(achievementId)) return

  const achievement = ALL_ACHIEVEMENTS.find((a) => a.id === achievementId)
  if (!achievement) return

  profile.achievements = [...profile.achievements, achievementId]
  profile.xp += 50 // Bonus XP for achievement
  persistProfile()

  sound.playFanfare()
  for (const listener of achievementListeners) {
    listener({ ...achievement, unlockedAt: new Date().toISOString() })
  }
}

export function toggleBookmark(topicId: string): boolean {
  const exists = profile.bookmarks.includes(topicId)
  if (exists) {
    profile.bookmarks = profile.bookmarks.filter((id) => id !== topicId)
  } else {
    profile.bookmarks = [...profile.bookmarks, topicId]
  }
  sound.playClick()
  persistProfile()
  return !exists
}

export function isBookmarked(topicId: string): boolean {
  return profile.bookmarks.includes(topicId)
}

export function recordQuizCompletion(score: number, total: number): void {
  profile.quizzesCompleted += 1
  const isPerfect = score === total
  if (isPerfect) {
    profile.perfectQuizzes += 1
    unlockAchievement('perfect_quiz')
    if (profile.perfectQuizzes >= 3) {
      unlockAchievement('quiz_streak_3')
    }
  }
  unlockAchievement('first_quiz')
  addXp(isPerfect ? 100 : score * 20)
  persistProfile()
}

export function recordMissionCompletion(): void {
  profile.missionsCompleted += 1
  unlockAchievement('first_mission')
  if (profile.missionsCompleted >= 5) {
    unlockAchievement('missions_5')
  }
  addXp(60)
  persistProfile()
}

export function recordReportGenerated(): void {
  profile.reportsGenerated += 1
  unlockAchievement('first_report')
  addXp(50)
  persistProfile()
}

export function subscribeProfile(listener: (p: StudentProfile) => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function subscribeAchievement(listener: (a: Achievement) => void): () => void {
  achievementListeners.add(listener)
  return () => achievementListeners.delete(listener)
}
