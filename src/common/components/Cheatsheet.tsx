import { lazy, Suspense, useDeferredValue, useState } from 'react'
import type { Language } from '../types/language'
import CodeBlock from './CodeBlock/CodeBlock'
import ArrowIcon from './ArrowIcon'
import TechnologyIcon from './TechnologyIcon'
import PlaygroundBoundary from './Playground/PlaygroundBoundary'
import { topicSlug } from '../types/topic'
import './Cheatsheet.css'

const Playground = lazy(() => import('./Playground/Playground'))

export default function Cheatsheet({ language, feature, entryId, languages }: {
  language: Language
  feature?: string
  entryId?: string
  languages: Language[]
}) {
  const [query, setQuery] = useState('')
  const [openExample, setOpenExample] = useState<string | null>(null)
  const search = useDeferredValue(query.trim().toLowerCase())
  const selectedTopic = language.topics.find((topic) => topicSlug(topic) === feature) ?? language.topics[0]
  const entries = language.entries.filter((entry) => entry.topic === selectedTopic)
  const selectedEntry = entries.find((entry) => entry.id === entryId)
  const selectedIndex = entries.findIndex((entry) => entry.id === entryId)
  const topicIndex = language.topics.indexOf(selectedTopic)
  const groups = language.topicGroups ?? []
  const ungroupedTopics = language.topics.filter((topic) => !groups.some((group) => group.topics.includes(topic)))
  const href = (id?: string) => `#${language.slug}/${topicSlug(selectedTopic)}${id ? `/${id}` : ''}`
  const results = search ? languages.flatMap((item) => item.entries.map((entry) => {
    const title = (entry.title ?? entry.topic).toLowerCase()
    const keywords = (entry.keywords ?? []).join(' ').toLowerCase()
    const body = `${entry.topic} ${entry.explanation} ${entry.details ?? ''} ${entry.code}`.toLowerCase()
    const score = title === search ? 4 : title.includes(search) ? 3 : keywords.includes(search) ? 2 : body.includes(search) ? 1 : 0
    return { language: item, entry, score }
  })).filter((result) => result.score > 0).sort((a, b) => b.score - a.score) : []

  function renderTopic(topic: string) {
    return (
      <li key={topic}>
        <a href={`#${language.slug}/${topicSlug(topic)}`} aria-current={topic === selectedTopic && !entryId ? 'page' : undefined} className={topic === selectedTopic ? 'feature-navigation__selected' : undefined}>
          {topic}
        </a>
        {topic === selectedTopic && <ul className="concept-navigation" aria-label={`${topic} concepts`}>
          <li><a href={href()} aria-current={!entryId ? 'location' : undefined}>Quick reference</a></li>
          {entries.map((entry) => <li key={entry.id}>
            <a href={href(entry.id)} aria-current={entryId === entry.id ? 'location' : undefined}>{entry.title}</a>
          </li>)}
        </ul>}
      </li>
    )
  }

  return (
    <div className="cheatsheet-layout">
      <aside className="feature-sidebar">
        <a href="#"><ArrowIcon direction="left" /> All languages</a>
        <h2 className="guide-heading"><TechnologyIcon slug={language.slug} /><span>{language.name}</span></h2>
        <label className="guide-selector">
          Guide
          <select value={language.slug} onChange={(event) => { window.location.hash = event.target.value }}>
            <optgroup label="Languages">
              {languages.filter((guide) => !guide.parentSlug).map((guide) => <option key={guide.slug} value={guide.slug}>{guide.name}</option>)}
            </optgroup>
            <optgroup label="Libraries">
              {languages.filter((guide) => guide.parentSlug).map((guide) => <option key={guide.slug} value={guide.slug}>{guide.name}</option>)}
            </optgroup>
          </select>
        </label>
        {language.parentSlug && <a className="parent-guide" href={`#${language.parentSlug}`}><ArrowIcon direction="left" /> Language fundamentals</a>}
        <p className="eyebrow">{language.parentSlug ? 'React essentials' : 'Everyday basics'}</p>
        <nav aria-label={`${language.name} features`}>
          <ul className="feature-navigation">
            {ungroupedTopics.map(renderTopic)}
            {groups.map((group) => (
              <li key={group.title}>
                <div className="topic-group">
                  <h3>{group.title}</h3>
                  <ul>{group.topics.map(renderTopic)}</ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>
        <label className="mobile-feature-select">
          Choose a feature
          <select value={topicSlug(selectedTopic)} onChange={(event) => {
            window.location.hash = `${language.slug}/${event.target.value}`
          }}>
            {ungroupedTopics.map((topic) => <option key={topic} value={topicSlug(topic)}>{topic}</option>)}
            {groups.map((group) => <optgroup key={group.title} label={group.title}>
              {group.topics.map((topic) => <option key={topic} value={topicSlug(topic)}>{topic}</option>)}
            </optgroup>)}
          </select>
        </label>
        <label className="mobile-feature-select mobile-concept-select">
          Concept in {selectedTopic}
          <select value={entries.some((entry) => entry.id === entryId) ? entryId : ''} onChange={(event) => {
            window.location.hash = href(event.target.value || undefined)
          }}>
            <option value="">Quick reference</option>
            {entries.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
          </select>
        </label>
      </aside>

      <section className="cheatsheet" aria-labelledby="cheatsheet-title">
        <div className="guide-search">
          <label htmlFor="guide-search">Search all {languages.length} language and library guides</label>
          <div className="guide-search__input">
            <input id="guide-search" type="search" value={query} placeholder="Try const, filter, or optional properties" onChange={(event) => setQuery(event.target.value)} />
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

        <p className="eyebrow">{language.name} / {topicIndex + 1} of {language.topics.length}</p>
        <h1 id="cheatsheet-title" tabIndex={-1}>{selectedEntry?.title ?? selectedTopic}</h1>
        {selectedEntry && <a href={href()}><ArrowIcon direction="left" /> {selectedTopic} quick reference</a>}
        {feature && !language.topics.some((topic) => topicSlug(topic) === feature) &&
          <p role="status">That feature is not in the current basics guide. Choose a feature from the navigation.</p>}
        {entryId && !entries.some((entry) => entry.id === entryId) && <p role="status">That example is not available here. Browse the current examples below.</p>}
        {!selectedEntry && <p>Choose a concept below or from the sidebar to open its explanation and example.</p>}

        {!selectedEntry && <section className="quick-reference" aria-labelledby="reference-title">
          <h2 id="reference-title">Quick Reference</h2>
          <p className="reference-hint">{entries.length} concepts. Choose a title for the full example and explanation.</p>
          <div className="reference-scroll" tabIndex={0} role="region" aria-label="Quick reference table">
            <table>
              <thead><tr><th scope="col">Concept &amp; Syntax</th><th scope="col">When to use it</th></tr></thead>
              <tbody>{entries.map((entry) => <tr key={entry.id}>
                <td>
                  <a className="reference-title" href={href(entry.id)}>{entry.title} <ArrowIcon /></a>
                   <CodeBlock code={entry.syntax ?? entry.code} language={language.codeLanguage ?? language.slug} compact />
                </td>
                <td>{entry.explanation}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </section>}

        {(selectedEntry ? [selectedEntry] : []).map((entry) => (
          <article className="cheatsheet-entry" key={entry.id} id={entry.id} tabIndex={-1}>
            <p>{entry.explanation}</p>
            {entry.context && <p className="entry-context"><strong>Run it:</strong> {entry.context}</p>}
            <CodeBlock code={entry.code} language={language.codeLanguage ?? language.slug} />
            {entry.output && <div className="entry-output"><h3>Expected Result</h3><pre>{entry.output}</pre></div>}
            {entry.details && <details><summary>Understand the concept</summary><p>{entry.details}</p></details>}
            {entry.pitfall && <div className="entry-pitfall"><h3>Common Mistake</h3><p>{entry.pitfall}</p></div>}
            {entry.exercise && <div className="entry-exercise"><h3>Try This Change</h3><p>{entry.exercise}</p></div>}
            {entry.playground && <div className="entry-playground">
              <button type="button" aria-expanded={openExample === entry.id} onClick={() => setOpenExample(openExample === entry.id ? null : entry.id!)}>
                {openExample === entry.id ? 'Close playground' : 'Try it yourself'}
              </button>
              {openExample === entry.id && <PlaygroundBoundary key={entry.id}>
                <Suspense fallback={<p role="status">Loading playground...</p>}>
                  <Playground language={language.codeLanguage ?? language.slug} {...entry.playground} />
                </Suspense>
              </PlaygroundBoundary>}
            </div>}
            {entry.compatibility && <p className="entry-context"><strong>Compatibility:</strong> {entry.compatibility}</p>}
            {entry.source && <a className="entry-source" href={entry.source}>Read the documentation <ArrowIcon /></a>}
          </article>
        ))}
        {selectedEntry ? <nav className="topic-pagination" aria-label="Adjacent concepts">
          {selectedIndex > 0 && <a href={href(entries[selectedIndex - 1].id)}><ArrowIcon direction="left" /> {entries[selectedIndex - 1].title}</a>}
          {selectedIndex < entries.length - 1 && <a href={href(entries[selectedIndex + 1].id)}>{entries[selectedIndex + 1].title} <ArrowIcon /></a>}
        </nav> : <nav className="topic-pagination" aria-label="Adjacent features">
          {topicIndex > 0 && <a href={`#${language.slug}/${topicSlug(language.topics[topicIndex - 1])}`}><ArrowIcon direction="left" /> {language.topics[topicIndex - 1]}</a>}
          {topicIndex < language.topics.length - 1 && <a href={`#${language.slug}/${topicSlug(language.topics[topicIndex + 1])}`}>{language.topics[topicIndex + 1]} <ArrowIcon /></a>}
        </nav>}
      </section>
    </div>
  )
}
