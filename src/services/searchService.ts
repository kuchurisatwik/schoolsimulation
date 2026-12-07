import { classes, getClass, getSubject, simulationCatalog, subjects, topics } from '../data'
import type { ClassId, SubjectId } from '../data/types'

/**
 * Global search across subjects, topics and simulations.
 *
 * Scoring is intentionally simple and predictable: exact title matches first,
 * then title prefixes, then tag and description hits. Searching "force"
 * surfaces the Force and Pressure topic, the Laws of Motion topic and the
 * F = ma simulation together.
 */

export type SearchKind = 'topic' | 'subject' | 'simulation' | 'class'

export interface SearchResult {
  kind: SearchKind
  id: string
  title: string
  /** Breadcrumb-style context, e.g. "Class 8 · Physics". */
  path: string
  /** Where selecting this result should navigate to. */
  href: string
  accent: string
  accent2: string
  score: number
}

function scoreText(haystack: string, needle: string, weight: number): number {
  const text = haystack.toLowerCase()
  if (text === needle) return weight * 4
  if (text.startsWith(needle)) return weight * 2.5
  if (text.includes(needle)) return weight
  return 0
}

export function search(rawQuery: string, limit = 12): SearchResult[] {
  const query = rawQuery.trim().toLowerCase()
  if (query.length < 2) return []

  const results: SearchResult[] = []

  for (const topic of topics) {
    const cls = getClass(topic.classId)
    const subject = getSubject(topic.subjectId)
    let score = scoreText(topic.title, query, 10)
    score += scoreText(topic.description, query, 3)
    score += topic.tags.reduce((sum, tag) => sum + scoreText(tag, query, 6), 0)
    score += topic.keyConcepts.reduce((sum, concept) => sum + scoreText(concept.term, query, 4), 0)
    // "biology" should find the biology chapters inside the Science book.
    if (topic.stream) score += scoreText(topic.stream, query, 7)
    if (score > 0) {
      results.push({
        kind: 'topic',
        id: topic.id,
        title: topic.title,
        path: `${cls?.title ?? ''} · ${subject?.name ?? ''}${topic.stream ? ` · ${topic.stream}` : ''}`,
        href: `/learn/${topic.classId}/${topic.subjectId}/${topic.id}`,
        accent: subject?.accent ?? 'var(--brand-500)',
        accent2: subject?.accent2 ?? 'var(--accent-400)',
        score,
      })
    }
  }

  for (const subject of subjects) {
    const score = scoreText(subject.name, query, 9) + scoreText(subject.description, query, 2)
    if (score > 0) {
      // Point at the first class that actually has this subject.
      const cls = classes.find((c) => topics.some((t) => t.classId === c.id && t.subjectId === subject.id))
      if (!cls) continue
      results.push({
        kind: 'subject',
        id: subject.id,
        title: subject.name,
        path: `${cls.title} · ${countTopics(cls.id, subject.id)} topics`,
        href: `/classes/${cls.id}/${subject.id}`,
        accent: subject.accent,
        accent2: subject.accent2,
        score,
      })
    }
  }

  for (const simulation of simulationCatalog) {
    let score = scoreText(simulation.title, query, 8) + scoreText(simulation.summary, query, 2)
    score += simulation.tags.reduce((sum, tag) => sum + scoreText(tag, query, 5), 0)
    if (score > 0) {
      const topic = topics.find((t) => t.simulationId === simulation.id)
      if (!topic) continue
      const subject = getSubject(simulation.subjectId)
      results.push({
        kind: 'simulation',
        id: simulation.id,
        title: simulation.title,
        path: `Simulation · ${subject?.name ?? ''}`,
        href: `/learn/${topic.classId}/${topic.subjectId}/${topic.id}`,
        accent: subject?.accent ?? 'var(--brand-500)',
        accent2: subject?.accent2 ?? 'var(--accent-400)',
        score,
      })
    }
  }

  for (const cls of classes) {
    const score = scoreText(cls.title, query, 7) + scoreText(String(cls.grade), query, 5)
    if (score > 0) {
      results.push({
        kind: 'class',
        id: cls.id,
        title: cls.title,
        path: cls.stage,
        href: `/classes/${cls.id}`,
        accent: cls.accent,
        accent2: cls.accent2,
        score,
      })
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit)
}

function countTopics(classId: ClassId, subjectId: SubjectId): number {
  return topics.filter((t) => t.classId === classId && t.subjectId === subjectId).length
}

export const KIND_LABELS: Record<SearchKind, string> = {
  topic: 'Topic',
  subject: 'Subject',
  simulation: 'Simulation',
  class: 'Class',
}
