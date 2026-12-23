import type { CheatsheetEntry } from '../../common/types/language'

export type JavaScriptEntry = Required<Omit<CheatsheetEntry, 'files' | 'codeFile'>>

type Example = Required<Omit<JavaScriptEntry, 'topic' | 'context' | 'playground'>>

export function defineEntries(topic: string, examples: Example[]): JavaScriptEntry[] {
  return examples.map(example => ({
    ...example,
    topic,
    context: 'Run this complete sample independently in a modern JavaScript console or playground. No imports, DOM, or setup are needed. Output lists only console.log lines, not console evaluation results.',
    playground: { files: { '/index.js': example.code }, activeFile: '/index.js' },
  }))
}

