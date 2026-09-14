import type { Language } from '../../../../common/types/language'
import { entries } from './entries'

export const react: Language = {
  slug: 'javascript/react',
  name: 'React (JavaScript)',
  parentSlug: 'javascript',
  codeLanguage: 'jsx',
  accent: '#61dafb',
  description: 'Build interactive interfaces with components, state, and reusable React hooks.',
  entries,
  topics: [...new Set(entries.map(entry => entry.topic))],
  topicGroups: [{ title: 'Hooks', topics: ['State', 'Effects', 'Refs', 'Custom Hooks'] }],
}
