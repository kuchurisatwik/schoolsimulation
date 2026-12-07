/**
 * Renders the quiz component for a sample topic and prints what a student
 * actually sees. This is the end-to-end proof that the options shown are the
 * authored ones rather than generated filler.
 */
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { InteractiveQuiz } from '../src/components/InteractiveQuiz'

const TOPIC = process.argv[2] ?? 'c7-phy-motion-and-time'

const html = renderToStaticMarkup(
  React.createElement(InteractiveQuiz, { topicId: TOPIC, topicTitle: TOPIC }),
)

const question = html.match(/class="quiz-question-text">([^<]*)</)?.[1] ?? '(none)'
const options = [...html.matchAll(/class="quiz-opt-text">([^<]*)</g)].map((m) => m[1])

console.log(`topic: ${TOPIC}\n`)
console.log(`Q: ${question}\n`)
options.forEach((o, i) => console.log(`  ${String.fromCharCode(65 + i)}. ${o}`))
console.log(`\n${options.length} options rendered`)
