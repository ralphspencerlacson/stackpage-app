import type { Language } from '../../common/types/language'
import { entries } from './entries'

export const php: Language = {
  slug: 'php',
  entries,
  name: 'PHP',
  description: 'Server-side essentials for expressive, practical web applications.',
  accent: '#777bb4',
  topics: [...new Set(entries.map(entry => entry.topic))],
}
