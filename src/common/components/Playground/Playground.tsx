import { useState } from 'react'
import type { CheatsheetEntry } from '../../types/language'
import {
  SandpackCodeEditor,
  SandpackConsole,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
} from '@codesandbox/sandpack-react'
import './Playground.css'

type PlaygroundProps = NonNullable<CheatsheetEntry['playground']> & {
  language: string
}

function PlaygroundContent({ onReset }: { onReset: () => void }) {
  const { sandpack } = useSandpack()
  const [starting, setStarting] = useState(false)
  const [runError, setRunError] = useState('')

  async function run() {
    setStarting(true)
    setRunError('')
    try {
      await sandpack.runSandpack()
    } catch {
      setRunError('Could not start the hosted sandbox. Check your connection and try Run again, or reset the example.')
    } finally {
      setStarting(false)
    }
  }

  const error = runError || (sandpack.status === 'timeout'
    ? 'The hosted sandbox timed out. Check your connection or content blocker, then try Run again or reset the example.'
    : sandpack.error?.message)

  return (
    <>
      <div className="playground__toolbar">
        <div className="playground__actions">
          <button type="button" onClick={run} disabled={starting}>Run</button>
          <button type="button" onClick={onReset}>Reset example</button>
        </div>
        <span role="status">
          {starting ? 'Starting sandbox...' : sandpack.status === 'idle' || sandpack.status === 'initial'
            ? 'Press Run to execute.' : 'Edits apply only when you press Run.'}
        </span>
      </div>
      {error && <p className="playground__error" role="alert">{error}</p>}
      <div className="playground__panels">
        <section className="playground__editor" aria-label="Example code editor">
          <h3>Code</h3>
          <SandpackCodeEditor showTabs showLineNumbers showRunButton={false} />
        </section>
        <div className="playground__output">
          <section aria-label="Example console">
            <h3>Console</h3>
            <SandpackConsole
              showHeader
              showSyntaxError
              showSetupProgress
              showRestartButton={false}
              resetOnPreviewRestart
              maxMessageCount={200}
            />
          </section>
          <section aria-label="Example preview">
            <h3>Preview</h3>
            {/* Keep the iframe mounted so Run has a registered client to execute. */}
            <SandpackPreview
              showNavigator={false}
              showRefreshButton={false}
              showRestartButton={false}
              showOpenInCodeSandbox={false}
              showOpenNewtab={false}
              showSandpackErrorOverlay
            />
          </section>
        </div>
      </div>
    </>
  )
}

export default function Playground({ language, files, activeFile, template, dependencies }: PlaygroundProps) {
  const [revision, setRevision] = useState(0)
  const isTypeScript = ['ts', 'tsx', 'typescript'].includes(language.toLowerCase())
  const isReact = template === 'react' || template === 'react-ts'
  const main = isReact ? (isTypeScript ? '/App.tsx' : '/App.js') : (isTypeScript ? '/index.ts' : '/index.js')
  const originalFiles = Object.fromEntries(
    Object.entries(files).map(([path, code]) => [path.startsWith('/') ? path : `/${path}`, code]),
  )
  const selectedFile = activeFile.startsWith('/') ? activeFile : `/${activeFile}`

  // Never silently run the template's Hello World instead of the supplied snippet.
  if (!(main in originalFiles)) {
    throw new Error(`Playground requires a ${main} entry file.`)
  }

  return (
    <div className={isReact ? 'playground playground--react' : 'playground'}>
      <p className="playground__notice">
        Runs in an external CodeSandbox-hosted iframe, not in this page. An internet
        connection is required; example code is sent to the sandbox. Do not enter secrets.
      </p>
      {isTypeScript && (
        <p className="playground__notice">
          TypeScript is transpiled, not strictly type-checked. Use the{' '}
          <a href="https://www.typescriptlang.org/play/" target="_blank" rel="noopener noreferrer">
            TypeScript Playground (opens in a new tab)
          </a>{' '}for type diagnostics.
        </p>
      )}
      <SandpackProvider
        key={`${revision}:${JSON.stringify([language, files, activeFile, template, dependencies])}`}
        template={template ?? (isTypeScript ? 'vanilla-ts' : 'vanilla')}
        customSetup={dependencies ? { dependencies } : undefined}
        theme="dark"
        files={originalFiles}
        options={{
          activeFile: selectedFile in originalFiles ? selectedFile : main,
          visibleFiles: Object.keys(originalFiles),
          autorun: false,
          autoReload: false,
          recompileMode: 'immediate',
          bundlerTimeOut: 30000,
        }}
      >
        <PlaygroundContent onReset={() => setRevision(value => value + 1)} />
      </SandpackProvider>
    </div>
  )
}
