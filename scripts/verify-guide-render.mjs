import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import ts from 'typescript'
import React from 'react'
import { renderToString } from 'react-dom/server'

const root = fileURLToPath(new URL('../src/', import.meta.url))
const requirePackage = createRequire(import.meta.url)
const cache = new Map()

function load(filename) {
  if (filename.endsWith('.css')) return {}
  if (filename.endsWith('.svg')) return filename
  if (cache.has(filename)) return cache.get(filename).exports
  const module = { exports: {} }
  cache.set(filename, module)
  const source = ts.transpileModule(readFileSync(filename, 'utf8'), {
    fileName: filename,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText
  const context = vm.createContext({
    module, exports: module.exports,
    require(specifier) {
      if (!specifier.startsWith('.')) return requirePackage(specifier)
      const base = path.resolve(path.dirname(filename), specifier)
      const resolved = [base + '.ts', base + '.tsx', path.join(base, 'index.ts'), base]
        .find(candidate => existsSync(candidate))
      assert.ok(resolved, `Missing import ${specifier}`)
      return load(resolved)
    },
  })
  new vm.Script(source, { filename }).runInContext(context)
  return module.exports
}

const Cheatsheet = load(path.join(root, 'common/components/Cheatsheet.tsx')).default
for (const [parent, name, topic, id] of [
  ['php', 'laravel', 'controllers', 'laravel-controllers-crud'],
  ['dart', 'flutter', 'http-requests', 'flutter-http-service-crud'],
]) {
  const language = load(path.join(root, 'languages', parent, 'libraries', name, 'index.ts'))[name]
  const entry = language.entries.find(item => item.id === id)
  assert.ok(entry?.files)
  const html = renderToString(React.createElement(Cheatsheet, {
    language, languages: [language], feature: topic, entryId: id,
  }))
  for (const filename of [entry.codeFile, ...Object.keys(entry.files)]) {
    assert.ok(html.includes(`aria-label="Copy ${filename}"`), `Missing copy control for ${filename}`)
    assert.ok(html.includes(`aria-label="${filename}"`), `Missing code block for ${filename}`)
  }
  const reference = renderToString(React.createElement(Cheatsheet, {
    language, languages: [language], feature: topic,
  }))
  assert.ok(reference.includes(`href="#${language.slug}/${topic}/${id}"`))
  assert.ok(!reference.includes(`aria-label="Copy ${entry.codeFile}"`), 'Quick reference must not render full files')
  console.log(`${name}: multi-file lesson and quick-reference render passed`)
}

const { guides } = load(path.join(root, 'reference/expand.ts'))
const ids = new Set()
const route = topic => topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')
for (const language of guides) {
  const topics = new Set(language.topics.map(route))
  assert.equal(topics.size, language.topics.length)
  for (const entry of language.entries) {
    assert.ok(entry.id && !ids.has(entry.id), 'Missing or repeated ID ' + entry.id)
    ids.add(entry.id)
    assert.ok(topics.has(route(entry.topic)) && entry.code && entry.title)
    for (const target of entry.related ?? []) {
      assert.ok(guides.some(g => g.entries.some(e => e.id === target)), 'Missing link to ' + target)
    }
  }
  const entry = language.entries.at(-1)
  const html = renderToString(React.createElement(Cheatsheet, {
    language, languages: guides, feature: route(entry.topic), entryId: entry.id,
  }))
  assert.ok(html.includes('id="' + entry.id + '"'))
  console.log(language.name, language.entries.length)
}
console.log(ids.size, 'unique entries in the searchable catalog')
