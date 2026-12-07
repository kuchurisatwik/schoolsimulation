import { getSubject } from '../data'
import type { Topic } from '../data/types'

/** The strand a class 6–10 Science chapter belongs to. */
export function StreamChip({ topic }: { topic: Topic }) {
  if (!topic.stream) return null
  const subject = getSubject(topic.stream)
  if (!subject) return null
  return (
    <span
      className="chip chip--accent"
      style={{ ['--accent-color' as string]: subject.accent }}
      title={`${subject.name} strand of the Science book`}
    >
      {subject.name}
    </span>
  )
}
