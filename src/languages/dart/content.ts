import type { CheatsheetEntry } from '../../common/types/language'

export type DartEntry = Required<Omit<CheatsheetEntry, 'playground' | 'files' | 'codeFile'>>

type Example = Omit<DartEntry, 'topic' | 'context' | 'compatibility'>

export function defineEntries(topic: string, examples: Example[]): DartEntry[] {
  return examples.map(example => ({
    ...example,
    topic,
    context: 'Run this complete example on its own with dart run example.dart, or paste it into the official https://dartpad.dev editor and select Run. No packages or other examples are needed. Sandpack cannot execute Dart.',
    compatibility: 'Dart 3+ with sound null safety; uses only the automatically imported dart:core library. Works with the Dart SDK or DartPad. Runtime type names and numeric representation can differ between native and web targets; use is checks for program logic.',
  }))
}

