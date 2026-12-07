import type { Topic } from '../types'
import { class6Topics } from './class6'
import { class7Topics } from './class7'
import { class8Topics } from './class8'
import { class9Topics } from './class9'
import { class10Topics } from './class10'
import { class11Topics } from './class11'
import { class12Topics } from './class12'

/**
 * All topic content. To add a topic: append it to the right class file —
 * the class page, subject page, search index and counts all pick it up.
 */
export const topics: Topic[] = [
  ...class6Topics,
  ...class7Topics,
  ...class8Topics,
  ...class9Topics,
  ...class10Topics,
  ...class11Topics,
  ...class12Topics,
]
