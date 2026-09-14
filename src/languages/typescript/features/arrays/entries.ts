import { defineEntries } from '../../content'

export const entries = defineEntries('Arrays', [
  {
    id: 'typescript-arrays-element-types',
    title: 'Declare element types and handle missing reads',
    explanation: 'T[] and Array<T> describe arrays whose elements have type T. Initializers often infer that type, while an explicit annotation is useful for an empty collection or a deliberate union.',
    syntax: `const values: number[] = [];
const names: Array<string> = [];`,
    code: `const inferred = [1, 2];
const scores: number[] = [];
scores.push(...inferred, 3);
const labels: Array<string> = ['start'];
console.log(scores.join(', '));
console.log(scores[0] ?? 'missing');
console.log(labels[4] ?? 'missing');`,
    output: '1, 2, 3\n1\nmissing',
    pitfall: 'A number[] does not promise a particular length or an existing element at every index. With noUncheckedIndexedAccess, a numeric lookup also includes undefined.',
    details: 'inferred becomes number[] from its values. scores starts empty with a documented element type and accepts numeric pushes. Spread passes each inferred element to push. Both indexed reads use nullish defaults, so an absent position is handled without assuming it exists.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#arrays',
    keywords: ['array', 'element type', 'Array<T>', 'push', 'indexed access'],
    exercise: 'Read scores[10] and provide a numeric fallback of zero instead of text.',
  },
  {
    id: 'typescript-arrays-map-filter-reduce',
    title: 'Transform, select, and summarize array values',
    explanation: 'map creates a result for each element, filter keeps matching elements, and reduce accumulates a result. Callback parameters are inferred from the array element type.',
    syntax: `values.map(value => result);
values.filter(value => condition);
values.reduce((sum, value) => sum + value, 0);`,
    code: `const prices: number[] = [2, 5, 8];
const doubled = prices.map(price => price * 2);
const affordable = prices.filter(price => price <= 5);
const total = prices.reduce((sum, price) => sum + price, 0);
console.log(doubled.join(', '));
console.log(affordable.join(', '));
console.log(total);
console.log(prices.join(', '));`,
    output: '4, 10, 16\n2, 5\n15\n2, 5, 8',
    pitfall: 'reduce without an initial value throws on an empty array. These methods do not inherently mutate the source, but a callback can still mutate referenced objects.',
    details: 'map doubles three numbers into a new array. filter keeps 2 and 5. reduce starts its numeric accumulator at zero and adds all three prices to reach 15. The last line confirms that these callbacks left prices unchanged. The initial value also defines a sensible total for an empty input.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#iterative_methods',
    keywords: ['map', 'filter', 'reduce', 'callback', 'inference'],
    exercise: 'Use an empty prices array and predict all four outputs, including the empty lines from join.',
  },
  {
    id: 'typescript-arrays-find-some-every',
    title: 'Search safely and ask boolean questions',
    explanation: 'find returns the first matching element or undefined. some asks whether any element matches, and every asks whether all elements match without returning an element.',
    syntax: `values.find(predicate);
values.some(predicate);
values.every(predicate);`,
    code: `const names: string[] = ['Ada', 'Lin', 'Mo'];
const found = names.find(name => name.startsWith('L'));
console.log(found === undefined ? 'not found' : found.toUpperCase());
console.log(names.some(name => name.length === 2));
console.log(names.every(name => name.length >= 2));
console.log(names.find(name => name.startsWith('Z')) ?? 'not found');`,
    output: 'LIN\ntrue\ntrue\nnot found',
    pitfall: 'A successful some call does not make a separate find result defined. Also, every on an empty array is true, while some on an empty array is false.',
    details: 'find locates Lin, and the undefined check narrows its result to string before uppercase. Mo satisfies the two-character some predicate. All names have at least two characters, so every is true. The final unsuccessful search uses ?? to handle the absent result explicitly.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find#return_value',
    keywords: ['find', 'some', 'every', 'undefined', 'predicate'],
    exercise: 'Search for a name beginning with A, then test some and every on an empty string array.',
  },
  {
    id: 'typescript-arrays-readonly',
    title: 'Accept readonly arrays without promising runtime freezing',
    explanation: 'readonly T[] permits reading and non-mutating operations but rejects writes through that typed reference. A function can accept mutable arrays through a readonly parameter without needing to modify them.',
    syntax: `function inspect(values: readonly number[]): number {
  ...
}`,
    code: `function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
const mutable: number[] = [2, 3];
const view: readonly number[] = mutable;
console.log(sum(view));
mutable.push(4);
console.log(view.join(', '));
const sortedCopy = [...view].sort((a, b) => b - a);
console.log(sortedCopy.join(', '));`,
    output: '5\n2, 3, 4\n4, 3, 2',
    pitfall: 'readonly is compile-time and shallow, not a frozen snapshot. Mutations through another mutable alias still affect the same array.',
    details: 'sum needs only read access. view shares the mutable array, so it observes the later push even though view.push would be a type error. Spread creates a new array before sort mutates it. The numeric comparator avoids the default lexicographic sort order.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#the-readonlyarray-type',
    keywords: ['readonly array', 'alias', 'spread', 'sort', 'shallow copy'],
    exercise: 'Print view after sorting sortedCopy to verify that sorting the copy did not reorder the original.',
  },
  {
    id: 'typescript-arrays-tuples',
    title: 'Use tuples for positions with different meanings',
    explanation: 'A tuple describes known positions and their individual types. A readonly tuple prevents mutation through its reference and makes a small fixed record of positional values easier to reason about.',
    syntax: 'const pair: readonly [name: string, count: number] = ["Ada", 3];',
    code: `const item: readonly [label: string, quantity: number] = ['book', 3];
const [label, quantity] = item;
function describe(entry: readonly [string, number]): string {
  return entry[0] + ': ' + entry[1];
}
console.log(label.toUpperCase());
console.log(quantity * 2);
console.log(describe(item));`,
    output: 'BOOK\n6\nbook: 3',
    pitfall: 'An ordinary (string | number)[] does not guarantee a string at position zero and a number at position one. Tuple labels are documentation, not runtime property names.',
    details: 'The two required tuple positions are known to exist, so literal reads at 0 and 1 do not add undefined even with noUncheckedIndexedAccess. Destructuring preserves the corresponding string and number types. readonly disallows writes in checked code but does not call Object.freeze or validate external arrays.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#tuple-types',
    keywords: ['tuple', 'readonly', 'destructuring', 'positional type'],
    exercise: 'Add a boolean third position named inStock and update the destructuring and function signature.',
  },
])
