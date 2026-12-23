import type { CheatsheetEntry } from '../../../../common/types/language'

export type ReactEntry = Required<Omit<CheatsheetEntry, 'files' | 'codeFile'>>
type Example = Omit<ReactEntry, 'topic' | 'context' | 'compatibility' | 'playground'>

export function defineEntries(topic: string, examples: Example[]): ReactEntry[] {
  return examples.map(example => ({
    ...example,
    topic,
    context: 'Run this standalone /App.tsx in the React TypeScript playground. UI output describes the initial render and expected browser interactions, not console output. Sandpack transpilation alone does not check types.',
    compatibility: 'React and React DOM 19.2.8, React 19 types, TypeScript strict with exactOptionalPropertyTypes and noUncheckedIndexedAccess, jsx react-jsx, ES2022 and DOM libraries. Effects and DOM interactions require a browser; SSR only produces initial markup.',
    playground: {
      files: { '/App.tsx': example.code },
      activeFile: '/App.tsx',
      template: 'react-ts',
      dependencies: { react: '19.2.8', 'react-dom': '19.2.8' },
    },
  }))
}

