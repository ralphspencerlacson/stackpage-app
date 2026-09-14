import type { Language } from '../../common/types/language'
import { entries } from './entries'

export const rust: Language = {
  slug: 'rust',
  entries,
  name: 'Rust',
  description: 'Reliable systems programming with memory safety and fearless concurrency.',
  accent: '#ce6b45',
  topics: [
    'Variables and Data Types',
    'Operators',
    'Control Flow',
    'Functions',
    'Ownership',
    'References and Borrowing',
    'Structs and Enums',
    'Pattern Matching',
    'Collections',
    'Traits and Generics',
    'Modules and Crates',
    'Error Handling',
  ],
}
