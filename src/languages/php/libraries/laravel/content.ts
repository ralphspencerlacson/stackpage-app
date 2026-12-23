import type { CheatsheetEntry } from '../../../../common/types/language'

export type LaravelEntry = Required<Omit<CheatsheetEntry, 'playground' | 'files' | 'codeFile'>> & Pick<CheatsheetEntry, 'files' | 'codeFile'>

