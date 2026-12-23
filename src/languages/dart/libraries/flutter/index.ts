import type { Language } from '../../../../common/types/language'
import { entries } from './entries'

export const flutter: Language = {
  slug: 'dart/flutter',
  name: 'Flutter',
  parentSlug: 'dart',
  codeLanguage: 'dart',
  accent: '#54c5f8',
  description: 'Build apps with adaptive interfaces, shared state, authenticated APIs, pagination, storage, and tests.',
  entries,
  topics: [...new Set(entries.map(entry => entry.topic))],
  topicGroups: [
    { title: 'User interface', topics: ['Widgets', 'Layout', 'Responsive Layout', 'Theming', 'Lists', 'Forms', 'Dialogs', 'Animations'] },
    { title: 'App behavior', topics: ['State', 'Shared State', 'Lifecycle', 'Navigation'] },
    { title: 'Data and APIs', topics: ['Models', 'HTTP Requests', 'API Errors', 'Authentication', 'Pagination', 'Async Data', 'Local Storage'] },
    { title: 'Quality', topics: ['Testing'] },
  ],
}
