import { classes } from './classes'
import { subjects } from './subjects'
import { topics } from './topics'
import { simulationCatalog, getSimulationSummary } from './simulations'
import { ncertBooks } from './ncert'
import type { CatalogCounts, ClassId, ClassLevel, Subject, SubjectId, Topic } from './types'

export { classes, subjects, topics, simulationCatalog, getSimulationSummary }
export * from './types'
export * from './ncert'

/* ---------------------------------------------------------------- classes */

export function getClass(classId: string | undefined): ClassLevel | undefined {
  return classes.find((c) => c.id === classId)
}

/* --------------------------------------------------------------- subjects */

export function getSubject(subjectId: string | undefined): Subject | undefined {
  return subjects.find((s) => s.id === subjectId)
}

/**
 * Subjects that actually have content for a class, in the platform's canonical
 * subject order. Nothing about the class → subject mapping is hard-coded.
 */
export function getSubjectsForClass(classId: ClassId): Subject[] {
  const present = new Set(topics.filter((t) => t.classId === classId).map((t) => t.subjectId))
  return subjects.filter((s) => present.has(s.id))
}

/**
 * Subjects NCERT teaches in this class that have no topics here yet.
 *
 * Driven by the NCERT book list, so a class is never offered a subject NCERT
 * does not teach it — there is no separate Physics book before class 11, so
 * class 6 will never advertise one.
 */
export function getUpcomingSubjectsForClass(classId: ClassId): Subject[] {
  const present = new Set(topics.filter((t) => t.classId === classId).map((t) => t.subjectId))
  const offered = new Set(ncertBooks.filter((book) => book.classId === classId).map((book) => book.subjectId))
  return subjects.filter((s) => offered.has(s.id) && !present.has(s.id))
}

/* ----------------------------------------------------------------- topics */

export function getTopic(topicId: string | undefined): Topic | undefined {
  return topics.find((t) => t.id === topicId)
}

export function getTopicsForClass(classId: ClassId): Topic[] {
  return topics.filter((t) => t.classId === classId)
}

export function getTopics(classId: ClassId, subjectId: SubjectId): Topic[] {
  return topics.filter((t) => t.classId === classId && t.subjectId === subjectId)
}

/** Other topics in the same class + subject, for "up next" navigation. */
export function getSiblingTopics(topic: Topic): Topic[] {
  return topics.filter((t) => t.classId === topic.classId && t.subjectId === topic.subjectId && t.id !== topic.id)
}

/** The same concept taught at other grade levels, ordered by grade. */
export function getRelatedTopics(topic: Topic): Topic[] {
  if (!topic.conceptId) return []
  return topics
    .filter((t) => t.conceptId === topic.conceptId && t.id !== topic.id)
    .sort((a, b) => gradeOf(a.classId) - gradeOf(b.classId))
}

/** Every topic that uses a given simulation. */
export function getTopicsUsingSimulation(simulationId: string): Topic[] {
  return topics.filter((t) => t.simulationId === simulationId)
}

/* ----------------------------------------------------------------- counts */

function countSimulations(list: Topic[]): number {
  return new Set(list.filter((t) => t.simulationId).map((t) => t.simulationId)).size
}

export function getClassCounts(classId: ClassId): CatalogCounts {
  const list = getTopicsForClass(classId)
  return {
    subjects: new Set(list.map((t) => t.subjectId)).size,
    topics: list.length,
    simulations: countSimulations(list),
  }
}

export function getSubjectCounts(classId: ClassId, subjectId: SubjectId): Omit<CatalogCounts, 'subjects'> {
  const list = getTopics(classId, subjectId)
  return { topics: list.length, simulations: countSimulations(list) }
}

export function getAllTopicsForSubject(subjectId: SubjectId): Topic[] {
  if (subjectId === 'science') {
    return topics.filter((t) => t.subjectId === 'science')
  }
  return topics.filter((t) => t.subjectId === subjectId || t.stream === subjectId)
}

export function getSubjectSummaryCounts(subjectId: SubjectId) {
  const list = getAllTopicsForSubject(subjectId)
  const coveredClasses = Array.from(new Set(list.map((t) => t.classId)))
  return {
    topics: list.length,
    simulations: countSimulations(list),
    classes: coveredClasses.length,
  }
}

export function getPlatformCounts() {
  return {
    classes: classes.length,
    subjects: new Set(topics.map((t) => t.subjectId)).size,
    topics: topics.length,
    simulations: countSimulations(topics),
  }
}

/* ---------------------------------------------------------------- helpers */

export function gradeOf(classId: ClassId): number {
  return getClass(classId)?.grade ?? 0
}

/** Breadcrumb-friendly path label, e.g. "Class 8 · Science". */
export function pathLabel(topic: Topic): string {
  return `${getClass(topic.classId)?.title ?? topic.classId} · ${getSubject(topic.subjectId)?.name ?? topic.subjectId}`
}

/**
 * A topic's colour pair. Science chapters take the colour of their strand, so
 * a physics chapter still looks like physics inside the combined subject.
 */
export function getTopicAccent(topic: Topic): { accent: string; accent2: string } {
  const source = topic.stream ? getSubject(topic.stream) : getSubject(topic.subjectId)
  return {
    accent: source?.accent ?? 'var(--brand-500)',
    accent2: source?.accent2 ?? 'var(--accent-400)',
  }
}

