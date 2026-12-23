import type { CheatsheetEntry } from '../../common/types/language'

export type PhpEntry = Required<Omit<CheatsheetEntry, 'playground' | 'files' | 'codeFile'>>

type Example = Omit<PhpEntry, 'topic' | 'context' | 'compatibility'>

export function defineEntries(topic: string, examples: Example[]): PhpEntry[] {
  return examples.map(example => ({
    ...example,
    topic,
    context: 'Run each complete sample independently as example.php with php example.php. Output shows stdout with LF line breaks; each sample ends its output with a newline. No web server, input, packages, or optional extensions are needed.',
    compatibility: 'PHP 8.2+ CLI. Each sample enables strict_types; this checks scalar type declarations, not operators or general variable assignments. PHP is not supported by the Sandpack playground.',
  }))
}

