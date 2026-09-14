import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-set-uniqueness',
    topic: 'Collections',
    title: 'Keep unique values with Set',
    explanation: 'A Set stores each distinct value once and iterates in insertion order. Use it for membership checks and deduplicating primitive values.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const tags = new Set(['js', 'web', 'js']);
tags.add('learn');
tags.delete('web');
console.log(tags.has('js'));
console.log(tags.size);
console.log([...tags].join(', '));`,
    output: 'true\n2\njs, learn',
    pitfall: 'Objects are compared by identity, so two separate { id: 1 } objects remain two Set entries.',
    details: 'Adding an already present value does not move it. Set uses SameValueZero equality: NaN matches NaN, and positive and negative zero count as the same value. Spread converts the iterable back into an array.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set',
  },
  {
    id: 'javascript-map-counts',
    topic: 'Collections',
    title: 'Count occurrences with Map',
    explanation: 'A Map associates keys with values without using object property names. Read the existing count, default a missing count to zero, and store the increment.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const counts = new Map();
for (const word of ['pear', 'apple', 'pear']) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}
for (const [word, count] of counts) {
  console.log(word + ': ' + count);
}
console.log(counts.has('plum'));`,
    output: 'pear: 2\napple: 1\nfalse',
    pitfall: 'Use set and get, not bracket assignment. get returns undefined for a missing key, but undefined can also be a stored value; has distinguishes those cases.',
    details: 'Map keys may be strings, numbers, or object references. Iteration follows first insertion order, and updating a value does not reorder its key. size reports the number of key/value pairs.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map',
  },
]
