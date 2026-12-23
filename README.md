# Stackpage

The searchable catalog has 473 entries across 12 sections. JavaScript has 52, TypeScript 49, PHP and Dart 47 each, both React variants 27 each, Laravel 69 and Flutter 60. The reference sections add 21 full-stack walkthroughs, 21 comparisons, 16 troubleshooting entries and 37 commands. Rust remains a preview.

Open Full Stack to follow the same Laravel API from Flutter and React. Begin with the authenticated TaskController example and the Sanctum token guide. Individual client fragments assume the variables described in each lesson. The notes pagination walkthrough uses a separate demo endpoint. PHP and Dart examples run in their project environments.

Use Ctrl+K or Cmd+K to search. Saved lessons and the ten most recently viewed lessons appear on the home page and are stored locally in the current browser. The reader offers syntax when a separate snippet is available, a full example, and practical notes or a file browser for multi-file lessons.

The original content verifier covers the 287 core lessons. The guide render checks also load the expanded catalog from `src/reference/expand.ts`, check entry IDs and references, and render sample pages. Neither check boots a Laravel server or compiles Flutter projects.

## Browsing

Detailed framework lessons can include multiple labelled files with independent copy controls. Laravel Routing covers explicit HTTP verbs, `apiResource`, groups, and `match`/`any`; Controllers includes a complete owner-scoped tasks API with model, resource, migration, and Store/Update Form Request classes. Flutter includes matching typed API services, CRUD screens, class-based form submission and state, and mocked HTTP/widget tests. Save each displayed block to its labelled path; alternative lessons that reuse filenames are intended to be run separately. The tasks examples use `/api/v1/tasks` and require Sanctum authentication.

- Click a homepage feature, use the desktop sidebar, or choose a feature from the mobile selector.
- Selecting a nested concept shows only that lesson. Quick reference shows only the feature summary. Mobile has separate feature and concept selectors.
- Open Libraries & frameworks on a language card, or use the sidebar guide selector: React under JavaScript/TypeScript, Laravel under PHP, and Flutter under Dart.
- Parent navigation groups remain expanded. On desktop, the sidebar header stays fixed while its topic list and the content panel scroll independently with hidden scrollbars.
- Search all 12 sections by title, keywords, explanations, and snippets. Exact title matches rank first.
- Feature and entry links are bookmarkable, for example `#javascript/variables/javascript-variables-let`.
- React routes include the library, for example `#javascript/react/state` and `#typescript/react/props`. Entry IDs append a fourth segment.
- Framework routes follow the same pattern: `#php/laravel/routing` and `#dart/flutter/widgets`.
- Browser back/forward navigation is supported. Renamed combined basics links resolve to their primary replacement feature; unavailable advanced links display an explanation rather than an unfinished lesson.
- Hover or keyboard-focus homepage tags to highlight shared concepts across languages.
- Read-only code uses Prism highlighting and accessible copy feedback. Clipboard access may require HTTPS or localhost.
- Run `npm run test:guides` to verify server rendering of multi-file lessons and their quick-reference links. This checks rendered markup, not browser interactions or framework execution.

## Playgrounds

For JavaScript and TypeScript, click **Try it yourself** to load Sandpack on demand. Only one example is open at a time. Use **Run** to apply edits and **Reset example** to restore the original files. Closing a playground discards edits. Examples execute inside an external CodeSandbox iframe rather than the host page.

React uses `react` and `react-ts` templates with standalone `/App.js` and `/App.tsx` files. React and React DOM are pinned to 19.2.8 per playground; template files provide the root mount. React playgrounds prioritize the interactive preview above the console.

PHP examples target PHP 8.2+ CLI (`php example.php`). Dart examples target Dart 3+ (`dart run example.dart`) and can also be copied into https://dartpad.dev. Sandpack cannot execute PHP or Dart, so these lessons provide runtime instructions without a nonfunctional playground button. Both have language-specific Prism syntax highlighting.

An internet connection and access to CodeSandbox's hosted bundler are required. Code is sent to the sandbox; do not enter secrets. Timeout and load errors leave the static lesson available. TypeScript is transpiled for execution, not strictly type-checked by this UI; use the linked TypeScript Playground for interactive diagnostics.

The editor is a substantial optional dependency and is emitted into a lazy-loaded bundle; it is not requested during normal cheatsheet browsing. Vite currently reports size warnings for the editor and the growing main content bundle.

## Source Structure

```text
src/
|-- common/
|   |-- components/
|   |   |-- CodeBlock/
|   |   |-- Playground/
|   |   |-- Cheatsheet.tsx
|   |   |-- LanguageCard.tsx
|   |   `-- ArrowIcon.tsx
|   `-- types/
|-- languages/
|   |-- javascript/
|   |   |-- index.ts           # Metadata and derived topic list
|   |   |-- entries.ts         # Active feature order
|   |   |-- content.ts         # Complete-entry contract and defaults
|   |   |-- features/
|   |   |   |-- variables/entries.ts
|   |   |   |-- data-types/entries.ts
|   |   |   `-- ...
|   |   `-- libraries/react/
|   |       |-- index.ts       # Library identity and topic groups
|   |       |-- entries.ts     # Ordered React features
|   |       |-- content.ts     # Pinned playground defaults
|   |       `-- features/
|   |-- typescript/           # Same feature-based organization
|   |-- php/
|   |-- dart/
|   `-- rust/
`-- App.tsx
scripts/
`-- verify-content.mjs
```

## Adding Content

Add examples through the language's `defineEntries` helper. Give each entry a stable, unique kebab-case ID and provide its title, syntax, explanation, code, exact console output, details, pitfall, documentation URL, keywords, and exercise. JavaScript entries also provide compatibility information; the other languages share compatibility defaults. Only JS/TS helpers supply single-file playground configuration.

Register new feature arrays in the language's root `entries.ts`. Topic navigation, quick-reference tables, and search derive from registered content without requiring new React components. Keep display names stable where possible; when renaming a published feature, update the route aliases in `App.tsx`.

## Development And Verification

```bash
npm install
npm run dev
npm run test:content
npm run lint
npm run build
```

`test:content` validates required metadata, IDs, language-specific topic order, official source domains, and JS/TS playground/code parity. It executes trusted JS/TS samples in isolated VMs and PHP/Dart samples in separate runtime processes with timeouts, comparing outputs. Every TypeScript sample is independently checked with `strict`, `exactOptionalPropertyTypes`, and `noUncheckedIndexedAccess`. These are test harnesses for repository-owned examples, not security boundaries for untrusted submissions.

Missing native runtimes are explicitly reported as skipped; use `npm run test:content -- --require-runtimes` to fail instead. PHP 8.2.12 verified all 45 PHP outputs here. Dart is unavailable in this environment, so its 45 examples have metadata and structural checks only, not runtime verification.

React validation checks metadata, file parity, dependency pins, all 48 initial server renders, and 24 independent strict TSX checks. SSR does not exercise effects or interactions. Local installed React 19.3.0 differs from the playground pin and is reported explicitly. Edge browser checks have separately verified both React State and Forms previews on the pinned runtime, including edit/run/reset, navigation, and mobile layouts.

When intentionally expanding the feature scope, update the expected topic list in the validator. Documentation URLs are structurally validated, not checked live. Browser verification has covered Edge desktop and a 390px viewport, including direct links, history, search, and JS/TS playground run/edit/reset; this is not a cross-browser test suite.

