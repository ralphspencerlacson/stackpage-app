export type CheatsheetEntry = {
  id?: string
  title?: string
  topic: string
  explanation: string
  code: string
  codeFile?: string
  files?: Record<string, string>
  context?: string
  output?: string
  pitfall?: string
  details?: string
  source?: string
  syntax?: string
  keywords?: string[]
  exercise?: string
  compatibility?: string
  playground?: {
    files: Record<string, string>
    activeFile: string
    template?: 'react' | 'react-ts'
    dependencies?: Record<string, string>
  }
}

export type Language = {
  slug: string
  name: string
  description: string
  accent: string
  topics: string[]
  entries: CheatsheetEntry[]
  parentSlug?: string
  codeLanguage?: 'jsx' | 'tsx' | 'php' | 'dart'
  topicGroups?: { title: string; topics: string[] }[]
}
