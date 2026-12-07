/**
 * Validates the authored quiz banks.
 *
 * A quiz can typecheck perfectly and still be broken as a quiz: duplicate
 * options, an out-of-range answer index, or — the classic tell — a correct
 * answer that is conspicuously longer than every distractor, which lets a
 * student score well without knowing anything.
 *
 * Run with: npx tsx scripts/quiz-audit.ts
 */
import { quizByTopic } from '../src/data/quiz'
import { topics } from '../src/data/topics/index'
import { createRandom } from '../src/simulation-engine/physics'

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

const topicIds = new Set(topics.map((t) => t.id))

console.log('--- Coverage ---')
const uncovered = topics.filter((t) => (quizByTopic[t.id]?.length ?? 0) === 0)
if (uncovered.length > 0) {
  for (const t of uncovered) err(`${t.id} has no quiz questions`)
} else {
  console.log(`  ✓ all ${topics.length} topics have a bank`)
}
for (const key of Object.keys(quizByTopic)) {
  if (!topicIds.has(key)) err(`quiz bank "${key}" matches no topic`)
}

console.log('\n--- Question integrity ---')
let total = 0
const seenGlobally = new Map<string, string>()

for (const [topicId, questions] of Object.entries(quizByTopic)) {
  const seenHere = new Set<string>()

  for (const q of questions) {
    total += 1
    const where = `${topicId} — "${q.question.slice(0, 58)}…"`

    if (q.options.length !== 4) err(`${where} has ${q.options.length} options, expected 4`)
    if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      err(`${where} has correctIndex ${q.correctIndex}, out of range`)
    }
    if (!q.explanation || q.explanation.trim().length < 20) {
      err(`${where} has no usable explanation`)
    }

    const normalised = q.options.map((o) => o.trim().toLowerCase())
    if (new Set(normalised).size !== normalised.length) {
      err(`${where} has duplicate options`)
    }
    for (const option of q.options) {
      if (!option || option.trim().length === 0) err(`${where} has an empty option`)
    }

    if (seenHere.has(q.question)) err(`${where} is duplicated within its own topic`)
    seenHere.add(q.question)

    const prior = seenGlobally.get(q.question)
    if (prior && prior !== topicId) {
      warn(`identical question in ${prior} and ${topicId}: "${q.question.slice(0, 50)}…"`)
    }
    seenGlobally.set(q.question, topicId)

    // The length tell: if the answer is much longer than every distractor, a
    // student can pick it without understanding the topic at all.
    const correct = q.options[q.correctIndex] ?? ''
    const others = q.options.filter((_, i) => i !== q.correctIndex)
    const longestOther = Math.max(...others.map((o) => o.length))
    if (correct.length > longestOther * 1.9 && correct.length - longestOther > 28) {
      warn(`${where}\n      answer is ${correct.length} chars vs ${longestOther} for the longest distractor`)
    }

    // A distractor that gives itself away.
    for (const option of others) {
      if (/^(none of|all of|cannot be determined)/i.test(option.trim())) {
        warn(`${where}\n      weak distractor: "${option}"`)
      }
    }
  }
}

console.log(`  checked ${total} questions across ${Object.keys(quizByTopic).length} topics`)

// The shuffle must not favour a position. An earlier implementation used a
// plain LCG whose multiply overflowed float precision, destroying the low bits
// the shuffle indexes with — 52% of answers landed on B, so a student who
// always picked B scored 52% knowing nothing. Guard against that returning.
console.log('\n--- Answer position balance ---')
const positions = [0, 0, 0, 0]
let shuffled = 0
for (const questions of Object.values(quizByTopic)) {
  for (const q of questions) {
    let seed = 0x811c9dc5
    for (const ch of q.question) seed = Math.imul(seed ^ ch.charCodeAt(0), 0x01000193)
    const random = createRandom(seed)
    const order = q.options.map((option, index) => ({ option, index }))
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    positions[order.findIndex((e) => e.index === q.correctIndex)] += 1
    shuffled += 1
  }
}
const ideal = shuffled / 4
console.log(
  '  ' + positions.map((c, i) => `${String.fromCharCode(65 + i)} ${((c / shuffled) * 100).toFixed(1)}%`).join('   '),
)
for (const [i, count] of positions.entries()) {
  // Allow a generous band; we are catching a broken generator, not noise.
  if (count < ideal * 0.7 || count > ideal * 1.3) {
    err(`answer position ${String.fromCharCode(65 + i)} holds ${count} of ${shuffled} answers — the shuffle is biased`)
  }
}

console.log('')
if (errors === 0 && warnings === 0) {
  console.log('QUIZ BANK CLEAN')
} else {
  console.log(`${errors} error(s), ${warnings} warning(s)`)
  if (errors > 0) process.exitCode = 1
}
