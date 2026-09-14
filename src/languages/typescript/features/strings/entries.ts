import { defineEntries } from '../../content'

export const entries = defineEntries('Strings', [
  {
    id: 'typescript-strings-templates',
    title: 'Build text with template literals',
    explanation: 'Strings can use single quotes, double quotes, or backticks. Backtick template literals interpolate expressions with ${...}, making mixed text and values easier to read than repeated concatenation.',
    syntax: '`Hello, ${name}`',
    code: `const product: string = 'Notebook';
const quantity = 3;
const message = \`\${quantity} x \${product}: $\${quantity * 4}\`;
console.log(message);`,
    output: '3 x Notebook: $12',
    pitfall: 'Interpolation works only inside backticks. A string annotation does not escape HTML or make interpolated user input safe to insert as markup.',
    details: 'quantity and product are evaluated where their placeholders occur. The multiplication expression runs before its result is inserted as text. message is inferred as string. The literal dollar sign before the final placeholder is ordinary output text, not a currency-formatting operation.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#string_interpolation',
    keywords: ['string', 'template literal', 'interpolation', 'backticks'],
    exercise: 'Change the unit price to a named number binding and interpolate a two-decimal total with toFixed(2).',
  },
  {
    id: 'typescript-strings-immutable-methods',
    title: 'Transform strings without mutating the original',
    explanation: 'String values are immutable. Methods such as trim, toLowerCase, and replaceAll return new strings, so keep the returned value when you want the transformed text.',
    syntax: 'const result = text.trim().toLowerCase().replaceAll(search, replacement);',
    code: `const original = '  Red Apple  ';
const cleaned = original.trim().toLowerCase();
const slug = cleaned.replaceAll(' ', '-');
console.log(JSON.stringify(original));
console.log(cleaned);
console.log(slug);`,
    output: '"  Red Apple  "\nred apple\nred-apple',
    pitfall: 'Calling trim() without using its return value does not update the original binding. replaceAll is a modern runtime method, not a polyfill added by TypeScript.',
    details: 'trim removes only outer whitespace. toLowerCase produces lowercase text, and replaceAll changes every matching space in that result. JSON.stringify makes the original leading and trailing spaces visible between quotes. Each step creates a value without editing original.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#strings_are_immutable',
    keywords: ['immutability', 'trim', 'toLowerCase', 'replaceAll', 'ES2022'],
    exercise: 'Use "  Red Apple Pie  " as the input and predict the slug and unchanged original output.',
  },
  {
    id: 'typescript-strings-search-slice',
    title: 'Search and extract text with explicit missing checks',
    explanation: 'includes and startsWith return booleans, indexOf returns a position or -1, and slice extracts a range with an exclusive end. String indexing may produce undefined when the position is absent.',
    syntax: `text.includes(part);
text.indexOf(part);
text.slice(start, end);
text[index] ?? fallback;`,
    code: `const filename: string = 'guide.ts';
const dot = filename.indexOf('.');
const stem = dot === -1 ? filename : filename.slice(0, dot);
console.log(filename.startsWith('guide'), filename.includes('.ts'));
console.log(stem);
console.log(filename[99] ?? 'missing');`,
    output: 'true true\nguide\nmissing',
    pitfall: 'An index of 0 means a match at the start; it is falsy, not missing. Test indexOf results against -1 rather than using them directly as conditions.',
    details: 'The dot is at position 5, so slice(0, 5) returns the five characters before it. If no dot existed, the condition would preserve the whole filename. The out-of-range lookup is handled with ??, satisfying noUncheckedIndexedAccess without a non-null assertion.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf#return_value',
    keywords: ['includes', 'indexOf', 'slice', 'indexing', 'undefined'],
    exercise: 'Remove the extension from filename and verify that stem still contains the complete name.',
  },
  {
    id: 'typescript-strings-literal-unions',
    title: 'Restrict a string to a documented set of choices',
    explanation: 'A string literal union describes a small vocabulary rather than arbitrary text. When input arrives as string, validate it with runtime comparisons before treating it as one of those choices.',
    syntax: "type Choice = 'small' | 'large';",
    code: `type Size = 'small' | 'large';
function parseSize(input: string): Size | undefined {
  if (input === 'small' || input === 'large') {
    return input;
  }
  return undefined;
}
function price(size: Size): number {
  return size === 'small' ? 5 : 8;
}
const selected = parseSize('large');
console.log(selected === undefined ? 'invalid' : price(selected));
console.log(parseSize('huge') ?? 'invalid');`,
    output: '8\ninvalid',
    pitfall: 'input as Size would only assert a belief, not reject unsupported strings. A mutable let initialized with "small" generally widens to string unless annotated.',
    details: 'Size accepts only two spellings at compile time. parseSize performs the actual runtime checks and narrows input to those literals on its successful path. Its undefined result models failure explicitly. Checking selected before calling price connects validated input to the narrower function contract.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types',
    keywords: ['string literal union', 'validation', 'narrowing', 'literal widening'],
    exercise: 'Add "medium" as a supported size and update both parsing and pricing without assertions.',
  },
  {
    id: 'typescript-strings-unicode',
    title: 'Know what string length and iteration count',
    explanation: 'JavaScript stores strings as UTF-16 code units. length counts those units, while for...of and string spread iterate Unicode code points. Neither necessarily counts user-perceived characters.',
    syntax: `text.length;
[...text].length;`,
    code: `const face: string = '\\u{1F600}';
const combined: string = 'e\\u0301';
console.log(face.length);
console.log([...face].length);
console.log(combined.length, [...combined].length);
console.log(combined.normalize('NFC').length);`,
    output: '2\n1\n2 2\n1',
    pitfall: 'Indexing or slicing by code unit can split a surrogate pair. Counting code points still splits some visible characters, such as a letter plus a combining accent.',
    details: 'The face is one code point encoded as two UTF-16 units. The accented text starts as two code points: e and a combining acute accent. NFC normalization composes that particular pair into one precomposed code point. TypeScript string annotations do not alter Unicode representation or normalize text automatically.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String#utf-16_characters_unicode_code_points_and_grapheme_clusters',
    keywords: ['Unicode', 'UTF-16', 'code point', 'length', 'normalize'],
    exercise: 'Compare the length of "abc" with its spread length, then explain why that agreement is not universal.',
  },
])
