import { useState } from 'react'
import { Highlight, themes } from 'prism-react-renderer'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-tsx'
import 'prismjs/components/prism-markup-templating'
import 'prismjs/components/prism-php'
import 'prismjs/components/prism-dart'
import './CodeBlock.css'

export default function CodeBlock({ code, language, compact = false }: { code: string; language: string; compact?: boolean }) {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setStatus('Copied to clipboard.')
    } catch {
      setStatus('Copy unavailable. Select and copy the code manually.')
    }
  }

  return (
    <div className={compact ? 'code-block code-block--compact' : 'code-block'}>
      {!compact && <div className="code-block__toolbar">
        <span>{language}</span>
        <button type="button" onClick={copy} aria-label="Copy code example">Copy code</button>
      </div>}
      <Highlight prism={Prism} theme={themes.vsDark} code={code.trimEnd()} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={className} style={style} tabIndex={0} aria-label={`${language} code example`}>
            <code>
              {tokens.map((line, index) => (
                <div key={index} {...getLineProps({ line })}>
                  {line.map((token, tokenIndex) => (
                    <span key={tokenIndex} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
      {!compact && <p className="code-block__status" role="status">{status}</p>}
    </div>
  )
}
