/**
 * Prints the catalogue as it now stands, with each topic's NCERT chapter.
 * Run with: npm run catalogue
 */
import { topics } from '../src/data/topics/index'
import { bookLabel, chapterUrl, getBook, getNcertReference, ncertBooks } from '../src/data/ncert'
import { getClass, getSubject } from '../src/data/index'
import type { ClassId, SubjectId } from '../src/data/types'

const grouped = new Map<string, Map<string, typeof topics>>()
for (const topic of topics) {
  if (!grouped.has(topic.classId)) grouped.set(topic.classId, new Map())
  const subjects = grouped.get(topic.classId)!
  if (!subjects.has(topic.subjectId)) subjects.set(topic.subjectId, [])
  subjects.get(topic.subjectId)!.push(topic)
}

const order = ['class-6', 'class-7', 'class-8', 'class-9', 'class-10', 'class-11', 'class-12']
let missing = 0

for (const classId of order) {
  const subjects = grouped.get(classId)
  if (!subjects) continue
  console.log(`\n${getClass(classId as ClassId)?.title}`)
  for (const [subjectId, list] of subjects) {
    const book = getBook(classId as ClassId, subjectId as SubjectId)
    console.log(
      `  ${getSubject(subjectId as SubjectId)?.name}  —  NCERT ${
        book ? `${bookLabel(book)} [${book.code}], ${book.chapterCount} chapters` : '(no book mapped)'
      }`,
    )
    if (!book) missing++
    for (const topic of list) {
      const ref = getNcertReference(topic)
      const chapters = topic.ncertChapters ?? []
      const chTitle = ref?.chapter?.title ?? '(title not recorded)'
      const link = ref?.url ?? ''
      const bLabel = ref?.book ? `${bookLabel(ref.book)} [${ref.book.code}]` : ''
      console.log(
        `     ch ${chapters.join(', ').padEnd(5)} ${topic.title}${topic.stream ? `  [${topic.stream}]` : ''}`,
      )
      if (bLabel && ref?.book.part) console.log(`             Book: ${bLabel}`)
      if (chTitle && chTitle !== topic.title) console.log(`             NCERT title: ${chTitle}`)
      if (link) console.log(`             ${link}`)
    }
  }
}

console.log(`\n${topics.length} topics · ${ncertBooks.length} NCERT books referenced`)
if (missing) {
  console.error(`${missing} class/subject pairs have no NCERT book mapped`)
  process.exit(1)
}
