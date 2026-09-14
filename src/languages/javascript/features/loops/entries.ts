import { defineEntries } from '../../content'

export const entries = defineEntries('Loops', [
  {
    id: 'javascript-loops-for',
    title: 'Repeat with a counted for loop',
    explanation: 'A for loop groups initialization, a continuation condition, and an update around its body.',
    syntax: `for (let index = 0; index < limit; index++) {
  ...
}`,
    code: `const snacks = ['apple', 'toast', 'nuts'];
for (let index = 0; index < snacks.length; index++) {
  console.log(index + 1, snacks[index]);
}`,
    output: '1 apple\n2 toast\n3 nuts',
    pitfall: 'Array indexes start at 0 and stop before length. Using <= length reads one position past the end.',
    details: 'Initialization runs once. Before each iteration, the condition is tested; after each body, index increments. The displayed index adds one for a human-friendly position without changing the array index. let keeps the counter scoped to the loop and gives each iteration its own binding.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for',
    keywords: ['for', 'index', 'iteration', 'counter'],
    exercise: 'Change the loop to visit the snacks in reverse order.',
    compatibility: 'Block-scoped loop counters require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-loops-while',
    title: 'Repeat while a condition holds',
    explanation: 'while checks before every iteration; do...while checks afterward and therefore runs at least once.',
    syntax: `while (condition) {
  ...
};
do {
  ...
} while (condition);`,
    code: `let cups = 2;
while (cups > 0) {
  console.log('Wash cup', cups);
  cups--;
}
let attempts = 0;
do {
  attempts++;
} while (attempts < 0);
console.log('Attempts', attempts);`,
    output: 'Wash cup 2\nWash cup 1\nAttempts 1',
    pitfall: 'The body must eventually make the condition false or exit with break. continue can accidentally skip a needed update.',
    details: 'cups decreases on each pass until it reaches zero, ending the while loop. The do body runs before attempts < 0 is evaluated, so attempts becomes 1 even though the condition is false at the first check. Choose based on whether zero iterations should be possible.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration#while_statement',
    keywords: ['while', 'do while', 'termination', 'condition'],
    exercise: 'Start cups at 0 and verify that only the attempts line remains.',
    compatibility: 'Core loops with ES2015 let; supported by ES2022.',
  },
  {
    id: 'javascript-loops-for-of',
    title: 'Visit iterable values with for...of',
    explanation: 'for...of reads values from an iterable such as an array or string without a manual counter.',
    syntax: `for (const value of iterable) {
  ...
}`,
    code: `const groceries = ['milk', 'rice'];
for (const item of groceries) {
  console.log(item);
}
for (const [index, item] of groceries.entries()) {
  console.log(index, item);
}`,
    output: 'milk\nrice\n0 milk\n1 rice',
    pitfall: 'A plain object is not iterable by default. Use Object.entries(object) to iterate its own key/value pairs.',
    details: 'The first loop receives each array value directly. entries() supplies iterable pairs containing an index and value; destructuring names each part for the second loop. const is valid because a fresh binding is created on each iteration, rather than reassigning one binding.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of',
    keywords: ['for of', 'iterable', 'entries', 'destructuring'],
    exercise: 'Add bread and print only values, then print their one-based positions.',
    compatibility: 'for...of and Array.prototype.entries require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-loops-for-in',
    title: 'Understand property iteration with for...in',
    explanation: 'for...in visits enumerable string keys, including inherited keys. Filter for own properties when necessary.',
    syntax: `for (const key in object) {
  if (Object.hasOwn(object, key)) {
    ...
  }
}`,
    code: `const defaults = { currency: 'USD' };
const order = Object.create(defaults);
order.item = 'tea';
for (const key in order) {
  if (Object.hasOwn(order, key)) {
    console.log(key + ': ' + order[key]);
  }
}
console.log('currency' in order);
console.log(Object.hasOwn(order, 'currency'));`,
    output: 'item: tea\ntrue\nfalse',
    pitfall: 'for...in gives keys, not array values, and includes inherited enumerable properties. Prefer for...of for arrays.',
    details: 'Object.create makes defaults the prototype of order. The currency property is readable through inheritance but is not owned by order. The ownership check skips it, leaving only item in the loop output. Object.keys or Object.entries is usually simpler when only own properties are wanted.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in#iterating_over_own_properties_only',
    keywords: ['for in', 'enumerable', 'inherited', 'Object.hasOwn', 'keys'],
    exercise: 'Assign order.currency = "EUR" and predict how the loop output changes.',
    compatibility: 'Object.hasOwn is ES2022; older engines may not provide it.',
  },
  {
    id: 'javascript-loops-break-continue',
    title: 'Skip or stop iterations',
    explanation: 'continue skips the rest of the current iteration; break exits the nearest loop.',
    syntax: `if (skip) continue;
if (finished) break;`,
    code: `const queue = ['Ada', '', 'Ben', 'STOP', 'Cara'];
for (const name of queue) {
  if (name === '') continue;
  if (name === 'STOP') break;
  console.log('Hello, ' + name);
}`, 
    output: 'Hello, Ada\nHello, Ben',
    pitfall: 'break only exits the innermost loop by default. Array forEach callbacks cannot use break or continue to control the iteration.',
    details: 'Ada prints normally. The empty name triggers continue, moving directly to Ben. STOP triggers break before the log and prevents Cara from being visited at all. A for...of loop is a clear choice when early termination is part of the algorithm.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/break',
    keywords: ['break', 'continue', 'early exit', 'loop'],
    exercise: 'Replace break with continue and predict the additional greeting.',
    compatibility: 'for...of requires ES2015; supported by ES2022.',
  },
])
