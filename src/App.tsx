import { useEffect, useState } from 'react'
import Cheatsheet from './common/components/Cheatsheet'
import LanguageCard from './common/components/LanguageCard'
import { rust } from './languages'
import { guides, languages, libraries, references } from './reference/expand'
import Search from './reference/Search'
import { Shelf } from './reference/Reader'
import { topicSlug } from './common/types/topic'
import './App.css'

const catalog = [...languages, rust]

function App() {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null)
  const [focusedFeature, setFocusedFeature] = useState<string | null>(null)
  const [hash, setHash] = useState(() => window.location.hash)
  const segments = hash.slice(1).split('/')
  const library = libraries.find((item) => item.slug === segments.slice(0, 2).join('/'))
  const slug = library?.slug ?? segments[0]
  const requestedFeature = segments[library ? 2 : 1]
  const entryId = segments[library ? 3 : 2]
  const legacyFeatures: Record<string, string> = {
    'variables-and-data-types': 'variables',
    'control-flow': 'conditionals',
    'arrays-and-objects': 'arrays',
    'arrays-and-tuples': 'arrays',
    'objects-and-interfaces': 'objects',
    'strings-and-numbers': 'strings',
  }
  const nativeFeatures: Record<string, string> = slug === 'dart'
    ? { arrays: 'lists', objects: 'classes-and-objects', 'arrays-and-objects': 'lists' }
    : slug === 'php' ? { objects: 'classes-and-objects' } : {}
  const language = guides.find(item => item.slug === slug)
  const feature = language?.topics.some(topic => topicSlug(topic) === requestedFeature)
    ? requestedFeature
    : nativeFeatures[requestedFeature] ?? nativeFeatures[legacyFeatures[requestedFeature]] ?? legacyFeatures[requestedFeature] ?? requestedFeature

  useEffect(() => {
    function handleHashChange() {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (language) {
      document.querySelector('.cheatsheet')?.scrollTo(0, 0)
      const target = document.getElementById(entryId ?? 'cheatsheet-title')
      target?.focus({ preventScroll: true })
      if (entryId) target?.scrollIntoView({ block: 'start' })
    }
    document.title = language ? `${language.name} Cheatsheet | Stackpage` : 'Stackpage | Programming Reference'
  }, [language, feature, entryId])

  return (
    <main className={language ? 'guide-page' : undefined}>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Stackpage home">
          <img src="/brand/stackpage-icon.png" alt="" width="36" height="36" />
          <span>Stackpage</span>
        </a>
        <p>Programming language reference</p>
      </header>

      {language ? (
        <Cheatsheet key={slug} language={language} feature={feature} entryId={entryId} languages={guides} />
      ) : (
        <>
          <section className="intro" aria-labelledby="page-title">
            <p className="eyebrow">Always learning. One growing reference.</p>
            <h1 id="page-title">Syntax, patterns, and answers when memory fails.</h1>
            <p className="intro__copy">
              A personal collection of programming languages, libraries, and practical examples.
              More guides added as I learn.
            </p>
            <p className="feature-hint">Hover or focus a feature to highlight matching concepts across languages.</p>
            <div className="home-search"><Search languages={guides} /></div>
            <nav className="reference-links" aria-label="Developer references">{references.map(item =>
              <a key={item.slug} href={'#' + item.slug}>{item.name} →</a>)}</nav>
            <Shelf guides={guides} />
          </section>

          <section className="language-grid" aria-label="Programming languages">
            {catalog.map((language) => (
              <LanguageCard
                key={language.slug}
                language={language}
                available={languages.includes(language)}
                libraries={libraries.filter((library) => library.parentSlug === language.slug)}
                highlightedFeature={hoveredFeature ?? focusedFeature}
                onHoverFeature={setHoveredFeature}
                onFocusFeature={setFocusedFeature}
              />
            ))}
          </section>
        </>
      )}
    </main>
  )
}

export default App
