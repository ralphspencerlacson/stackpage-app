import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-string-transformations',
    topic: 'Strings and Numbers',
    title: 'Normalize text without changing the original',
    explanation: 'String methods return new strings. Chain trimming and case conversion when preparing a simple case-insensitive search.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const input = '  JavaScript Guide  ';
const normalized = input.trim().toLowerCase();
console.log(normalized);
console.log(normalized.includes('script'));
console.log(input.startsWith('  '));`,
    output: 'javascript guide\ntrue\ntrue',
    pitfall: 'Calling trim() without using its return value does not change the original string. Simple lowercasing is not a complete locale-aware comparison strategy.',
    details: 'Strings are immutable. includes performs a case-sensitive substring search, which is why this example normalizes first. String length counts UTF-16 code units, not necessarily user-perceived characters.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String',
  },
  {
    id: 'javascript-floating-point-formatting',
    topic: 'Strings and Numbers',
    title: 'Separate numeric calculation from display',
    explanation: 'JavaScript numbers use binary floating point, so some decimal fractions cannot be represented exactly. Format a display value explicitly rather than assuming decimal arithmetic is exact.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const sum = 0.1 + 0.2;
console.log(sum);
console.log(sum === 0.3);
console.log(sum.toFixed(2));
const cents = 10 + 20;
console.log((cents / 100).toFixed(2));`,
    output: '0.30000000000000004\nfalse\n0.30\n0.30',
    pitfall: 'toFixed returns a string and does not repair the stored number. Number.EPSILON is not a universal tolerance for every magnitude or calculation.',
    details: 'Integer minor units can simplify fixed-scale money calculations within the safe integer range, but taxes and division still need a rounding policy. Use a suitable decimal library for requirements beyond binary floating-point arithmetic.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed',
  },
]
