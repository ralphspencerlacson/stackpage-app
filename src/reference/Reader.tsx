import { useEffect, useState } from 'react'
import type { Language } from '../common/types/language'
import type { Lesson } from './catalog'
import { topicSlug } from '../common/types/topic'
import CodeBlock from '../common/components/CodeBlock/CodeBlock'
import './reader.css'

type Item = { language: Language; entry: Lesson }
const url = ({ language, entry }: Item) => '#' + language.slug + '/' + topicSlug(entry.topic) + '/' + entry.id
function saved(key: string): string[] {
  try {
    const list = JSON.parse(localStorage.getItem('stackpage.' + key) ?? '[]')
    return Array.isArray(list) ? list.filter(v => typeof v === 'string') : []
  } catch { return [] }
}
function write(key: string, list: string[]) {
  try { localStorage.setItem('stackpage.' + key, JSON.stringify(list)) } catch { return false }
  return true
}

export function Shelf({ guides }: { guides: Language[] }) {
  const items = guides.flatMap(language => language.entries.map(entry => ({ language, entry })))
  return <div className="shelf">{['bookmarks', 'recent'].map(key => {
    const links = saved(key).map(hash => items.find(item => url(item) === hash)).filter(item => !!item)
    return links.length > 0 && <details key={key}><summary>{key === 'bookmarks' ? 'Bookmarks' : 'Recently viewed'} ({links.length})</summary>
      {links.map(item => <a key={url(item)} href={url(item)}>{item.language.name} · {item.entry.title}</a>)}
    </details>
  })}</div>
}

export function Reader({ entry, language, guides }: Item & { guides: Language[] }) {
  const hash = url({ entry, language })
  const [marked, setMarked] = useState(() => saved('bookmarks').includes(hash))
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    write('recent', [hash, ...saved('recent').filter(h => h !== hash)].slice(0, 10))
  }, [hash])
  const [view, setView] = useState('Example')
  const [active, setActive] = useState('')
  const special = ['compare','troubleshooting'].includes(language.slug)
  const stack = language.slug === 'full-stack'
  const files = Object.entries({ [entry.codeFile ?? 'Example']: entry.code, ...entry.files })
  const mode = entry.mode ?? language.codeLanguage ?? language.slug
  const matching = guides.flatMap(g => g.entries.map(e => ({ language:g, entry:e })))
    .filter(i => i.entry.id !== entry.id)
  const related = matching.map(item => {
    const e = item.entry
    const exact = entry.related?.includes(e.id!)
    const common = e.topic === entry.topic
    const words = (entry.title ?? '').toLowerCase().split(/\W+/).filter(w => w.length > 4)
    const overlap = words.filter(w => e.title?.toLowerCase().includes(w)).length
    return { item, score: exact ? 100 : (common ? 4 : 0) + overlap * 2 + (common && item.language !== language ? 1 : 0) }
  }).filter(r => r.score > 0).sort((a,b) => b.score - a.score).slice(0,4)
  const practical = entry.practical || entry.files || entry.exercise || entry.details || entry.pitfall
  const syntax = entry.syntax && entry.syntax !== entry.code ? entry.syntax : undefined
  function mark() {
    const list = saved('bookmarks').filter(h => h !== hash)
    if (!marked) list.unshift(hash)
    if (write('bookmarks', list)) setMarked(!marked)
    else setFailed(true)
  }
  return <>
    <div className="reader-tools">
      {!special && language.slug !== 'commands' && [...(syntax ? ['Syntax'] : []),'Example', ...(practical ? ['Real-world'] : [])].map(label =>
        <button type="button" key={label} aria-pressed={view === label} onClick={() => setView(label)}>{label}</button>)}
      <button type="button" className="bookmark" aria-pressed={marked} onClick={mark}>{marked ? '★ Saved' : '☆ Bookmark'}</button>
    </div>
    {failed && <p role="status">Browser storage is unavailable.</p>}
    {special ? <>
      <h3>{language.slug === 'compare' ? entry.context : 'Failing example'}</h3>
      <CodeBlock code={entry.code} language={mode} />
      <h3>{language.slug === 'compare' ? entry.details : 'Correction'}</h3>
      <CodeBlock code={entry.practical!} language={mode} />
    </> : view === 'Syntax' ? <CodeBlock code={entry.syntax ?? entry.code} language={mode} /> :
    view === 'Example' ? <>
      {entry.context && <p className="entry-context"><strong>Run it</strong> · {entry.context}</p>}
      {stack && <pre className="request">{entry.practical}</pre>}
      {files.map(([name, code]) => <CodeBlock key={name} filename={name === 'Example' ? undefined : name} language={fileMode(name,mode)} code={code} />)}
    </> : <>
      {entry.files && <div className="file-browser">
        <div>{files.map(([name]) => <button key={name} aria-pressed={(active || files[0][0]) === name} onClick={() => setActive(name)}>{name}</button>)}</div>
        {files.filter(([name]) => name === (active || files[0][0])).map(([name,code]) => <CodeBlock key={name} filename={name} code={code} language={fileMode(name,mode)} />)}
      </div>}
      {entry.practical && <pre className="request">{entry.practical}</pre>}
      {!entry.files && <>
        {entry.details && <p>{entry.details}</p>}
        {entry.exercise && <p><strong>Apply it</strong> · {entry.exercise}</p>}
        {entry.pitfall && <p><strong>Check before shipping</strong> · {entry.pitfall}</p>}
        {related[0] && <a href={url(related[0].item)}>Explore {related[0].item.entry.title} →</a>}
      </>}
    </>}
    {view === 'Example' && <>
      {entry.output && <div className="entry-output"><h3>Expected Result</h3><pre>{entry.output}</pre></div>}
      {entry.details && language.slug !== 'compare' && <details><summary>Understand the concept</summary><p>{entry.details}</p></details>}
      {entry.pitfall && <div className="entry-pitfall"><h3>Common Mistake</h3><p>{entry.pitfall}</p></div>}
      {entry.exercise && <div className="entry-exercise"><h3>Try This Change</h3><p>{entry.exercise}</p></div>}
    </>}
    {!!related.length && <details className="related"><summary>Related concepts</summary>
      {related.map(({item}) => <a key={url(item)} href={url(item)}>{item.language.name} · {item.entry.title}</a>)}
    </details>}
  </>
}

function fileMode(name: string, fallback: string) {
  if (name.endsWith('.php')) return 'php'
  if (name.endsWith('.dart')) return 'dart'
  return fallback
}
