import type { Language } from '../types/language'
import { featuresMatch } from '../types/feature'
import { topicSlug } from '../types/topic'
import ArrowIcon from './ArrowIcon'
import TechnologyIcon from './TechnologyIcon'

type LanguageCardProps = {
  language: Language
  available: boolean
  libraries: Language[]
  highlightedFeature: string | null
  onHoverFeature: (feature: string | null) => void
  onFocusFeature: (feature: string | null) => void
}

function LanguageCard({ language, available, libraries, highlightedFeature, onHoverFeature, onFocusFeature }: LanguageCardProps) {
  return (
    <article
      className="language-card"
      style={{ '--language-accent': language.accent } as React.CSSProperties}
    >
      <div className="language-card__heading">
        <TechnologyIcon slug={language.slug} />
        <div>
          <p className="language-card__label">Language</p>
          <h2>{language.name}</h2>
        </div>
      </div>

      <p className="language-card__description">{language.description}</p>

      <ul className="language-card__topics" aria-label={`${language.name} topics`}>
        {language.topics.map((topic) => {
          const props = {
            className: featuresMatch(topic, highlightedFeature) ? 'feature-tag feature-tag--matched' : 'feature-tag',
            onMouseEnter: () => onHoverFeature(topic),
            onMouseLeave: () => onHoverFeature(null),
            onFocus: () => onFocusFeature(topic),
            onBlur: () => onFocusFeature(null),
          }
          return (
            <li key={topic}>
              {available ? (
                <a {...props} href={`#${language.slug}/${topicSlug(topic)}`} onClick={() => {
                  onHoverFeature(null)
                  onFocusFeature(null)
                }}>{topic}</a>
              ) : <span {...props} tabIndex={0} title="Cheatsheet coming soon">{topic}</span>}
            </li>
          )
        })}
      </ul>

      {available ? <a href={`#${language.slug}`} aria-label={`Browse ${language.name} cheatsheet`}>
        Browse cheatsheet <ArrowIcon />
      </a> : <p className="language-card__coming-soon">Cheatsheet coming soon</p>}
      {libraries.length > 0 && <section className="language-card__libraries" aria-label={`${language.name} libraries`}>
        <h3>Libraries &amp; frameworks</h3>
        {libraries.map((library) => (
          <a key={library.slug} href={`#${library.slug}`} style={{ '--library-accent': library.accent } as React.CSSProperties} aria-label={`Browse ${library.name} cheatsheet`}>
            <TechnologyIcon slug={library.slug} />
            <span><strong>{library.name.replace(/ \(.*\)$/, '')}</strong><small>{library.codeLanguage?.toUpperCase()} examples</small></span>
            <ArrowIcon />
          </a>
        ))}
      </section>}
    </article>
  )
}

export default LanguageCard
