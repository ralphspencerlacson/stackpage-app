import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { format } from 'node:util'
import vm from 'node:vm'
import ts from 'typescript'
import * as React from 'react'
import * as jsxRuntime from 'react/jsx-runtime'
import { renderToString, version as reactDOMVersion } from 'react-dom/server'

const root = fileURLToPath(new URL('../', import.meta.url))
const sourceRoot = path.join(root, 'src')
const topics = ['Variables', 'Data Types', 'Operators', 'Conditionals', 'Loops', 'Functions', 'Strings', 'Arrays', 'Objects']
const reactTopics = ['Components', 'JSX', 'Props', 'Events', 'State', 'Conditional Rendering', 'Rendering Lists', 'Forms', 'Effects', 'Refs', 'Sharing State', 'Custom Hooks']
const languages = [
  { language: 'javascript', count: 48, topics, domains: ['developer.mozilla.org', 'tc39.es'] },
  { language: 'typescript', count: 45, topics, domains: ['www.typescriptlang.org', 'typescriptlang.org', 'developer.mozilla.org', 'tc39.es'] },
  { language: 'php', count: 45, topics: topics.map(topic => topic === 'Objects' ? 'Classes and Objects' : topic), domains: ['php.net', 'www.php.net'] },
  { language: 'dart', count: 45, topics: topics.map(topic => topic === 'Arrays' ? 'Lists' : topic === 'Objects' ? 'Classes and Objects' : topic), domains: ['dart.dev', 'api.dart.dev'] },
  ...['javascript', 'typescript'].map(parent => ({ language: `${parent}/react`, parent, count: 24, topics: reactTopics, domains: ['react.dev', 'www.typescriptlang.org', 'typescriptlang.org'] })),
]
const failures = []
const moduleCache = new Map()
const nonempty = value => typeof value === 'string' && value.trim().length > 0
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const fail = (label, message) => failures.push(`${label}: ${message}`)
const diagnosticText = diagnostic => {
  const location = diagnostic.file && diagnostic.start !== undefined
    ? diagnostic.file.getLineAndCharacterOfPosition(diagnostic.start)
    : undefined
  return `${diagnostic.file?.fileName ?? 'compiler'}${location ? `:${location.line + 1}:${location.character + 1}` : ''} TS${diagnostic.code}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')}`
}

function transpile(code, filename) {
  const result = ts.transpileModule(code, {
    fileName: filename,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
    reportDiagnostics: true,
  })
  const errors = (result.diagnostics ?? []).filter(item => item.category === ts.DiagnosticCategory.Error)
  if (errors.length) throw new Error(errors.map(diagnosticText).join('\n'))
  return result.outputText
}

// Follow actual imports, not a glob that would also include retired examples.
function loadModule(filename) {
  if (moduleCache.has(filename)) return moduleCache.get(filename).exports
  const module = { exports: {} }
  moduleCache.set(filename, module)
  const context = vm.createContext({
    module,
    exports: module.exports,
    require(specifier) {
      if (typeof specifier !== 'string' || !specifier.startsWith('.')) {
        throw new Error(`Unsupported content import: ${String(specifier)}`)
      }
      const base = path.resolve(path.dirname(filename), specifier)
      const relative = path.relative(sourceRoot, base)
      if (relative.startsWith('..') || path.isAbsolute(relative)) {
        throw new Error(`Content import escapes src: ${specifier}`)
      }
      const resolved = [base + '.ts', path.join(base, 'index.ts'), base]
        .find(candidate => /\.[cm]?[jt]s$/.test(candidate) && existsSync(candidate))
      if (!resolved) throw new Error(`Cannot resolve ${specifier} from ${filename}`)
      return loadModule(resolved)
    },
  }, { microtaskMode: 'afterEvaluate', codeGeneration: { strings: false, wasm: false } })
  new vm.Script(transpile(readFileSync(filename, 'utf8'), filename), { filename })
    .runInContext(context, { timeout: 1000 })
  return module.exports
}

