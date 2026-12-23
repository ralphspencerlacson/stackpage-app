import type { CheatsheetEntry } from '../../../../common/types/language'

export type FlutterEntry = Required<Omit<CheatsheetEntry, 'playground' | 'files' | 'codeFile'>> & Pick<CheatsheetEntry, 'files' | 'codeFile'>

