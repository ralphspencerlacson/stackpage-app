import type { Language } from '../../common/types/language'
import { entries } from './entries'

export const dart: Language = {
  slug: 'dart',
  entries,
  name: 'Dart',
  description: 'A type-safe language for productive applications across platforms.',
  accent: '#40c4ff',
  topics: [...new Set(entries.map(entry => entry.topic))],
}