const compilerOptions = {
  strict: true,
  exactOptionalPropertyTypes: true,
  noUncheckedIndexedAccess: true,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
  types: [],
  noEmit: true,
}
const libDirectory = path.dirname(path.resolve(ts.getDefaultLibFilePath(compilerOptions)))
const libraryCache = new Map()
const isLibrary = filename => path.dirname(path.resolve(filename)) === libDirectory
  && /^lib\..*\.d\.ts$/.test(path.basename(filename))

function typecheck(code, label, react = false) {
  // Each program has exactly one virtual root; examples never share declarations.
  const options = react ? { ...compilerOptions, jsx: ts.JsxEmit.ReactJSX, moduleResolution: ts.ModuleResolutionKind.Bundler, types: ['react', 'react-dom'] } : compilerOptions
  const virtual = react ? 'App.tsx' : 'virtual.ts'
  const host = ts.createCompilerHost(options)
  const isVirtual = filename => filename === virtual || path.resolve(filename) === path.join(root, virtual)
  const inDependencies = filename => {
    const relative = path.relative(path.join(root, 'node_modules'), path.resolve(filename))
    return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)
  }
  const allowed = filename => isLibrary(filename) || (react && inDependencies(filename) && /(?:\.d\.[cm]?ts|[/\\]package\.json)$/.test(filename))
  host.getCurrentDirectory = () => root
  host.fileExists = filename => isVirtual(filename) || (allowed(filename) && ts.sys.fileExists(filename))
  host.readFile = filename => isVirtual(filename) ? code : allowed(filename) ? ts.sys.readFile(filename) : undefined
  if (react) {
    host.directoryExists = directory => (path.resolve(directory) === path.resolve(root) || inDependencies(directory)) && ts.sys.directoryExists(directory)
    host.getDirectories = directory => inDependencies(directory) ? ts.sys.getDirectories(directory) : []
    host.realpath = filename => path.resolve(filename)
  }
  host.getSourceFile = (filename, languageVersion) => {
    if (isVirtual(filename)) return ts.createSourceFile(virtual, code, languageVersion, true)
    if (!allowed(filename)) return undefined
    if (!libraryCache.has(filename)) {
      const text = host.readFile(filename)
      if (text === undefined) return undefined
      libraryCache.set(filename, ts.createSourceFile(filename, text, languageVersion, true))
    }
    return libraryCache.get(filename)
  }
  host.writeFile = () => { throw new Error('Verifier must not emit files') }
  const program = ts.createProgram([virtual], options, host)
  const diagnostics = ts.getPreEmitDiagnostics(program)
  for (const diagnostic of diagnostics) fail(label, `typecheck ${diagnosticText(diagnostic)}`)
  return diagnostics.length === 0
}

function execute(code, language, label, expected) {
  const logs = []
  const otherLogs = []
  const capturedConsole = Object.fromEntries(['log', 'info', 'warn', 'error', 'debug', 'trace', 'assert', 'dir', 'table'].map(method => [
    method,
    (...args) => {
      if (logs.length + otherLogs.length >= 10000) throw new Error('Console output exceeded 10000 calls')
      const line = format(...args)
      if (method === 'log') logs.push(line)
      else otherLogs.push(`${method}: ${line}`)
    },
  ]))
  const context = vm.createContext({ console: capturedConsole }, {
    microtaskMode: 'afterEvaluate',
    codeGeneration: { strings: false, wasm: false },
  })
  const javascript = language === 'typescript' ? transpile(code, 'virtual.ts') : code
  new vm.Script(javascript, { filename: `${label}.${language === 'typescript' ? 'ts' : 'js'}` })
    .runInContext(context, { timeout: 1000 })
  if (otherLogs.length) fail(label, `unexpected console calls: ${JSON.stringify(otherLogs)}`)
  const actual = logs.join('\n')
  if (actual !== expected) {
    fail(label, `output mismatch\n  expected: ${JSON.stringify(expected)}\n  actual:   ${JSON.stringify(actual)}`)
  }
  return actual === expected && otherLogs.length === 0
}

