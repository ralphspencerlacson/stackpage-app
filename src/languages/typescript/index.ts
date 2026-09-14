import type { Language } from '../../common/types/language'
import { entries } from './entries'

export const typescript: Language = {
  slug: 'typescript',
  entries,
  name: 'TypeScript',
  description: 'JavaScript with static types for safer, more maintainable applications.',
  accent: '#3178c6',
  topics: [...new Set(entries.map(e => e.topic))],
}
