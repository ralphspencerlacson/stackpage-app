import { defineEntries } from '../../content'

export const entries = defineEntries('Strings', [
  {
    id: 'javascript-strings-templates',
    title: 'Build text with template literals',
    explanation: 'Backtick-delimited strings interpolate expressions with ${...} and can contain line breaks.',
    syntax: '`Hello, ${name}!`',
    code: `const name = 'Ada';
const cups = 2;
console.log(\`Hello, \${name}!\`);
console.log(\`Total: $\${cups * 3}\`);`,
    output: 'Hello, Ada!\nTotal: $6',
    pitfall: 'Interpolation works only with backticks, not single or double quotes. Template literals do not automatically escape HTML or other output formats.',
    details: 'The first interpolation reads name. The second evaluates cups * 3 before inserting the result into the string; the dollar sign before the interpolation is literal currency text. Use ordinary quoted strings for fixed text and templates when combining readable text with values.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals',
    keywords: ['string', 'template literal', 'interpolation', 'backtick'],
    exercise: 'Add a delivery fee variable and include it in the interpolated total.',
    compatibility: 'Template literals require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-strings-normalize',
    title: 'Trim and change case without mutation',
    explanation: 'String methods return new strings. trim removes whitespace from the ends, while case methods transform letters.',
    syntax: `text.trim().toLowerCase();
text.toUpperCase();`,
    code: `const input = '  Tea Time  ';
const cleaned = input.trim().toLowerCase();
console.log(JSON.stringify(input));
console.log(cleaned);
console.log(cleaned.toUpperCase());`,
    output: '"  Tea Time  "\ntea time\nTEA TIME',
    pitfall: 'Ignoring the returned string leaves the original unchanged. trim does not remove whitespace inside the text.',
    details: 'trim returns Tea Time without surrounding spaces. toLowerCase runs on that returned value, producing tea time. JSON.stringify makes the original spaces visible inside quotes. General case conversion is not a complete language-aware search solution; some languages need locale-specific casing rules.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim',
    keywords: ['trim', 'toLowerCase', 'toUpperCase', 'immutable', 'whitespace'],
    exercise: 'Insert two spaces between Tea and Time and verify that trim preserves them.',
    compatibility: 'trim is ES5; all sample syntax is supported by ES2022.',
  },
  {
    id: 'javascript-strings-search-slice',
    title: 'Search and extract a filename',
    explanation: 'Search methods locate or test text; slice extracts a section using a start-inclusive, end-exclusive range.',
    syntax: `text.includes(part);
text.indexOf(part);
text.slice(start, end);`,
    code: `const file = 'notes.txt';
console.log(file.startsWith('notes'), file.endsWith('.txt'));
console.log(file.includes('TXT'));
console.log(file.indexOf('.'), file.indexOf('/'));
console.log(file.slice(0, 5));
console.log(file.slice(-3));`,
    output: 'true true\nfalse\n5 -1\nnotes\ntxt',
    pitfall: 'Search is case-sensitive. indexOf returns -1 when absent; do not use its result directly as a boolean because index 0 is falsy.',
    details: 'The dot is at zero-based index 5, so slice(0, 5) excludes it. A negative slice start counts backward from the end, extracting the extension. includes, startsWith, and endsWith return booleans when only a yes/no answer is needed; indexOf is useful when the position matters.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice',
    keywords: ['slice', 'includes', 'indexOf', 'startsWith', 'endsWith'],
    exercise: 'Change the filename to "photo.png" and extract its base name using indexOf and slice.',
    compatibility: 'includes, startsWith, and endsWith require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-strings-replace-split',
    title: 'Replace text and split simple lists',
    explanation: 'replace changes the first literal match, replaceAll changes every literal match, and split returns an array of pieces.',
    syntax: `text.replace(search, replacement);
text.replaceAll(search, replacement);
text.split(separator);`,
    code: `const note = 'tea, tea, milk';
console.log(note.replace('tea', 'coffee'));
console.log(note.replaceAll('tea', 'coffee'));
const items = note.split(', ');
console.log(items.length);
console.log(items.join(' | '));`,
    output: 'coffee, tea, milk\ncoffee, coffee, milk\n3\ntea | tea | milk',
    pitfall: 'split is not a full CSV parser: quoted commas require proper parsing. A regular expression passed to replaceAll must have the global g flag.',
    details: 'Both replacement methods leave note unchanged. The exact separator comma-plus-space breaks this simple list into three strings. join then assembles the array using a new separator. For literal search text, a string argument avoids the escaping rules of regular expressions.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll',
    keywords: ['replace', 'replaceAll', 'split', 'join', 'separator'],
    exercise: 'Append ", bread" and check the new item count and joined output.',
    compatibility: 'replaceAll requires ES2021; supported by ES2022 but absent in older engines.',
  },
  {
    id: 'javascript-strings-unicode',
    title: 'Distinguish code units from visible characters',
    explanation: 'String length counts UTF-16 code units. Iteration counts code points, which still need not equal user-perceived characters.',
    syntax: `text.length;
[...text];
text.normalize("NFC");`,
    code: `const smile = '\\u{1F600}';
console.log(smile.length, [...smile].length);
const combined = 'e\\u0301';
const composed = '\\u00E9';
console.log(combined.length, [...combined].length);
console.log(combined === composed);
console.log(combined.normalize('NFC') === composed);`,
    output: '2 1\n2 2\nfalse\ntrue',
    pitfall: 'Neither length nor spreading a string reliably counts visible grapheme clusters. Indexing or split("") can separate surrogate pairs.',
    details: 'The smile occupies two UTF-16 units but one Unicode code point. The accented e uses a base letter plus a combining mark, so it occupies two code points despite appearing as one character. NFC normalization composes this sequence for comparison. Grapheme-aware tasks need segmentation, such as Intl.Segmenter where available, not just spread.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters',
    keywords: ['Unicode', 'UTF-16', 'code point', 'grapheme', 'normalize'],
    exercise: 'Compare the normalized lengths of combined and composed, then explain why normalization is not a general character counter.',
    compatibility: 'Code point escapes, string iteration, and normalize require ES2015. Intl.Segmenter is not required by this sample and needs separate runtime support checks.',
  },
])
