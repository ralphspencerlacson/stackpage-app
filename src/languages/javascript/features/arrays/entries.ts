import { defineEntries } from '../../content'

export const entries = defineEntries('Arrays', [
  {
    id: 'javascript-arrays-access',
    title: 'Read items and destructure positions',
    explanation: 'Arrays are ordered collections with zero-based indexes. Destructuring names selected positions.',
    syntax: `array[index];
array.at(-1);
const [first, second = fallback] = array;`,
    code: `const snacks = ['apple', 'toast', 'nuts'];
const [first, second, , fourth = 'none'] = snacks;
console.log(snacks.length, snacks[0], snacks.at(-1));
console.log(first, second, fourth);
console.log(snacks[9]);`,
    output: '3 apple nuts\napple toast none\nundefined',
    pitfall: 'array[-1] is not the last element; it accesses a property named "-1". Use at(-1) or array[array.length - 1].',
    details: 'Destructuring reads the first two positions, skips the third, and supplies a default for the absent fourth. Out-of-range reads return undefined instead of throwing. A destructuring default applies only to undefined, not null. Avoid creating sparse arrays by assigning far beyond the current length.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at',
    keywords: ['array', 'index', 'at', 'length', 'destructuring'],
    exercise: 'Append a fourth snack in the literal and predict the destructured fourth value.',
    compatibility: 'Array.prototype.at is ES2022; older engines may not provide it.',
  },
  {
    id: 'javascript-arrays-map',
    title: 'Transform each item with map',
    explanation: 'map builds a new array from the return value of a callback for each existing element.',
    syntax: 'const result = array.map((value, index) => transformedValue);',
    code: `const prices = [2, 4, 6];
const doubled = prices.map(price => price * 2);
const labels = prices.map((price, index) => (index + 1) + ': $' + price);
console.log(doubled.join(', '));
console.log(labels.join(' | '));
console.log(prices.join(', '));`,
    output: '4, 8, 12\n1: $2 | 2: $4 | 3: $6\n2, 4, 6',
    pitfall: 'A callback with braces must return a value. map does not prevent you from mutating referenced objects inside the callback.',
    details: 'The first map produces one doubled number per price. The second uses the optional index argument to build labels. Neither callback writes into prices, so it stays unchanged. Use map when its returned array is needed; for side effects alone, use a loop or forEach.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map',
    keywords: ['map', 'transform', 'callback', 'immutable'],
    exercise: 'Map prices to prices plus a fixed fee of 1 without changing the source array.',
    compatibility: 'map is ES5; arrow syntax requires ES2015, within ES2022.',
  },
  {
    id: 'javascript-arrays-filter',
    title: 'Keep matching items with filter',
    explanation: 'filter builds a new array containing values whose callback result is truthy.',
    syntax: 'const matches = array.filter(value => condition);',
    code: `const prices = [3, 12, 5, 20];
const affordable = prices.filter(price => price <= 5);
console.log(affordable.join(', '));
console.log(prices.length, affordable.length);
console.log(prices.filter(price => price < 0).length);`,
    output: '3, 5\n4 2\n0',
    pitfall: 'filter returns an array even when no values match. An empty result is truthy; check its length.',
    details: 'The predicate keeps 3 and 5 in their original order and excludes 12 and 20. filter does not shorten the source array. When elements are objects, the result contains references to the same objects rather than deep copies, so editing a retained object affects both arrays.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter',
    keywords: ['filter', 'predicate', 'subset', 'length'],
    exercise: 'Filter for prices greater than 5 and predict the resulting order.',
    compatibility: 'filter is ES5; arrow syntax requires ES2015, within ES2022.',
  },
  {
    id: 'javascript-arrays-find',
    title: 'Find one item or test membership',
    explanation: 'find returns the first matching value; findIndex returns its position. some and every answer boolean questions.',
    syntax: `array.find(predicate);
array.findIndex(predicate);
array.some(predicate);
array.every(predicate);
array.includes(value);`,
    code: `const items = [{ name: 'tea', stock: 0 }, { name: 'rice', stock: 3 }];
console.log(items.find(item => item.stock > 0)?.name);
console.log(items.find(item => item.name === 'bread'));
console.log(items.findIndex(item => item.name === 'bread'));
console.log(items.some(item => item.stock > 0));
console.log(items.every(item => item.stock > 0));
console.log(['tea', 'rice'].includes('tea'));`,
    output: 'rice\nundefined\n-1\ntrue\nfalse\ntrue',
    pitfall: 'find can return undefined, so guard before reading properties. findIndex uses -1 for no match; testing the index as a boolean is incorrect.',
    details: 'find stops when rice satisfies the stock predicate. some stops at its first truthy result; every stops at its first falsy result. includes tests a value without a callback and uses identity for objects. On an empty array, some is false and every is true because no element violates the predicate.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find',
    keywords: ['find', 'findIndex', 'some', 'every', 'includes', 'search'],
    exercise: 'Add bread with stock 2 and predict the two bread-search outputs.',
    compatibility: 'find/findIndex are ES2015, includes is ES2016, and optional chaining is ES2020; all fit ES2022.',
  },
  {
    id: 'javascript-arrays-reduce',
    title: 'Accumulate a total with reduce',
    explanation: 'reduce passes the previous callback result forward as an accumulator and returns the final value.',
    syntax: 'array.reduce((accumulator, value) => nextAccumulator, initialValue)',
    code: `const basket = [{ price: 3, quantity: 2 }, { price: 5, quantity: 1 }];
const total = basket.reduce((sum, item) => sum + item.price * item.quantity, 0);
console.log(total);
console.log([].reduce((sum, value) => sum + value, 0));`,
    output: '11\n0',
    pitfall: 'Without an initial value, an empty array throws and the first element becomes the initial accumulator. Supply a suitable initial value explicitly.',
    details: 'The accumulator starts at 0, becomes 6 for the first item, then 11 for the second. Reducing an empty array with initial 0 returns 0 without calling the callback. Choose an initial value matching the intended result type; a number is clearer than an object for a simple sum.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce',
    keywords: ['reduce', 'accumulator', 'total', 'initial value'],
    exercise: 'Add an item priced 2 with quantity 4 and verify a total of 19.',
    compatibility: 'reduce is ES5; arrow syntax requires ES2015, within ES2022.',
  },
  {
    id: 'javascript-arrays-sort',
    title: 'Sort numbers on a copy',
    explanation: 'sort mutates its array and defaults to string ordering. Copy first and provide a comparator for numbers.',
    syntax: 'const sorted = [...array].sort((a, b) => a - b);',
    code: `const scores = [10, 2, 30];
console.log([...scores].sort().join(', '));
const ascending = [...scores].sort((a, b) => a - b);
const descending = [...scores].sort((a, b) => b - a);
console.log(ascending.join(', '));
console.log(descending.join(', '));
console.log(scores.join(', '));`,
    output: '10, 2, 30\n2, 10, 30\n30, 10, 2\n10, 2, 30',
    pitfall: 'A comparator must return a negative number, zero, or a positive number, not just true/false. sort returns the same array it mutates.',
    details: 'Default ordering compares string forms, placing "10" before "2". Subtraction supplies the sign needed for ascending numeric order, while reversed subtraction sorts descending. Spread creates a shallow copy before each sort, preserving scores. Equal keys retain their relative order in ES2019 and later.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort',
    keywords: ['sort', 'comparator', 'numeric sort', 'copy', 'mutation'],
    exercise: 'Add 1 and 100, then compare the default and numeric sort outputs.',
    compatibility: 'Uses ES2015 spread and ES2019 stable sorting. toSorted is ES2023 and intentionally not used for the ES2022 target.',
  },
  {
    id: 'javascript-arrays-copy-mutation',
    title: 'Distinguish copying from in-place edits',
    explanation: 'slice and spread copy arrays; push, pop, shift, unshift, and splice mutate them.',
    syntax: `array.slice(start, end);
array.splice(start, deleteCount, ...items);`,
    code: `const tasks = ['shop', 'cook'];
const copy = tasks.slice();
console.log(copy.push('wash'));
console.log(copy.pop());
copy.unshift('plan');
console.log(copy.shift());
const removed = copy.splice(1, 1, 'bake');
console.log(removed.join(', '));
console.log(copy.join(', '));
console.log(tasks.join(', '));`,
    output: '3\nwash\nplan\ncook\nshop, bake\nshop, cook',
    pitfall: 'slice does not mutate; splice does. Copies are shallow, so nested objects remain shared even when the outer arrays differ.',
    details: 'push and unshift add at the end and beginning and return the new length. pop and shift remove from those ends and return the removed value. splice replaces cook with bake and returns the removed elements as an array. All edits affect only copy here because the elements are primitive strings.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice',
    keywords: ['slice', 'splice', 'push', 'pop', 'shift', 'unshift', 'shallow copy'],
    exercise: 'Use splice to insert "rest" without deleting anything, then verify that tasks stays unchanged.',
    compatibility: 'Core array methods with ES2015 const; supported by ES2022.',
  },
])
