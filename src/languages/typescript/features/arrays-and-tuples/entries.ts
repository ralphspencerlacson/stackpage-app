import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-array-transforms',
    topic: 'Arrays and Tuples',
    title: 'Transform an array and handle an empty search',
    explanation: 'Typed arrays track the element type through filter and map. A search with find can fail, so its result needs a missing-value fallback.',
    context: 'Standalone main.ts with --strict --target ES2022 and Node.js; also safe with --noUncheckedIndexedAccess.',
    code: `const scores: number[] = [4, 8, 10];
const passing = scores.filter(score => score >= 6);
const doubled = passing.map(score => score * 2);
const perfect = scores.find(score => score === 12);

console.log(doubled.join(', '));
console.log(perfect ?? 'No match');
console.log(scores.join(', '));`,
    output: '16, 20\nNo match\n4, 8, 10',
    pitfall: 'find returns number | undefined here, even when you expect a match. Do not remove that uncertainty with a non-null assertion.',
    details: 'filter and map create new arrays instead of modifying scores. The callbacks receive numbers through inference. ?? handles the missing result without accidentally replacing a matching zero.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays',
  },
  {
    id: 'typescript-readonly-tuples',
    topic: 'Arrays and Tuples',
    title: 'Represent fixed positions with a tuple',
    explanation: 'A tuple describes the type of each position in a fixed-shaped array. Labels document what those positions mean, and readonly prevents writes through that typed reference.',
    context: 'Standalone main.ts using --strict --target ES2022; compile to CommonJS and run in Node.js.',
    code: `type Coordinate = readonly [x: number, y: number];

function describe([x, y]: Coordinate): string {
  return 'x=' + x + ', y=' + y;
}

const point: Coordinate = [3, 4];
console.log(describe(point));
console.log(point.length);
// point[0] = 9; // TS2540: index 0 is read-only.`,
    output: 'x=3, y=4\n2',
    pitfall: 'readonly is a compile-time restriction, not Object.freeze. Tuple labels also do not create properties named x and y at runtime.',
    details: 'Destructuring gives both local variables type number. A two-element Coordinate has a length type of 2, unlike a general number[] whose length is number.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types',
  },
]
