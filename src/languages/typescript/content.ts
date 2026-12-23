import type { CheatsheetEntry } from '../../common/types/language'

export type TypeScriptEntry = Required<Omit<CheatsheetEntry, 'files' | 'codeFile'>>

type Example = Omit<TypeScriptEntry, 'topic' | 'context' | 'compatibility' | 'playground'>

export function defineEntries(topic: string, examples: Example[]): TypeScriptEntry[] {
  return examples.map(example => ({
    ...example,
    topic,
    context: 'Run this example on its own in a plain Sandpack TypeScript setup with /index.ts as the entry file; no React, packages, HTML elements, or other examples are needed. Sandpack transpiles and runs code, but successful execution does not establish type safety. Separately paste the code into https://www.typescriptlang.org/play and enable strict, exactOptionalPropertyTypes, and noUncheckedIndexedAccess with target ES2022 to check its types.',
    compatibility: 'TypeScript with strict, exactOptionalPropertyTypes, and noUncheckedIndexedAccess; ES2022 and DOM libraries. Runs in a modern browser console after TypeScript transpilation. Types are erased and provide no runtime enforcement; assertions are not validation.',
    playground: { files: { '/index.ts': example.code }, activeFile: '/index.ts' },
  }))
}

