import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-array-pipeline',
    topic: 'Arrays and Objects',
    title: 'Filter, transform, and total an array',
    explanation: 'filter selects values, map transforms them, and reduce combines them into one result. This pipeline keeps the original array intact.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const prices = [5, 12, 20];
const discounted = prices
  .filter(price => price >= 10)
  .map(price => price - 2);
const total = discounted.reduce((sum, price) => sum + price, 0);
console.log(discounted.join(', '));
console.log(total);
console.log(prices.join(', '));`,
    output: '10, 18\n28\n5, 12, 20',
    pitfall: 'Provide an initial value to reduce so an empty array is handled. These methods do not prevent your callbacks from mutating referenced objects.',
    details: 'filter and map create new arrays, not deep copies of elements. For a single matching value, find is usually clearer; for a yes/no question, use some or every instead of building an intermediate array.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce',
  },
  {
    id: 'javascript-object-shallow-copy',
    topic: 'Arrays and Objects',
    title: 'Copy an object and inspect shared nesting',
    explanation: 'Object spread copies own enumerable properties into a new object. Destructuring extracts selected properties, but nested objects remain shared after a spread copy.',
    context: 'Run independently in a modern browser console or Node.js 22+.',
    code: `const original = { name: 'Ada', address: { city: 'Paris' } };
const copy = { ...original, name: 'Lin' };
copy.address.city = 'Rome';
const { name, role = 'reader' } = copy;
console.log(name + ': ' + role);
console.log(original.name);
console.log(original.address.city);
console.log(copy === original);`,
    output: 'Lin: reader\nAda\nRome\nfalse',
    pitfall: 'Spread is shallow: changing copy.address.city also changes the nested object seen through original.address.',
    details: 'To update this nested path independently, use { ...original, address: { ...original.address, city: "Rome" } }. structuredClone can deeply clone supported data, but cannot clone functions and is not a universal object copier.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax',
  },
]
