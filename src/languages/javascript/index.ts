import type { Language } from '../../common/types/language'
import { entries } from './entries'

export const javascript: Language = {
  slug: 'javascript',
  entries,
  name: 'JavaScript',
  description: 'The language of the web, from browser APIs to asynchronous applications.',
  accent: '#f7df1e',
  topics: [...new Set(entries.map(entry => entry.topic))],
}
