import type { CheatsheetEntry } from '../../../../common/types/language'

export type ReactEntry = Required<Omit<CheatsheetEntry, 'files' | 'codeFile'>>

export function content(entry: Omit<ReactEntry, 'playground'>): ReactEntry {
  return {
    ...entry,
    playground: {
      files: { '/App.js': entry.code },
      activeFile: '/App.js',
      template: 'react',
      dependencies: { react: '19.2.8', 'react-dom': '19.2.8' },
    },
  }
}

