import { useDeferredValue, useEffect, useState } from 'react'
import type { Lesson } from './catalog'
import type { Language } from '../common/types/language'
import { topicSlug } from '../common/types/topic'

export default function Search({ languages }: { languages: Language[] }) {
  const [query, setQuery] = useState('')
  const search = useDeferredValue(query.trim().toLowerCase())
  useEffect(() => {
    function focus(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        const input = document.querySelector<HTMLInputElement>('#guide-search')
        input?.focus()
        input?.select()
        input?.scrollIntoView({ block: 'center' })
      }
    }
    window.addEventListener('keydown',focus)
    return () => window.removeEventListener('keydown',focus)
  }, [])
  const results = search ? languages.flatMap((item) => item.entries.map((entry) => {
    const title = (entry.title ?? entry.topic).toLowerCase()
    const keywords = (entry.keywords ?? []).join(' ').toLowerCase()
    const body = `${item.name} ${entry.topic} ${title} ${entry.explanation} ${entry.details ?? ''} ${entry.output ?? ''} ${(entry as Lesson).practical ?? ''} ${entry.code} ${Object.values(entry.files ?? {}).join(' ')}`.toLowerCase()
    const score = title === search ? 4 : title.includes(search) ? 3 : keywords.includes(search) ? 2 : search.split(/\s+/).every(word => body.includes(word)) ? 1 : 0
    return { language: item, entry, score }
  })).filter((result) => result.score > 0).sort((a, b) => b.score - a.score) : []

  return (
  <div className="guide-search">
    <label htmlFor="guide-search">Search all guides · Ctrl / ⌘ K</label>
    <div className="guide-search__input">
      <input id="guide-search" type="search" value={query} placeholder="Try Laravel PATCH, Flutter state or 422" onChange={(event) => setQuery(event.target.value)} />
      {query && <button type="button" onClick={() => setQuery('')}>Clear</button>}
    </div>
    {search && <div className="search-results">
      <p role="status">{results.length} matching examples</p>
      {results.length === 0 && <p>Try a shorter term or a syntax keyword.</p>}
      <ul>
        {results.map(({ language: resultLanguage, entry }) => (
          <li key={entry.id}>
            <a href={`#${resultLanguage.slug}/${topicSlug(entry.topic)}/${entry.id}`} onClick={() => setQuery('')}>
              <strong>{entry.title}</strong><span>{resultLanguage.name} / {entry.topic}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>}
  </div>

  )
}