function renderReact(code, filename, label) {
  const calls = []
  const methods = ['log', 'info', 'warn', 'error', 'debug', 'trace', 'assert', 'dir', 'table']
  const capturedConsole = Object.fromEntries(methods.map(method => [method, (...args) => {
    if (calls.length >= 10000) throw new Error('Console output exceeded 10000 calls')
    calls.push(`${method}: ${format(...args)}`)
  }]))
  const module = { exports: {} }
  // Curated repository examples only: VM limits are not a security sandbox when
  // sharing host React functions. Never use this runner for untrusted submissions.
  const context = vm.createContext({
    module, exports: module.exports, console: capturedConsole,
    require(specifier) {
      if (specifier === 'react') return React
      if (specifier === 'react/jsx-runtime') return jsxRuntime
      throw new Error(`Unsupported React example import: ${String(specifier)}`)
    },
    renderToString, createElement: React.createElement,
  }, { microtaskMode: 'afterEvaluate', codeGeneration: { strings: false, wasm: false } })
  const originalConsole = Object.fromEntries(methods.map(method => [method, console[method]]))
  let html
  try {
    // React itself logs through the host console, not the example's VM console.
    for (const method of methods) console[method] = capturedConsole[method]
    new vm.Script(transpile(code, filename), { filename: `${label}/${filename}` }).runInContext(context, { timeout: 1000 })
    if (typeof module.exports.default !== 'function') throw new Error('App must export a default component')
    html = new vm.Script('renderToString(createElement(module.exports.default))').runInContext(context, { timeout: 1000 })
  } finally {
    for (const method of methods) console[method] = originalConsole[method]
    if (calls.length) fail(label, `unexpected SSR console calls: ${JSON.stringify(calls)}`)
  }
  if (!nonempty(html) || !/<[a-z][a-z0-9-]*[\s>]/i.test(html)) {
    fail(label, 'SSR must render nonempty initial HTML markup')
    return false
  }
  return calls.length === 0
}

function executeNative(code, language, label, expected) {
  let directory
  try {
    const options = { encoding: 'utf8', timeout: 10000, maxBuffer: 1024 * 1024 }
    let result
    if (language === 'php') {
      result = spawnSync('php', ['-n', '-d', 'display_errors=stderr', '-d', 'error_reporting=-1'], { ...options, input: code })
    } else {
      directory = mkdtempSync(path.join(tmpdir(), 'stackpage-dart-'))
      const filename = path.join(directory, 'main.dart')
      writeFileSync(filename, code, 'utf8')
      result = spawnSync('dart', [filename], options)
    }
    if (result.error) throw result.error
    if (result.status !== 0 || result.stderr) {
      fail(label, `runtime failed (exit ${result.status}, signal ${result.signal}): ${result.stderr}`)
      return false
    }
    // Ignore CRLF and exactly one terminal newline, not other whitespace.
    const normalize = text => text.replace(/\r\n/g, '\n').replace(/\n$/, '')
    const actual = normalize(result.stdout)
    if (actual !== normalize(expected)) {
      fail(label, `output mismatch\n  expected: ${JSON.stringify(normalize(expected))}\n  actual:   ${JSON.stringify(actual)}`)
      return false
    }
    return true
  } finally {
    if (directory) rmSync(directory, { recursive: true, force: true })
  }
}

