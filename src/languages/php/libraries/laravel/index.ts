import type { Language } from '../../../../common/types/language'
import { entries } from './entries'

export const laravel: Language = {
  slug: 'php/laravel',
  name: 'Laravel',
  parentSlug: 'php',
  codeLanguage: 'php',
  accent: '#ff2d20',
  description: 'Build JSON APIs with Sanctum authentication, validation, Eloquent, pagination, and background jobs.',
  entries,
  topics: [...new Set(entries.map(entry => entry.topic))],
  topicGroups: [
    { title: 'API basics', topics: ['API Setup', 'Routing', 'Controllers', 'Requests', 'Validation', 'API Resources', 'Pagination'] },
    { title: 'Access and security', topics: ['Authentication', 'Authorization', 'Middleware', 'Rate Limiting'] },
    { title: 'Database', topics: ['Migrations', 'Eloquent Models', 'Relationships', 'Transactions'] },
    { title: 'Services and reliability', topics: ['File Uploads', 'Caching', 'Queues', 'Error Handling', 'Testing'] },
  ],
}
