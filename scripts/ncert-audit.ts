/**
 * Checks that every topic cites a real NCERT chapter.
 *
 * Two things look like errors but are not:
 *  - Multi-part books (Class 11/12 Physics, Chemistry, Maths) number chapters
 *    continuously across both parts, so Part II legitimately starts at chapter 9
 *    while its own `chapterCount` is 6.
 *  - A chapter number with no registered title just means the title has not been
 *    entered, not that the chapter is wrong.
 *
 * What it does catch is a topic citing a chapter that exists in no part of the
 * book for its class and subject.
 *
 * Run with: npx tsx scripts/ncert-audit.ts
 */
import { topics } from '../src/data/topics/index'
import { ncertBooks, getNcertReference } from '../src/data'

let errors = 0
let warnings = 0
const err = (m: string) => {
  errors += 1
  console.error(`  ✗ ${m}`)
}
const warn = (m: string) => {
  warnings += 1
  console.warn(`  ! ${m}`)
}

console.log('--- Every topic cites NCERT ---')
const missing = topics.filter((t) => !t.ncertChapters?.length || !getNcertReference(t))
if (missing.length === 0) console.log(`  ✓ all ${topics.length} topics carry an NCERT reference`)
for (const t of missing) err(`${t.id} has no NCERT chapter reference`)

console.log('\n--- Chapters exist in the book ---')
for (const topic of topics) {
  const subject = topic.stream ?? topic.subjectId
  const parts = ncertBooks.filter((b) => b.classId === topic.classId && b.subjectId === subject)
  if (parts.length === 0) {
    err(`${topic.id}: no NCERT book registered for ${topic.classId}/${subject}`)
    continue
  }
  // Highest chapter number reachable across every part of the book.
  const highest = Math.max(
    ...parts.map((b) => Math.max(b.chapterCount, ...(b.chapters ?? []).map((c) => c.number), 0)),
  )
  for (const number of topic.ncertChapters ?? []) {
    if (number < 1) err(`${topic.id}: chapter ${number} is not a valid chapter number`)
    else if (number > highest) {
      warn(`${topic.id}: cites chapter ${number}, but "${parts[0].title}" reaches only ${highest}`)
    }
  }
}
if (warnings === 0 && errors === 0) console.log('  ✓ every cited chapter exists')

console.log('\n--- Book data is self-consistent ---')
let inconsistent = 0
for (const book of ncertBooks) {
  const listed = (book.chapters ?? []).map((c) => c.number)
  if (listed.length === 0) continue
  const max = Math.max(...listed)
  // A single-part book should never list a chapter beyond its own count.
  const parts = ncertBooks.filter((b) => b.classId === book.classId && b.subjectId === book.subjectId)
  if (parts.length === 1 && max > book.chapterCount) {
    inconsistent += 1
    warn(`${book.classId}/${book.subjectId} "${book.title}" declares ${book.chapterCount} chapters but lists ch ${max}`)
  }
}
if (inconsistent === 0) console.log('  ✓ no single-part book lists a chapter beyond its count')

console.log('')
if (errors === 0 && warnings === 0) {
  console.log('NCERT MAPPING CLEAN')
} else {
  console.log(`${errors} error(s), ${warnings} warning(s)`)
  if (errors > 0) process.exitCode = 1
}
