import type { CheatsheetEntry, Language } from '../common/types/language'
import { topicSlug } from '../common/types/topic'

export type Lesson = CheatsheetEntry & { mode?: string; related?: string[]; practical?: string }
export type Row = [topic: string, title: string, explanation: string, code: string, output: string, pitfall: string, practical?: string]

export function lessons(prefix: string, mode: string, rows: Row[]): Lesson[] {
  return rows.map(([topic, title, explanation, code, output, pitfall, practical]) => ({
    id: prefix + '-' + topicSlug(title).replace(/-$/, ''), topic, title, explanation, code,
    syntax: code, output, pitfall, practical, mode,
  }))
}

export function extend(guide: Language, extra: Lesson[]): Language {
  const combined = [...guide.entries, ...extra]
  const topics = [...new Set(combined.map(item => item.topic))]
  const grouped = guide.topicGroups?.flatMap(group => group.topics) ?? []
  const newTopics = topics.filter(topic => !guide.topics.includes(topic))
  const topicGroups = grouped.length && newTopics.length
    ? [...guide.topicGroups!, { title: 'More patterns', topics: newTopics }]
    : guide.topicGroups
  return { ...guide, topicGroups, topics, entries: topics.flatMap(topic => combined.filter(item => item.topic === topic)) }
}

export function reference(slug: string, name: string, description: string, entries: Lesson[]): Language {
  return { slug, name, description, entries, accent: '#b6f36b', topics: [...new Set(entries.map(item => item.topic))] }
}
