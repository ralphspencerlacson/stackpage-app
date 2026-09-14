import type { Language } from '../../../../common/types/language'
import { entries } from './entries'

export const react: Language = {
  slug: 'typescript/react',
  name: 'React (TypeScript)',
  parentSlug: 'typescript',
  codeLanguage: 'tsx',
  accent: '#61dafb',
  description: 'Learn React fundamentals with focused, independently runnable TypeScript components.',
  topics: [...new Set(entries.map(entry => entry.topic))],
  topicGroups: [{ title: 'Hooks', topics: ['State', 'Effects', 'Refs', 'Custom Hooks'] }],
  entries,
}