const ids = new Set()
const stringFields = ['id', 'title', 'topic', 'explanation', 'code', 'context', 'output', 'pitfall', 'details', 'source', 'syntax', 'exercise', 'compatibility']
let totalEntries = 0
let totalExecuted = 0
let totalRendered = 0
let totalReactChecked = 0
const skippedRuntimes = []
for (const [name, version] of [['react', React.version], ['react-dom', reactDOMVersion]]) {
  if (version !== '19.2.8') console.warn(`${name}: installed ${version} differs from playground pin 19.2.8; SSR uses the installed version (no installation attempted)`)
}
for (const { language, parent, count: expectedCount, topics, domains } of languages) {
  const react = Boolean(parent)
  const typed = language === 'typescript' || parent === 'typescript'
  const native = language === 'php' || language === 'dart'
  let runtimeAvailable = true
  if (native) {
    const probe = spawnSync(language, ['--version'], { encoding: 'utf8', timeout: 10000 })
    runtimeAvailable = !probe.error && probe.status === 0
    if (!runtimeAvailable) {
      if (probe.error?.code === 'ENOENT') {
        skippedRuntimes.push(language)
        console.log(`${language}: runtime skipped; binary unavailable (metadata and standalone structure still checked)`)
        if (process.argv.includes('--require-runtimes')) fail(language, 'runtime required but binary unavailable')
      } else {
        fail(language, `runtime probe failed: ${probe.error?.message ?? probe.stderr ?? probe.status}`)
      }
    }
  }
  let executed = 0
  let checked = 0
  try {
    const guide = loadModule(react
      ? path.join(sourceRoot, 'languages', parent, 'libraries', 'react', 'index.ts')
      : path.join(sourceRoot, 'languages', language, 'index.ts'))[react ? 'react' : language]
    if (!record(guide)) throw new Error('Missing language export')
    for (const field of ['slug', 'name', 'description', 'accent']) {
      if (!nonempty(guide[field])) fail(language, `${field} must be a nonempty string`)
    }
    if (guide.slug !== language) fail(language, `slug must equal ${language}`)
    if (react) {
      if (guide.parentSlug !== parent) fail(language, `parentSlug must equal ${parent}`)
      if (guide.codeLanguage !== (typed ? 'tsx' : 'jsx')) fail(language, `codeLanguage must equal ${typed ? 'tsx' : 'jsx'}`)
    }
    if (!/^#[0-9a-f]{6}$/i.test(guide.accent)) fail(language, 'accent must be a six-digit hex color')
    if (JSON.stringify(guide.topics) !== JSON.stringify(topics)) fail(language, `topics must be ${JSON.stringify(topics)}`)
    if (!Array.isArray(guide.entries)) throw new Error('entries must be an array')
    totalEntries += guide.entries.length
    if (guide.entries.length !== expectedCount) fail(language, `expected ${expectedCount} entries, got ${guide.entries.length}`)
    const topicRuns = []
    for (const [index, entry] of guide.entries.entries()) {
      const label = `${language}[${index + 1}]${nonempty(entry?.id) ? ` ${entry.id}` : ''}`
      try {
        if (!record(entry)) throw new Error('entry must be an object')
        for (const field of stringFields) {
          if (!nonempty(entry[field])) fail(label, `${field} must be a nonempty string`)
        }
        for (const field of Object.keys(entry)) {
          if (![...stringFields, 'keywords', ...(native ? [] : ['playground'])].includes(field)) fail(label, `unknown field ${field}`)
        }
        if (nonempty(entry.id)) {
          if (ids.has(entry.id)) fail(label, `duplicate id ${entry.id}`)
          ids.add(entry.id)
          const prefix = react ? typed ? 'typescript-react' : 'react' : language
          if (!entry.id.startsWith(`${prefix}-`) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) fail(label, 'id must be a guide-prefixed kebab-case identifier')
        }
        if (topicRuns.at(-1) !== entry.topic) topicRuns.push(entry.topic)
        if (!Array.isArray(entry.keywords) || !entry.keywords.length || !entry.keywords.every(nonempty)) {
          fail(label, 'keywords must be a nonempty array of nonempty strings')
        } else if (new Set(entry.keywords).size !== entry.keywords.length) {
          fail(label, 'keywords must not contain duplicates')
        }
        try {
          const source = new URL(entry.source)
          if (source.protocol !== 'https:' || !domains.includes(source.hostname) || source.username || source.password || source.port) {
            fail(label, `source must use HTTPS on an official documentation domain (${domains.join(', ')})`)
          }
        } catch {
          fail(label, 'source must be a valid absolute documentation URL')
        }
        const primary = react ? typed ? '/App.tsx' : '/App.js' : typed ? '/index.ts' : '/index.js'
        if (native) {
          // Structural checks only; native compilation is covered by runtime execution.
          if (language === 'php' && !/^<\?php\s+declare\s*\(\s*strict_types\s*=\s*1\s*\)\s*;/.test(entry.code)) {
            fail(label, 'standalone PHP must start with <?php and declare(strict_types=1);')
          }
          if (language === 'dart' && !/^\s*void\s+main\s*\(\s*\)\s*\{/m.test(entry.code)) {
            fail(label, 'standalone Dart must contain void main() {')
          }
        } else if (!record(entry.playground) || !record(entry.playground.files)) {
          fail(label, 'playground must contain files and activeFile')
        } else {
          if (entry.playground.activeFile !== primary) fail(label, `playground.activeFile must be ${primary}`)
          if (entry.playground.files[primary] !== entry.code) fail(label, `code must exactly equal playground.files[${JSON.stringify(primary)}]`)
          for (const [filename, contents] of Object.entries(entry.playground.files)) {
            if (!filename.startsWith('/') || !nonempty(contents)) fail(label, `invalid playground file ${JSON.stringify(filename)}`)
          }
          for (const field of Object.keys(entry.playground)) {
            if (!['files', 'activeFile', ...(react ? ['template', 'dependencies'] : [])].includes(field)) fail(label, `unknown playground field ${field}`)
          }
          if (react) {
            if (Object.keys(entry.playground.files).length !== 1) fail(label, 'React playground must contain only its App file')
            if (entry.playground.template !== (typed ? 'react-ts' : 'react')) fail(label, `template must equal ${typed ? 'react-ts' : 'react'}`)
            const deps = entry.playground.dependencies
            if (!record(deps) || Object.keys(deps).length !== 2 || deps.react !== '19.2.8' || deps['react-dom'] !== '19.2.8') {
              fail(label, 'dependencies must be exactly react and react-dom pinned to 19.2.8')
            }
          }
        }
        if (nonempty(entry.code)) {
          if (typed && typecheck(entry.code, label, react)) checked++
          if (react) {
            if (renderReact(entry.code, typed ? 'App.tsx' : 'App.jsx', label)) executed++
          } else if (native) {
            if (runtimeAvailable && executeNative(entry.code, language, label, entry.output)) executed++
          } else if (execute(entry.code, language, label, entry.output)) executed++
        }
      } catch (error) {
        fail(label, error instanceof Error ? error.message : String(error))
      }
    }
    if (JSON.stringify(topicRuns) !== JSON.stringify(topics)) fail(language, `entries must form ${topics.length} ordered topic groups; got ${JSON.stringify(topicRuns)}`)
    if (react) {
      for (const topic of topics) {
        if (guide.entries.filter(entry => entry?.topic === topic).length !== 2) fail(language, `expected two entries for ${topic}`)
      }
      totalRendered += executed
      totalReactChecked += checked
    } else totalExecuted += executed
    console.log(`${language}: ${guide.entries.length}/${expectedCount} entries; ${executed} ${react ? 'initial SSR renders passed' : 'outputs matched'}${typed ? `; ${checked} strict typechecks passed` : ''}`)
  } catch (error) {
    fail(language, error instanceof Error ? error.message : String(error))
  }
}

for (const { parent, name, count, topics } of [
  { parent: 'php', name: 'laravel', count: 29, topics: ['API Setup', 'Routing', 'Controllers', 'Requests', 'Validation', 'API Resources', 'Pagination', 'Authentication', 'Authorization', 'Middleware', 'Rate Limiting', 'Migrations', 'Eloquent Models', 'Relationships', 'Transactions', 'File Uploads', 'Caching', 'Queues', 'Error Handling', 'Testing'] },
  { parent: 'dart', name: 'flutter', count: 27, topics: ['Widgets', 'Layout', 'Responsive Layout', 'Theming', 'Lists', 'Forms', 'Dialogs', 'Animations', 'State', 'Shared State', 'Lifecycle', 'Navigation', 'Models', 'HTTP Requests', 'API Errors', 'Authentication', 'Pagination', 'Async Data', 'Local Storage', 'Testing'] },
]) {
  const slug = `${parent}/${name}`
  try {
    const guide = loadModule(path.join(sourceRoot, 'languages', parent, 'libraries', name, 'index.ts'))[name]
    if (guide.slug !== slug || guide.parentSlug !== parent || guide.codeLanguage !== parent) fail(slug, 'invalid framework route, parent, or highlighting language')
    if (JSON.stringify(guide.topics) !== JSON.stringify(topics)) fail(slug, 'unexpected framework topic order')
    if (guide.entries.length !== count) fail(slug, `expected ${count} framework lessons`)
    if (JSON.stringify([...new Set(guide.entries.map(entry => entry.topic))]) !== JSON.stringify(topics)) fail(slug, 'entry topics do not match navigation')
    const grouped = new Set()
    for (const group of guide.topicGroups ?? []) {
      for (const topic of group.topics) {
        if (!guide.topics.includes(topic) || grouped.has(topic)) fail(slug, `invalid or duplicate grouped topic ${topic}`)
        grouped.add(topic)
      }
    }
    for (const entry of guide.entries) {
      const label = `${slug}/${entry.id}`
      for (const field of stringFields) if (!nonempty(entry[field])) fail(label, `missing ${field}`)
      if (!entry.id.startsWith(`${name}-`) || ids.has(entry.id)) fail(label, 'invalid or duplicate entry ID')
      ids.add(entry.id)
      if (!Array.isArray(entry.keywords) || !entry.keywords.length || !entry.keywords.every(nonempty)) fail(label, 'missing search keywords')
      if (entry.playground) fail(label, 'framework examples cannot run in Sandpack')
      if (entry.files && (!record(entry.files) || !nonempty(entry.codeFile))) fail(label, 'multi-file examples must label their primary file')
      const exampleFiles = { [entry.codeFile ?? `example.${parent}`]: entry.code, ...(entry.files ?? {}) }
      if (entry.codeFile && Object.hasOwn(entry.files ?? {}, entry.codeFile)) fail(label, 'duplicate primary example file')
      for (const [filename, code] of Object.entries(exampleFiles)) {
        if (!nonempty(code) || !filename.endsWith(`.${parent}`) || filename.startsWith('/') || filename.split('/').includes('..')) fail(label, `invalid example file ${filename}`)
      }
      const source = new URL(entry.source)
      const domains = name === 'laravel' ? ['laravel.com'] : ['docs.flutter.dev', 'api.flutter.dev']
      if (source.protocol !== 'https:' || !domains.includes(source.hostname)) fail(label, 'expected an official documentation link')
      if (name === 'flutter' && (!entry.code.includes("import 'package:flutter/material.dart';") || !entry.code.includes('void main()'))) fail(label, 'Flutter examples must include imports and an entry point')
      if (name === 'laravel') {
        for (const [filename, code] of Object.entries(exampleFiles)) {
          if (/blade|routes\/web\.php|Route::view|@csrf|Route::web\(/i.test(code)) fail(label, 'Laravel code must contain API examples only')
          const syntax = spawnSync('php', ['-l'], { input: code, encoding: 'utf8', timeout: 10000 })
          if (syntax.error?.code !== 'ENOENT' && (syntax.error || syntax.status !== 0)) fail(label, `${filename}: PHP syntax check failed: ${syntax.error?.message ?? syntax.stdout + syntax.stderr}`)
        }
      }
    }
    totalEntries += guide.entries.length
    console.log(`${slug}: ${guide.entries.length} framework lessons; metadata, routing, search fields, grouping, and source domains passed (framework runtimes not executed)`)
  } catch (error) {
    fail(slug, error instanceof Error ? error.message : String(error))
  }
}

if (failures.length) {
  console.error(`\nContent verification failed (${failures.length} diagnostics):\n${failures.map(message => `- ${message}`).join('\n')}`)
  process.exitCode = 1
} else {
  console.log(`Content verification passed: ${totalEntries} entries across 4 base guides, 2 React guides, and 2 framework guides; ordered topics, metadata, globally unique IDs, playground parity, native standalone structure, ${totalExecuted} base outputs matched, ${totalRendered} initial SSR renders, and ${totalReactChecked} independent strict TSX checks plus base TypeScript checks. Runtime skips: ${skippedRuntimes.join(', ') || 'none'}. SSR is not interaction testing: browser events, effects, timers, refs, and hydration are not exercised; UI output descriptions are not compared. Documentation URLs checked structurally only; no links fetched. Any temporary runtime files removed.`)
}


